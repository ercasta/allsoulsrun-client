import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginForm } from '@/components/LoginForm';
import { RegisterForm } from '@/components/RegisterForm';
import { GameInterface } from '@/components/GameInterface';
import { Toaster } from '@/components/ui/toaster';
import '@/index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={
            <div className="flex items-center justify-center min-h-screen p-4">
              <LoginForm />
            </div>
          } />
          <Route path="/register" element={
            <div className="flex items-center justify-center min-h-screen p-4">
              <RegisterForm />
            </div>
          } />
          <Route path="/game" element={<GameInterface />} />
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;
