# All Souls Run - Web Client

A React TypeScript web client for the All Souls Run game server, built with Vite and shadcn/ui.

## Features

- 🎮 Interactive game interface with one-button gameplay
- 🏆 Real-time points display
- 🔐 User authentication (login/register)
- 🎨 Modern UI with shadcn/ui components
- ⚡ Fast development with Vite
- 📱 Responsive design with Tailwind CSS

## Prerequisites

- Node.js 18+ and npm
- All Souls Run server running on `http://localhost:8000`

## Getting Started

### 1. Install Dependencies

```bash
cd allsoulsrun-client
npm install
```

### 2. Configure Environment

The `.env` file is already configured to connect to the local server:

```
VITE_API_URL=http://localhost:8000/api/v1
```

If your server runs on a different URL, update this value.

### 3. Install Additional Dependencies

Since this project uses shadcn/ui components with Tailwind CSS, you need to install one more package:

```bash
npm install -D tailwindcss-animate
```

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Project Structure

```
allsoulsrun-client/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   └── use-toast.ts
│   │   ├── GameInterface.tsx    # Main game UI
│   │   ├── LoginForm.tsx        # Login form
│   │   └── RegisterForm.tsx     # Registration form
│   ├── lib/
│   │   ├── api.ts           # API client
│   │   └── utils.ts         # Utility functions
│   ├── App.tsx              # Main app with routing
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # TypeScript declarations
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Usage

### First Time

1. Click "Register" to create a new account
2. Fill in username, email, and password
3. You'll be automatically logged in and redirected to the game

### Playing the Game

1. Click "Take 10 Steps" button to advance the game
2. Watch your points increase based on random events
3. The game shows:
   - **Total Points**: Your cumulative score
   - **Current Increment**: Number of game advances
   - **Last Increment**: Points earned in the last advance
   - **Step Details**: Breakdown of points per step

### Authentication

- Tokens are stored in localStorage
- You'll stay logged in until you click "Logout"
- If the token expires, you'll be redirected to login

## API Integration

The client communicates with the FastAPI server using the following endpoints:

- `POST /auth/register` - Create new account
- `POST /auth/login` - Login and get JWT token
- `GET /players/me` - Get current player info
- `POST /games` - Create a new game
- `GET /games` - List all games
- `GET /games/{game_id}` - Get game details
- `POST /games/{game_id}/advance` - Advance the game by steps

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **shadcn/ui** - Component library built on:
  - Radix UI - Accessible primitives
  - Tailwind CSS - Utility-first CSS
  - class-variance-authority - Component variants
- **Lucide React** - Icon library

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project uses ESLint with TypeScript rules. Run `npm run lint` to check for issues.

## Customization

### Changing Theme

Edit `src/index.css` to modify the color palette. The project uses CSS variables for theming:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* etc. */
}
```

### Adjusting Game Steps

In `GameInterface.tsx`, change the `steps` value in the `advanceGame` function:

```typescript
const response = await apiClient.advanceGame(game.game_id, {
  steps: 10,  // Change this number
  from_increment: game.state.current_increment,
});
```

### Adding More Stats

The `GameInterface` component can be extended to show additional tracker metrics when you implement them in the server.

## Troubleshooting

### CORS Errors

Make sure the FastAPI server has CORS enabled for `http://localhost:3000` in the `.env` file:

```
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Connection Refused

Ensure the FastAPI server is running on `http://localhost:8000` before starting the client.

### TypeScript Errors

If you see TypeScript errors about missing types after installation, try:

```bash
npm install
```

## License

This project is part of the All Souls Run game system.
