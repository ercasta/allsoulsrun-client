# Quick Start - All Souls Run Client

## Installation & Setup

### 1. Navigate to the client directory
```cmd
cd allsoulsrun-client
```

### 2. Install dependencies
```cmd
npm install
```

### 3. Make sure the server is running
The server should be running at `http://localhost:8000`

In a separate terminal:
```cmd
cd ..\allsoulsrun-server
venv\Scripts\activate
uvicorn app.main:app --reload
```

### 4. Start the client development server
```cmd
npm run dev
```

The client will start at `http://localhost:3000`

## First Use

1. **Open your browser** to `http://localhost:3000`
2. **Click "Register"** to create a new account
3. **Fill in the form**:
   - Username: anything you like
   - Email: any valid email format
   - Password: your password
4. **You'll be logged in automatically** and redirected to the game

## Playing the Game

### Main Interface

- **Total Points Card**: Shows your cumulative score
- **Game Stats Card**: Shows current increment, step length, and status
- **Last Increment Card**: Shows points earned in the last advance
- **Take 10 Steps Button**: Click to advance the game

### How to Play

1. Click the **"Take 10 Steps"** button
2. The game will:
   - Execute 10 steps
   - Generate random point events (30% chance per step)
   - Update your total points
   - Show you the breakdown of points earned
3. Keep clicking to earn more points!

## Features Demo

### Points System
- Each step has a 30% chance of earning points
- Points are random values (currently 10-50 in placeholder)
- Your total accumulates across all increments

### Real-time Updates
- Points update immediately after advancing
- Last increment shows detailed breakdown
- Game state synchronizes with server

### Authentication
- Login persists in localStorage
- Logout button available in game interface
- Auto-redirect to login if session expires

## Keyboard Shortcuts

- Just click the button! (No keyboard shortcuts implemented yet)

## Troubleshooting

### "Cannot connect to server"
- Check that the FastAPI server is running on port 8000
- Check the console for CORS errors
- Verify `.env` has correct `VITE_API_URL`

### "Port 3000 already in use"
- Kill the existing process or use a different port:
  ```cmd
  npm run dev -- --port 3001
  ```

### TypeScript errors after install
- Try deleting `node_modules` and reinstalling:
  ```cmd
  rmdir /s /q node_modules
  npm install
  ```

## Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── GameInterface.tsx      # Main game UI (⭐ KEY FILE)
│   ├── LoginForm.tsx          # Login page
│   └── RegisterForm.tsx       # Registration page
├── lib/
│   ├── api.ts                 # API client (⭐ KEY FILE)
│   └── utils.ts               # Utilities
├── App.tsx                    # Router and layout
├── main.tsx                   # Entry point
└── index.css                  # Global styles + theme
```

## Next Steps

### Customize the Game
1. Edit `GameInterface.tsx` to change steps per click
2. Add more stat displays in the Game Stats card
3. Customize colors in `index.css`

### Add Features
- Game history view
- Multiple games support
- Charts/graphs for progress
- Sound effects
- Animations

Enjoy the game! 🎮
