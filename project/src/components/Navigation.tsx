import React from 'react';
import { 
  Map, 
  Settings, 
  Brain, 
  Shield, 
  BarChart3, 
  Bell, 
  Play,
  Home
} from 'lucide-react';

type TabType = 'overview' | 'control' | 'ai-recommendations' | 'safety' | 'performance' | 'alerts' | 'simulation';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'overview' as TabType, label: 'Network Overview', icon: Home },
    { id: 'control' as TabType, label: 'Train Control', icon: Settings },
    { id: 'ai-recommendations' as TabType, label: 'AI Recommendations', icon: Brain },
    { id: 'safety' as TabType, label: 'Safety Monitor', icon: Shield },
    { id: 'performance' as TabType, label: 'Performance', icon: BarChart3 },
    { id: 'alerts' as TabType, label: 'Alerts', icon: Bell },
    { id: 'simulation' as TabType, label: 'Simulation', icon: Play },
  ];

  return (
    <nav className="bg-slate-800 border-b border-slate-700">
      <div className="px-6">
        <div className="flex space-x-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                  isActive
                    ? 'text-blue-400 border-blue-400 bg-slate-700/50'
                    : 'text-slate-400 border-transparent hover:text-slate-300 hover:border-slate-600'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};