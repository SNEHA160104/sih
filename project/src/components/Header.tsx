import React from 'react';
import { Brain as Train, MapPin, Zap, Settings } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Train className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Railway Traffic Control System</h1>
              <p className="text-sm text-slate-400">AI-Powered Precise Train Traffic Control - Team ZEN-Z</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1 bg-green-900/30 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-400">System Active</span>
          </div>
          
          <div className="flex items-center space-x-2 px-3 py-1 bg-blue-900/30 rounded-full">
            <Zap className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-blue-400">AI Optimizer</span>
          </div>

          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};