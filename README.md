# r/Retro - Team Retrospective Meme Board

A Reddit-style retrospective application where teams can create and share memes using a built-in meme generator. Perfect for making retrospectives more fun and engaging!

## Features

- 🎨 **Built-in Meme Generator** - Create custom memes with popular templates
- 📐 **Template-Specific Text Positioning** - Text is positioned exactly where it should be for each meme format
- 🔤 **Smart Text Sizing** - Font sizes automatically adjust based on the template and image dimensions
- 📱 **Reddit-style Dark Mode Interface** - Beautiful modern design
- 👍 **Upvote/Downvote System** - Vote on your favorite retrospective memes
- 💬 **Comments** - Discuss and engage with team members
- 🎭 **Multiple Meme Templates** - Choose from popular meme formats
- ⚡ **Real-time Collaboration** - See posts and comments from everyone instantly using Convex
- 💾 **Persistent Storage** - All data is saved and synced across all users
- 👤 **User Profiles** - Set your name once and it's remembered
- 🏷️ **Descriptive Labels** - Each text box is labeled based on what it represents in the meme
- 🔒 **Secret Detection** - Pre-commit hooks prevent accidental API key leakage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd rslashretro
```

2. Install dependencies:

```bash
npm install
```

3. Set up Convex (for real-time backend):

```bash
npx convex dev
```

This will:

- Create a new Convex project (or link to an existing one)
- Generate a `.env.local` file with your `VITE_CONVEX_URL`
- Start the Convex dev server

4. In a new terminal, start the development server:

```bash
npm run dev:frontend
```

Or run both together:

```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

6. Enter your name when prompted - it will be saved for future visits!

### Security Setup

The project includes automatic secret detection to prevent accidental API key commits:

```bash
# After installing dependencies, set up git hooks
npm run prepare
```

This will:

- Install husky git hooks
- Enable pre-commit secret scanning
- Block commits containing API keys, tokens, or passwords

See [SECURITY.md](./SECURITY.md) for more details.

## How to Use

1. **Set Your Name**: Enter your name when you first visit (it's saved for future visits)
2. **Create a Meme**: Click the "Create Meme" button in the header
3. **Select a Template**: Choose from various popular meme templates
4. **Add Text**: Fill in the text boxes with your retrospective insights
5. **Post**: Add a title and post to the feed - everyone will see it instantly!
6. **Engage**: Upvote, downvote, and comment on posts in real-time

## Available Meme Templates

Each template has custom text positioning to match the original meme format:

- **Drake Hotline Bling** - Text on right panels (disapproving/approving)
- **Distracted Boyfriend** - Labels for girlfriend, boyfriend, and other girl
- **Two Buttons** - Text on both buttons and person label
- **Change My Mind** - Text positioned on the sign
- **Left Exit 12 Off Ramp** - Labels for straight road, car, and exit sign
- **Expanding Brain** - Four text levels aligned with brain stages
- **Success Kid** - Classic top/bottom text format
- **Disaster Girl** - Classic top/bottom text format

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Convex** - Real-time backend and database

## Deployment

### Deploy to Vercel

This app is optimized for Vercel deployment with Convex.

**Quick Deploy:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/rslashretro)

**Step-by-step guide:** See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

**Required Environment Variables:**

- `VITE_CONVEX_URL` - Your Convex production deployment URL
- `CONVEX_DEPLOY_KEY` - Your Convex deployment key (for builds)

### Building for Production Locally

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

MIT

---

Made with ❤️ for better retrospectives
