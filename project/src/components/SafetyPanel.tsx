import React from 'react';
import { Alert } from '../types';
import { Shield, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface SafetyPanelProps {
  alerts: Alert[];
}

export const SafetyPanel: React.FC<SafetyPanelProps> = ({ alerts }) => {
  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-900/30';
      case 'high': return 'text-orange-400 bg-orange-900/30';
      case 'medium': return 'text-yellow-400 bg-yellow-900/30';
      case 'low': return 'text-blue-400 bg-blue-900/30';
    }
  };

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'safety': return <Shield className="h-4 w-4" />;
      case 'conflict': return <AlertTriangle className="h-4 w-4" />;
      case 'delay': return <Clock className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg p-4">
      <div className="flex items-center space-x-2 mb-4">
        <Shield className="h-5 w-5 text-green-400" />
        <h3 className="text-lg font-semibold text-white">Safety Monitor</h3>
        <div className="text-xs text-slate-400">
          ({alerts.length} active)
        </div>
      </div>

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="flex items-center space-x-2 text-green-400">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">All systems safe</span>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg border-l-4 ${
                alert.severity === 'critical' ? 'border-red-400' :
                alert.severity === 'high' ? 'border-orange-400' :
                alert.severity === 'medium' ? 'border-yellow-400' :
                'border-blue-400'
              } bg-slate-700`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className={getSeverityColor(alert.severity).split(' ')[0]}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${getSeverityColor(alert.severity)}`}>
                    {alert.severity}
                  </div>
                </div>
                <div className="text-xs text-slate-400">
                  {new Date(alert.timestamp).toLocaleTimeString()}
                </div>
              </div>

              <p className="text-sm text-slate-300 mb-2">{alert.message}</p>

              {alert.trainId && (
                <div className="text-xs text-slate-400">
                  Train: {alert.trainId}
                </div>
              )}

              {alert.sectionId && (
                <div className="text-xs text-slate-400">
                  Section: {alert.sectionId}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};