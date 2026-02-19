# Kodbank - Deployment Instructions

This project is optimized for deployment on **Vercel**.

## Steps to Deploy

1. **Push to GitHub**: Initialize a Git repository and push your code.
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com) and import your project.
   - Vercel will automatically detect the **Next.js** framework.

3. **Configure Environment Variables**:
   Add the following variables in the Vercel dashboard:

   | Variable | Value |
   |----------|-------|
   | `DB_HOST` | `YOUR_AIVEN_HOST` |
   | `DB_PORT` | `YOUR_AIVEN_PORT` |
   | `DB_USER` | `YOUR_AIVEN_USER` |
   | `DB_PASSWORD` | `YOUR_AIVEN_PASSWORD` |
   | `DB_NAME` | `defaultdb` |
   | `JWT_SECRET` | `YOUR_JWT_SECRET` |

4. **Deploy**: Once environment variables are added, trigger a deployment. Your banking app will be live with full Aiven MySQL integration!

## Technical Stack
- **Frontend**: Next.js 16 (App Router)
- **Database**: Aiven MySQL (Managed)
- **Auth**: JWT (Stateless)
- **Styling**: Tailwind CSS 4 + custom glassmorphism
