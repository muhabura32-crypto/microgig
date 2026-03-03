import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/db';
import { hashPassword, generateAccessToken, generateRefreshToken, generateReferralCode, setAuthCookies } from '@/lib/auth';
import { validateEmail, validateUsername } from '@/lib/utils';

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  username: z.string().min(3).max(20),
  password: z.string().min(6),
  referrerCode: z.string().optional(),
  country: z.string().length(2).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = registerSchema.parse(body);

    // Validate email format
    if (!validateEmail(validatedData.email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Validate username format
    if (!validateUsername(validatedData.username)) {
      return NextResponse.json(
        { success: false, error: 'Username must be 3-20 characters and contain only letters, numbers, and underscores' },
        { status: 400 }
      );
    }

    // Check if user exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: validatedData.email.toLowerCase() },
          { username: validatedData.username.toLowerCase() },
        ],
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Email or username already exists' },
        { status: 400 }
      );
    }

    // Handle referral
    let referrerId = null;
    if (validatedData.referrerCode) {
      const referrer = await prisma.user.findUnique({
        where: { referralCode: validatedData.referrerCode },
      });
      if (referrer) {
        referrerId = referrer.id;
      }
    }

    // Hash password
    const hashedPassword = await hashPassword(validatedData.password);

    // Generate referral code
    const referralCode = await generateReferralCode();

    // Create user
    const user = await prisma.user.create({
      data: {
        email: validatedData.email.toLowerCase(),
        username: validatedData.username.toLowerCase(),
        password: hashedPassword,
        country: validatedData.country || 'NG',
        referrerId,
        referralCode,
      },
    });

    // Generate tokens
    const accessToken = await generateAccessToken(user.id, user.email, user.role);
    const refreshToken = await generateRefreshToken(user.id);

    // Set cookies
    await setAuthCookies(accessToken, refreshToken);

    // Give referral bonus if applicable
    if (referrerId) {
      await prisma.transaction.create({
        data: {
          userId: referrerId,
          type: 'REFERRAL',
          amount: 0.50,
          description: 'Referral bonus',
          status: 'COMPLETED',
        },
      });

      // Update referrer's referral earnings
      await prisma.user.update({
        where: { id: referrerId },
        data: { referralEarnings: { increment: 0.50 } },
      });
    }

    // Create welcome bonus transaction
    await prisma.transaction.create({
      data: {
        userId: user.id,
        type: 'BONUS',
        amount: 0.50,
        description: 'Welcome bonus',
        status: 'COMPLETED',
      },
    });

    // Update user balance with welcome bonus
    await prisma.user.update({
      where: { id: user.id },
      data: { balance: { increment: 0.50 } },
    });

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          role: user.role,
          balance: user.balance,
          country: user.country,
        },
        accessToken,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Registration failed' },
      { status: 500 }
    );
  }
}
