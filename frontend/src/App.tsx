import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';
import { Dashboard } from './pages/Dashboard';

export const App: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [authView, setAuthView] = useState<'signin' | 'signup'>('signin');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-3 border-slate-900 border-t-transparent"></div>
          <p className="text-sm font-medium text-slate-600">Loading College Portal...</p>
        </div>
      </div>
    );
  }

  // If user is authenticated, render Dashboard
  if (user) {
    return <Dashboard />;
  }

  // Otherwise, render Sign In or Sign Up
  if (authView === 'signin') {
    return <SignIn onSwitchToSignUp={() => setAuthView('signup')} />;
  }

  return <SignUp onSwitchToSignIn={() => setAuthView('signin')} />;
};

export default App;
