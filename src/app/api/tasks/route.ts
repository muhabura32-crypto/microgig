import { NextRequest, NextResponse } from 'next/server';
import { getTasks } from '@/lib/api/tasks';
import { getCountryFromHeaders } from '@/lib/geo';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const country = searchParams.get('country') || getCountryFromHeaders(request.headers);
    const category = searchParams.get('category') || null;
    const taskType = searchParams.get('type') || null;
    const minPayout = searchParams.get('minPayout') ? parseFloat(searchParams.get('minPayout')!) : undefined;
    const maxPayout = searchParams.get('maxPayout') ? parseFloat(searchParams.get('maxPayout')!) : undefined;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20;
    const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : 0;
    const sortBy = searchParams.get('sortBy') || 'payout';
    const difficulty = searchParams.get('difficulty') || null;

    const tasks = await getTasks({
      country: country || undefined,
      category: category || undefined,
      taskType: taskType || undefined,
      minPayout,
      maxPayout,
      limit,
      offset,
      sortBy,
      difficulty: difficulty || undefined,
    });

    // Format tasks for the frontend
    const formattedTasks = tasks.map((task: any) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      payout: task.payout,
      category: task.category,
      country: task.country,
      provider: task.provider,
      difficulty: task.difficulty || 'easy',
      estimatedTime: task.estimatedTime || '5-10 min',
      requirements: task.requirements || [],
    }));

    return NextResponse.json({
      success: true,
      tasks: formattedTasks,
      pagination: {
        limit,
        offset,
        hasMore: tasks.length === limit,
      },
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tasks' },
      { status: 500 }
    );
  }
}
