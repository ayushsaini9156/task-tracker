# Task Tracker

A modern, minimal task management web app built with React and Vite. Track your daily tasks with a beautiful dark-themed UI and persistent local storage.

![Task Tracker](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?logo=vite&logoColor=white)

## Features

- ✅ **Add & Manage Tasks** - Create tasks with a clean input interface
- ✅ **Toggle Completion** - Mark tasks as pending or completed with a single click
- ✅ **Delete Tasks** - Remove individual tasks or clear all completed tasks at once
- ✅ **Real-time Statistics** - Track total, pending, and completed task counts
- ✅ **Status Badges** - Visual indicators for task status
- ✅ **Local Storage** - Tasks persist across browser sessions
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Accessible** - ARIA labels and keyboard-friendly navigation
- ✅ **Modern UI** - Dark theme with smooth animations and hover effects

## Tech Stack

- **React 19.2** - UI library with functional components and hooks
- **Vite 7.2** - Fast build tool and dev server
- **CSS3** - Custom styling with modern features (Grid, Flexbox, transitions)
- **localStorage API** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd task-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Build for Production

Build the optimized production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The build output will be in the `dist/` directory.

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use the Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Project Structure

```
task-tracker/
├── src/
│   ├── App.jsx          # Main component with task logic
│   ├── App.css          # Styles for the app
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## License

MIT License - feel free to use this project for learning or personal use.

---

Made with ❤️ using React and Vite
