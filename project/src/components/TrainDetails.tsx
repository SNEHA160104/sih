import React, { useState } from 'react';
import { Train } from '../types';
import { X, MapPin, Clock, Users, Zap, Navigation, Settings } from 'lucide-react';

interface TrainDetailsProps {
  train: Train;
  onClose: () => void;
  onUpdateRoute: (trainId: string, newRoute: string[]) => void;
}

export const TrainDetails: React.FC<TrainDetailsProps> = ({
  train,
  onClose,
  onUpdateRoute
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newRoute, setNewRoute] = useState(train.route.join(' -> '));

  const handleSaveRoute = () => {
    const routeArray = newRoute.split(' -> ').map(s => s.trim());
    onUpdateRoute(train.id, routeArray);
    setIsEditing(false);
  };

  const getStatusColor = (status: Train['status']) => {
    switch (status) {
      case 'on_time': return 'text-green-400 bg-green-900/30';
      case 'delayed': return 'text-yellow-400 bg-yellow-900/30';
      case 'critical': return 'text-red-400 bg-red-900/30';
      case 'stopped': return 'text-gray-400 bg-gray-900/30';
    }
  };

  return (
    <div className="p-4 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Train Details</h3>
        <button
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-4">
        {/* Basic Info */}
        <div className="bg-slate-700 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-white">{train.number}</h4>
            <div className={`text-xs px-2 py-1 rounded-full ${getStatusColor(train.status)}`}>
              {train.status.replace('_', ' ')}
            </div>
          </div>
          <p className="text-sm text-slate-300 mb-2">{train.name}</p>
          <p className="text-xs text-slate-400">Type: {train.type}</p>
        </div>

        {/* Current Status */}
        <div className="bg-slate-700 rounded-lg p-4">
          <h4 className="font-medium text-white mb-3">Current Status</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-blue-400" />
              <div>
                <div className="text-sm text-white">{train.speed} km/h</div>
                <div className="text-xs text-slate-400">Speed</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-yellow-400" />
              <div>
                <div className="text-sm text-white">
                  {train.currentDelay > 0 ? `+${train.currentDelay}m` : 'On time'}
                </div>
                <div className="text-xs text-slate-400">Delay</div>
              </div>
            </div>
            {train.passengers && (
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-green-400" />
                <div>
                  <div className="text-sm text-white">{train.passengers}</div>
                  <div className="text-xs text-slate-400">Passengers</div>
                </div>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-purple-400" />
              <div>
                <div className="text-sm text-white">{train.priority}</div>
                <div className="text-xs text-slate-400">Priority</div>
              </div>
            </div>
          </div>
        </div>

        {/* Route Information */}
        <div className="bg-slate-700 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-white">Route</h4>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="p-1 text-slate-400 hover:text-white transition-colors"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
          
          {isEditing ? (
            <div className="space-y-3">
              <textarea
                value={newRoute}
                onChange={(e) => setNewRoute(e.target.value)}
                className="w-full p-2 bg-slate-600 text-white rounded text-sm"
                rows={3}
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleSaveRoute}
                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {train.route.map((station, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    index === 0 ? 'bg-green-400' :
                    index === train.route.length - 1 ? 'bg-red-400' :
                    'bg-slate-400'
                  }`} />
                  <span className="text-sm text-slate-300">{station}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Destination & ETA */}
        <div className="bg-slate-700 rounded-lg p-4">
          <h4 className="font-medium text-white mb-3">Journey Details</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-slate-400">Destination:</span>
              <span className="text-sm text-white">{train.destination}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-400">ETA:</span>
              <span className="text-sm text-white">{train.estimatedArrival}</span>
            </div>
            {train.coaches && (
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Coaches:</span>
                <span className="text-sm text-white">{train.coaches}</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-700 rounded-lg p-4">
          <h4 className="font-medium text-white mb-3">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <button className="p-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors">
              Override Route
            </button>
            <button className="p-2 bg-yellow-600 hover:bg-yellow-700 text-white text-sm rounded transition-colors">
              Change Priority
            </button>
            <button className="p-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors">
              Send Signal
            </button>
            <button className="p-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition-colors">
              Emergency Stop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};