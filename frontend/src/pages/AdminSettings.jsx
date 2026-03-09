import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Card, CardContent } from '../components/ui/Card';
import { Sun, Moon } from 'lucide-react';

export const AdminSettings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-accent to-[#FF4757] tracking-tight">System Settings</h1>
      
      <div className="grid gap-6">
        <Card className="transition-all hover:shadow-lg">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-1">Appearance</h3>
              <p className="text-sm text-text-muted">Toggle between Dark and Light mode glassmorphism interfaces.</p>
            </div>
            <button
               onClick={toggleTheme}
               className="relative inline-flex items-center h-8 rounded-full w-16 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg-base"
               style={{ backgroundColor: theme === 'dark' ? '#FF6B6B' : '#CCCCCC' }}
            >
              <span 
                className={`inline-block w-6 h-6 transform bg-white rounded-full transition-transform flex items-center justify-center ${theme === 'dark' ? 'translate-x-9' : 'translate-x-1'}`}
              >
                 {theme === 'dark' ? <Moon className="w-3.5 h-3.5 text-accent" /> : <Sun className="w-3.5 h-3.5 text-gray-500" />}
              </span>
            </button>
          </CardContent>
        </Card>

        {/* Placeholder for future settings */}
        <Card className="opacity-50">
          <CardContent className="p-6 text-center text-text-muted">
             <p className="font-semibold mb-2">Advanced Configurations</p>
             <p className="text-xs">Manage API keys, backup databases, and modify training logic here (Coming Soon).</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
