# Complete MongoDB Atlas Setup Guide for MicroGig

## Step 1: Create MongoDB Atlas Account

1. **Go to**: https://www.mongodb.com/cloud/atlas
2. **Click**: "Start Free" or "Try Free"
3. **Sign up** with your email (Google, GitHub, or email/password)
4. **Verify** your email if required

---

## Step 2: Create Free Cluster

After logging in:

1. **Select** "Build a Database" (Free tier)
2. **Choose** "M0 Sandbox" (FREE) - this is the free tier
3. **Select** a cloud provider (AWS, Google Cloud, or Azure)
4. **Select** a region closest to your users:
   - For Africa: `eu-central-1` (Frankfurt) or `me-south-1` (Bahrain)
5. **Click**: "Create Cluster"

**Wait 1-3 minutes** for cluster to be created.

---

## Step 3: Create Database User

1. **Click** "Database" in left sidebar
2. **Click** "Database Access" 
3. **Click** "Add New Database User"
4. **Fill in**:
   - Authentication Method: **Password**
   - Username: `microgig_admin` (or any username)
   - Password: `MicroGig2024!Secure` (use a strong password!)
   - User Privileges: **Read and Write to any database**
5. **Click**: "Add User"

---

## Step 4: Network Access (Allow Vercel)

1. **Click** "Network Access" in left sidebar
2. **Click** "Add IP Address"
3. **Select**: "Allow Access from Anywhere" (0.0.0.0/0)
4. **Click**: "Confirm"

> ⚠️ For production, you'd want to restrict to Vercel's IP ranges, but for now allow all.

---

## Step 5: Get Connection String

1. **Click** "Database" in left sidebar
2. **Click** "Connect" on your cluster
3. **Select**: "Connect your application"
4. **Copy** the connection string

It will look like:
```
mongodb+srv://microgig_admin:<password>@cluster0.xxxx.mongodb.net/?retryWrites=true&w=majority
```

---

## Step 6: Connect to Vercel

### Option A: Add in Vercel Dashboard

1. **Go to**: https://vercel.com/dashboard
2. **Select** your MicroGig project
3. **Click** "Settings" tab
4. **Click** "Environment Variables"
5. **Add**:
   - Name: `DATABASE_URL`
   - Value: Your MongoDB connection string (replace `<password>` with your actual password)
6. **Click** "Save"

### Option B: Add in Vercel During Deploy

1. When you import your GitHub repo in Vercel
2. You'll see "Environment Variables" section
3. Add `DATABASE_URL` with your MongoDB connection string

---

## Step 7: Update Connection String Format

Make sure your connection string looks like this:

```
mongodb+srv://microgig_admin:YOUR_PASSWORD@cluster0.xxxx.mongodb.net/microgig?retryWrites=true&w=majority
```

Replace:
- `microgig_admin` = your username
- `YOUR_PASSWORD` = your password (no special characters or encode them!)
- `cluster0.xxxx` = your actual cluster name
- `microgig` = your database name

---

## Step 8: Test Connection

After deploying to Vercel:

1. **Visit** your deployed site
2. **Check** Vercel function logs (Dashboard → Functions → logs)
3. **Look for** MongoDB connection errors

If you see errors, check:
- Username/password is correct
- Network access allows 0.0.0.0/0
- Database name is included in URL

---

## Environment Variables to Add in Vercel

| Variable | Example Value |
|----------|--------------|
| DATABASE_URL | `mongodb+srv://user:pass@cluster.mongodb.net/microgig?retryWrites=true&w=majority` |
| JWT_SECRET | `your-super-secret-jwt-key-min-32-characters-long` |
| NEXT_PUBLIC_APP_URL | `https://your-project.vercel.app` |

---

## Troubleshooting

### "Authentication failed"
- Check username and password in connection string
- Make sure user has "Read and Write to any database" privileges

### "Connection timed out"
- Check Network Access allows your IP or 0.0.0.0/0
- Wait 5 minutes after creating cluster

### "Database not found"
- Add database name at end of URL: `/microgig`

---

## Important Notes

1. **Free Tier**: M0 Sandbox clusters are free forever with limitations
2. **Backup**: MongoDB Atlas automatically backs up free tier clusters
3. **Security**: Never commit your `.env` file with real credentials
4. **Password**: If your password has special characters, encode them or change password to alphanumeric

---

## Your MongoDB is Ready! 🎉

After completing these steps, your MicroGig platform will be connected to MongoDB Atlas and ready to store user data, tasks, and transactions.
