import React, { useState } from 'react';
import { Alert } from '../types';
import { Bell, AlertCircle, Clock, Wrench, AlertTriangle, Filter, Search } from 'lucide-react';

interface AlertsPanelProps {
  alerts: Alert[];
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'delay': return <Clock className="h-5 w-5" />;
      case 'maintenance': return <Wrench className="h-5 w-5" />;
      case 'conflict': return <AlertTriangle className="h-5 w-5" />;
      case 'safety': return <AlertCircle className="h-5 w-5" />;
      case 'congestion': return <Bell className="h-5 w-5" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-900/30 border-red-400';
      case 'high': return 'text-orange-400 bg-orange-900/30 border-orange-400';
      case 'medium': return 'text-yellow-400 bg-yellow-900/30 border-yellow-400';
      case 'low': return 'text-blue-400 bg-blue-900/30 border-blue-400';
    }
  };

  const filteredAlerts = alerts
    .filter(alert => {
      if (filterSeverity !== 'all' && alert.severity !== filterSeverity) return false;
      if (filterType !== 'all' && alert.type !== filterType) return false;
      if (searchTerm && !alert.message.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      // Sort by severity first, then by timestamp
      const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      const severityDiff = severityOrder[b.severity] - severityOrder[a.severity];
      if (severityDiff !== 0) return severityDiff;
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

  const alertCounts = {
    critical: alerts.filter(a => a.severity === 'critical').length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length,
  };

  return (
    <div className="space-y-6">
      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-400" />
            <span className="text-red-400 font-medium">Critical</span>
          </div>
          <div className="text-2xl font-bold text-white mt-2">{alertCounts.critical}</div>
        </div>
        <div className="bg-orange-900/20 border border-orange-400/30 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-orange-400" />
            <span className="text-orange-400 font-medium">High</span>
          </div>
          <div className="text-2xl font-bold text-white mt-2">{alertCounts.high}</div>
        </div>
        <div className="bg-yellow-900/20 border border-yellow-400/30 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-yellow-400" />
            <span className="text-yellow-400 font-medium">Medium</span>
          </div>
          <div className="text-2xl font-bold text-white mt-2">{alertCounts.medium}</div>
        </div>
        <div className="bg-blue-900/20 border border-blue-400/30 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-blue-400" />
            <span className="text-blue-400 font-medium">Low</span>
          </div>
          <div className="text-2xl font-bold text-white mt-2">{alertCounts.low}</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="delay">Delay</option>
              <option value="conflict">Conflict</option>
              <option value="maintenance">Maintenance</option>
              <option value="safety">Safety</option>
              <option value="congestion">Congestion</option>
            </select>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No alerts match your criteria</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-slate-800 rounded-lg p-4 border-l-4 ${getSeverityColor(alert.severity).split(' ')[2]} border border-slate-700`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={getSeverityColor(alert.severity).split(' ')[0]}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium capitalize">
                        {alert.type.replace('_', ' ')}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getSeverityColor(alert.severity)}`}>
                        {alert.severity}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {new Date(alert.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition-colors">
                    Acknowledge
                  </button>
                  <button className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded transition-colors">
                    Resolve
                  </button>
                </div>
              </div>

              <p className="text-slate-300 mb-3">{alert.message}</p>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex space-x-4">
                  {alert.trainId && (
                    <span>Train: <span className="text-white">{alert.trainId}</span></span>
                  )}
                  {alert.sectionId && (
                    <span>Section: <span className="text-white">{alert.sectionId}</span></span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`w-2 h-2 rounded-full ${alert.resolved ? 'bg-green-400' : 'bg-red-400'}`}></span>
                  <span>{alert.resolved ? 'Resolved' : 'Active'}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};