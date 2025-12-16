# FDTS Assistant

AI-powered Flight Data Transfer System assistant for FAA personnel and contractors.

## Features

- 💬 Chat interface for FDTS questions and troubleshooting
- 📋 Knowledge of FDTS worksheets, AOI data, and adaptation processes
- 🎨 Aviation-themed UI (radar scope aesthetic)
- ⚡ Fast responses powered by Claude AI

## Quick Deploy to Vercel

### Step 1: Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo/fdts-assistant)

Or manually:
1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Vercel will auto-detect Next.js and configure the build

### Step 2: Add Environment Variable

In your Vercel project settings:

1. Go to **Settings** → **Environment Variables**
2. Add: `ANTHROPIC_API_KEY` = `your_api_key_here`
3. Redeploy the project

### Step 3: Get Your API Key

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Sign up or log in
3. Go to **API Keys** → **Create Key**
4. Copy the key and add it to Vercel

## Local Development

\`\`\`bash
# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

## Customization

### Adding More FDTS Knowledge

Edit `lib/fdts-prompt.ts` to add:
- New facility codes
- Updated procedures
- Additional troubleshooting tips
- Facility-specific information

### Styling

- Colors defined in `tailwind.config.js`
- Global styles in `app/globals.css`
- Aviation theme: FAA blue, gold accents, radar green

## Linking from atc-etc.com

Add a link to your deployed URL:

\`\`\`html
<a href="https://your-fdts-assistant.vercel.app">FDTS Assistant</a>
\`\`\`

Or embed as an iframe:

\`\`\`html
<iframe 
  src="https://your-fdts-assistant.vercel.app" 
  width="100%" 
  height="600"
  frameborder="0">
</iframe>
\`\`\`

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **AI**: Claude API (Anthropic)
- **Styling**: Tailwind CSS
- **Hosting**: Vercel

## Cost Estimate

Using Claude Sonnet:
- ~$3 per 1M input tokens
- ~$15 per 1M output tokens
- Average conversation: ~$0.01-0.05

For light usage (100 queries/month): < $5/month

## Support

For FDTS-specific questions, contact your FDTS Adaptation Lead.
For app issues, check the browser console for errors.
