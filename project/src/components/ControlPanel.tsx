import React from 'react';
import { Train } from '../types';
import { Clock, MapPin, Users, Zap } from 'lucide-react';

interface ControlPanelProps {
  trains: Train[];
  selectedTrain: Train | null;
  onTrainSelect: (train: Train) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  trains,
  selectedTrain,
  onTrainSelect
}) => {
  const getStatusColor = (status: Train['status']) => {
    switch (status) {
      case 'on_time': return 'text-green-400 bg-green-900/30';
      case 'delayed': return 'text-yellow-400 bg-yellow-900/30';
      case 'critical': return 'text-red-400 bg-red-900/30';
      case 'stopped': return 'text-gray-400 bg-gray-900/30';
      default: return 'text-blue-400 bg-blue-900/30';
    }
  };

  const getPriorityIcon = (priority: Train['priority']) => {
    switch (priority) {
      case 'high': return <Zap className="h-3 w-3 text-red-400" />;
      case 'medium': return <Clock className="h-3 w-3 text-yellow-400" />;
      case 'low': return <MapPin className="h-3 w-3 text-green-400" />;
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Train Control</h3>
        <div className="text-sm text-slate-400">
          {trains.length} trains active
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {trains.map((train) => (
          <div
            key={train.id}
            className={`p-3 rounded-lg cursor-pointer transition-all ${
              selectedTrain?.id === train.id
                ? 'bg-blue-900/50 border border-blue-600'
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
            onClick={() => onTrainSelect(train)}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-white">{train.number}</span>
                {getPriorityIcon(train.priority)}
              </div>
              <div className={`text-xs px-2 py-1 rounded-full ${getStatusColor(train.status)}`}>
                {train.status.replace('_', ' ')}
              </div>
            </div>
            
            <div className="text-sm text-slate-300 mb-1">{train.name}</div>
            
            <div className="flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{train.currentDelay > 0 ? `+${train.currentDelay}m` : 'On time'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{train.speed} km/h</span>
              </div>
              {train.passengers && (
                <div className="flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                  <span>{train.passengers}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};