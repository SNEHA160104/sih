import React from 'react';
import { Train, Section } from '../types';
import { TrendingUp, Clock, Users, Zap, Gauge, Target, Activity, Fuel } from 'lucide-react';

interface PerformanceMetricsProps {
  trains: Train[];
  sections: Section[];
}

export const PerformanceMetrics: React.FC<PerformanceMetricsProps> = ({
  trains,
  sections
}) => {
  // Calculate metrics
  const onTimeTrains = trains.filter(t => t.currentDelay <= 5).length;
  const onTimePerformance = (onTimeTrains / trains.length) * 100;
  const avgDelay = trains.reduce((sum, t) => sum + t.currentDelay, 0) / trains.length;
  const totalCapacity = sections.reduce((sum, s) => sum + s.capacity, 0);
  const totalOccupancy = sections.reduce((sum, s) => sum + s.currentOccupancy, 0);
  const utilization = (totalOccupancy / totalCapacity) * 100;
  const avgSpeed = trains.reduce((sum, t) => sum + t.speed, 0) / trains.length;
  const totalPassengers = trains.reduce((sum, t) => sum + (t.passengers || 0), 0);

  const MetricCard: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string;
    change?: string;
    color: string;
    description?: string;
  }> = ({ icon, label, value, change, color, description }) => (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-${color}-900/30`}>
          <div className={`text-${color}-400`}>{icon}</div>
        </div>
        {change && (
          <div className={`text-xs px-3 py-1 rounded-full ${
            change.startsWith('+') ? 'text-green-400 bg-green-900/30' : 'text-red-400 bg-red-900/30'
          }`}>
            {change}
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-white mb-2">{value}</div>
      <div className="text-sm text-slate-300 mb-1">{label}</div>
      {description && (
        <div className="text-xs text-slate-400">{description}</div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={<Target className="h-6 w-6" />}
          label="On-Time Performance"
          value={`${onTimePerformance.toFixed(1)}%`}
          change="+2.3%"
          color="green"
          description="Trains arriving within 5 minutes of schedule"
        />
        <MetricCard
          icon={<Clock className="h-6 w-6" />}
          label="Average Delay"
          value={`${avgDelay.toFixed(1)}m`}
          change="-1.2m"
          color="yellow"
          description="Mean delay across all active trains"
        />
        <MetricCard
          icon={<Gauge className="h-6 w-6" />}
          label="Network Utilization"
          value={`${utilization.toFixed(1)}%`}
          change="+5.4%"
          color="blue"
          description="Track capacity currently in use"
        />
        <MetricCard
          icon={<Zap className="h-6 w-6" />}
          label="Average Speed"
          value={`${avgSpeed.toFixed(1)} km/h`}
          color="purple"
          description="Mean operational speed"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          icon={<TrendingUp className="h-6 w-6" />}
          label="Throughput Efficiency"
          value="94.2%"
          change="+8.7%"
          color="green"
          description="Trains processed vs. capacity"
        />
        <MetricCard
          icon={<Users className="h-6 w-6" />}
          label="Total Passengers"
          value={totalPassengers.toLocaleString()}
          color="blue"
          description="Current passenger load"
        />
        <MetricCard
          icon={<Activity className="h-6 w-6" />}
          label="Active Trains"
          value={trains.length.toString()}
          color="indigo"
          description="Currently monitored trains"
        />
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Train Status Distribution */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Train Status Distribution</h3>
          <div className="space-y-3">
            {[
              { status: 'On Time', count: trains.filter(t => t.status === 'on_time').length, color: 'green' },
              { status: 'Delayed', count: trains.filter(t => t.status === 'delayed').length, color: 'yellow' },
              { status: 'Critical', count: trains.filter(t => t.status === 'critical').length, color: 'red' },
              { status: 'Stopped', count: trains.filter(t => t.status === 'stopped').length, color: 'gray' },
            ].map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full bg-${item.color}-400`}></div>
                  <span className="text-slate-300">{item.status}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-white font-medium">{item.count}</span>
                  <span className="text-slate-400 text-sm">
                    ({((item.count / trains.length) * 100).toFixed(1)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Capacity Overview */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Section Capacity</h3>
          <div className="space-y-3">
            {sections.map((section) => (
              <div key={section.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-sm">{section.name}</span>
                  <span className="text-slate-400 text-xs">
                    {section.currentOccupancy}/{section.capacity}
                  </span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      (section.currentOccupancy / section.capacity) > 0.8 ? 'bg-red-400' :
                      (section.currentOccupancy / section.capacity) > 0.6 ? 'bg-yellow-400' :
                      'bg-green-400'
                    }`}
                    style={{ width: `${(section.currentOccupancy / section.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Trends */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Performance Trends (Last 24 Hours)</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">+12%</div>
            <div className="text-sm text-slate-400">Punctuality Improvement</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">-8min</div>
            <div className="text-sm text-slate-400">Average Delay Reduction</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">+15%</div>
            <div className="text-sm text-slate-400">Throughput Increase</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">-22%</div>
            <div className="text-sm text-slate-400">Fuel Consumption</div>
          </div>
        </div>
      </div>
    </div>
  );
};