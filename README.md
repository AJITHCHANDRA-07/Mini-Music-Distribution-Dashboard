# Music Distribution Dashboard

A modern, professional music distribution platform built with Next.js 15, React 19, and TypeScript. This dashboard allows artists and labels to upload, manage, and distribute their music to streaming platforms worldwide.

##  Features

###  Completed Features
- **Modern UI/UX**: Clean, responsive design with dark/light/system theme support
- **Theme System**: Complete theme management with context API and localStorage persistence
- **Authentication System**: Secure login functionality with API routes
- **Track Management**: Upload, view, and manage music tracks
- **Dashboard Interface**: Comprehensive dashboard for music distribution management
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **API Routes**: RESTful API endpoints for backend operations

###  Core Functionality
- **User Authentication**: Secure login system
- **Track Upload & Management**: Upload and organize music tracks
- **Theme Switching**: Light, dark, and system theme options
- **Responsive Layout**: Works seamlessly on all devices
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

##  Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing and optimization

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Node.js** - Runtime environment

### Development Tools
- **ESLint** - Code linting and formatting
- **TypeScript** - Static type checking

##  Prerequisites

Before running this project, make sure you have:
- **Node.js** 18.x or higher
- **npm**, **yarn**, **pnpm**, or **bun** package manager

##  Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd music-distribution-dashboard
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory (if needed):
```bash
# Add any environment variables here
# NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

### 5. Open Your Browser
Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

##  Project Structure

```
music-distribution-dashboard/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   ├── auth/login/    # Authentication endpoint
│   │   │   └── tracks/        # Track management endpoints
│   │   ├── dashboard/         # Dashboard page
│   │   ├── login/             # Login page
│   │   ├── track/[id]/        # Individual track page
│   │   ├── upload/            # Upload page
│   │   ├── layout.tsx         # Root layout with ThemeProvider
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable React components
│   │   ├── Layout.tsx         # Main layout component
│   │   ├── Navigation.tsx     # Navigation component
│   │   ├── ThemeSwitcher.tsx  # Theme switching component
│   │   ├── ThemeWrapper.tsx   # Theme context wrapper
│   │   ├── TrackForm.tsx      # Track upload form
│   │   └── TrackTable.tsx     # Track listing component
│   ├── contexts/              # React contexts
│   │   └── ThemeContext.tsx   # Theme management context
│   └── utils/                 # Utility functions
│       ├── api.ts             # API helper functions
│       └── auth.ts            # Authentication utilities
├── public/                    # Static assets
├── package.json               # Dependencies and scripts
└── tailwind.config.js         # Tailwind CSS configuration
```

## 🔌 API Endpoints

### Authentication
- **POST** `/api/auth/login` - User authentication

### Track Management
- **GET** `/api/tracks` - Get all tracks
- **POST** `/api/tracks` - Create new track
- **GET** `/api/tracks/[id]` - Get specific track
- **PUT** `/api/tracks/[id]` - Update track
- **DELETE** `/api/tracks/[id]` - Delete track

##  Theme System

The application features a comprehensive theme system with:

### Theme Options
- **Light Theme**: Clean, bright interface
- **Dark Theme**: Easy on the eyes for low-light environments
- **System Theme**: Automatically matches OS preference

### Implementation Details
- **Context API**: Centralized theme state management
- **localStorage**: Theme preference persistence
- **System Integration**: Respects OS dark mode settings
- **Dynamic Updates**: Real-time theme switching without page reload

### Usage
```tsx
import { useTheme } from '@/contexts/ThemeContext';

function MyComponent() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  return (
    <div className={resolvedTheme === 'dark' ? 'dark-styles' : 'light-styles'}>
      {/* Component content */}
    </div>
  );
}
```

##  Development

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Code Quality
- **ESLint**: Configured for Next.js and React best practices
- **TypeScript**: Strict type checking enabled
- **Tailwind CSS**: Utility-first approach with custom configuration

##  Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Automatic deployments on push to main branch
3. Environment variables configured in Vercel dashboard

### Other Platforms
The app can be deployed to any platform supporting Node.js:
- **Netlify**: Configure build settings for Next.js
- **Railway**: Deploy with custom build commands
- **AWS/GCP**: Use containerized deployment

##  Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

##  License

This project is private and proprietary.

##  Support

For support or questions, please contact the development team.

---

**Built with ❤️ By AJITHCHANDRA using Next.js 15, React 19, and TypeScript**
