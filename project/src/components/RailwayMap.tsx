import React, { useEffect, useRef, useState } from 'react';
import { Train, Section } from '../types';
import { MapPin, Navigation, AlertTriangle, Zap } from 'lucide-react';

interface RailwayMapProps {
  trains: Train[];
  sections: Section[];
  selectedTrain: Train | null;
  onTrainClick: (train: Train) => void;
  isSimulationMode: boolean;
}

export const RailwayMap: React.FC<RailwayMapProps> = ({
  trains,
  sections,
  selectedTrain,
  onTrainClick,
  isSimulationMode
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });

  // Railway network data for Delhi-NCR region
  const stations = [
    { name: 'New Delhi', x: 200, y: 300, id: 'NDLS' },
    { name: 'Ghaziabad', x: 450, y: 200, id: 'GZB' },
    { name: 'Mathura', x: 300, y: 500, id: 'MTJ' },
    { name: 'Agra Cantt', x: 400, y: 600, id: 'AGC' },
    { name: 'Gurgaon', x: 150, y: 400, id: 'GGN' },
    { name: 'Moradabad', x: 600, y: 150, id: 'MB' },
    { name: 'Aligarh', x: 500, y: 400, id: 'ALJN' },
  ];

  const railwayRoutes = [
    {
      name: 'Delhi-Ghaziabad Main Line',
      path: [
        { x: 200, y: 300 }, // New Delhi
        { x: 450, y: 200 }, // Ghaziabad
      ],
      color: '#3B82F6'
    },
    {
      name: 'Delhi-Agra Line',
      path: [
        { x: 200, y: 300 }, // New Delhi
        { x: 300, y: 500 }, // Mathura
        { x: 400, y: 600 }, // Agra
      ],
      color: '#10B981'
    },
    {
      name: 'Delhi-Jaipur Line',
      path: [
        { x: 200, y: 300 }, // New Delhi
        { x: 150, y: 400 }, // Gurgaon
      ],
      color: '#F59E0B'
    },
    {
      name: 'Ghaziabad-Moradabad Line',
      path: [
        { x: 450, y: 200 }, // Ghaziabad
        { x: 600, y: 150 }, // Moradabad
      ],
      color: '#8B5CF6'
    },
    {
      name: 'Delhi-Aligarh Line',
      path: [
        { x: 200, y: 300 }, // New Delhi
        { x: 500, y: 400 }, // Aligarh
      ],
      color: '#EF4444'
    }
  ];

  useEffect(() => {
    if (mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect();
      setMapDimensions({ width: rect.width, height: rect.height });
    }
  }, []);

  const getTrainPosition = (train: Train) => {
    // Convert lat/lng to SVG coordinates based on train's route
    const baseX = 200 + (train.position.lng - 77.2090) * 2000;
    const baseY = 300 - (train.position.lat - 28.6139) * 2000;
    
    return {
      x: Math.max(50, Math.min(750, baseX)),
      y: Math.max(50, Math.min(650, baseY))
    };
  };

  const getTrainColor = (status: Train['status']) => {
    switch (status) {
      case 'on_time': return '#10B981';
      case 'delayed': return '#F59E0B';
      case 'critical': return '#EF4444';
      case 'stopped': return '#6B7280';
      default: return '#3B82F6';
    }
  };

  const getSectionColor = (status: Section['status']) => {
    switch (status) {
      case 'clear': return 'border-green-400';
      case 'occupied': return 'border-yellow-400';
      case 'blocked': return 'border-red-400';
      case 'maintenance': return 'border-orange-400';
      default: return 'border-gray-400';
    }
  };

  return (
    <div className="relative w-full h-full bg-slate-900">
      {/* Custom Railway Map */}
      <div ref={mapRef} className="w-full h-full relative overflow-hidden">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 800 700"
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' }}
        >
          {/* Background Grid */}
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#475569" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Railway Lines */}
          {railwayRoutes.map((route, index) => (
            <g key={index}>
              <polyline
                points={route.path.map(p => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke={route.color}
                strokeWidth="4"
                strokeOpacity="0.8"
                strokeDasharray="none"
              />
              {/* Railway Line Labels */}
              <text
                x={route.path[0].x + 10}
                y={route.path[0].y - 10}
                fill={route.color}
                fontSize="10"
                fontWeight="bold"
                className="select-none"
              >
                {route.name.split('-')[1]}
              </text>
            </g>
          ))}

          {/* Stations */}
          {stations.map((station) => (
            <g key={station.id}>
              <circle
                cx={station.x}
                cy={station.y}
                r="8"
                fill="#ffffff"
                stroke="#1f2937"
                strokeWidth="2"
              />
              <text
                x={station.x}
                y={station.y - 15}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="12"
                fontWeight="bold"
                className="select-none"
              >
                {station.name}
              </text>
              <text
                x={station.x}
                y={station.y + 25}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
                className="select-none"
              >
                {station.id}
              </text>
            </g>
          ))}

          {/* Trains */}
          {trains.map((train) => {
            const pos = getTrainPosition(train);
            const isSelected = selectedTrain?.id === train.id;
            
            return (
              <g key={train.id}>
                {/* Train Marker */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isSelected ? "12" : "8"}
                  fill={getTrainColor(train.status)}
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-200 hover:r-10"
                  onClick={() => onTrainClick(train)}
                />
                
                {/* Train Icon */}
                <text
                  x={pos.x}
                  y={pos.y + 1}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="8"
                  fontWeight="bold"
                  className="select-none pointer-events-none"
                >
                  🚂
                </text>

                {/* Train Label */}
                <text
                  x={pos.x}
                  y={pos.y - 20}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontWeight="bold"
                  className="select-none"
                >
                  {train.number}
                </text>

                {/* Speed Indicator */}
                <text
                  x={pos.x}
                  y={pos.y + 30}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="8"
                  className="select-none"
                >
                  {train.speed} km/h
                </text>

                {/* Selection Ring */}
                {isSelected && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="16"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                    className="animate-pulse"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Simulation Mode Overlay */}
      {isSimulationMode && (
        <div className="absolute top-4 right-4 bg-blue-900/90 text-blue-200 px-4 py-2 rounded-lg z-10">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Simulation Mode Active</span>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute top-4 left-4 bg-slate-800/95 p-4 rounded-lg z-10 backdrop-blur-sm">
        <h4 className="text-sm font-medium text-white mb-3">Train Status Legend</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-xs text-slate-300">On Time</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-xs text-slate-300">Delayed</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-xs text-slate-300">Critical</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span className="text-xs text-slate-300">Stopped</span>
          </div>
        </div>
        
        <h4 className="text-sm font-medium text-white mb-2 mt-4">Railway Lines</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-blue-500"></div>
            <span className="text-xs text-slate-300">Delhi-Ghaziabad</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-green-500"></div>
            <span className="text-xs text-slate-300">Delhi-Agra</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-yellow-500"></div>
            <span className="text-xs text-slate-300">Delhi-Jaipur</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-purple-500"></div>
            <span className="text-xs text-slate-300">Ghaziabad-Moradabad</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-red-500"></div>
            <span className="text-xs text-slate-300">Delhi-Aligarh</span>
          </div>
        </div>
      </div>

      {/* Section Status Panel */}
      <div className="absolute bottom-4 left-4 right-4 bg-slate-800/95 p-4 rounded-lg z-10 backdrop-blur-sm">
        <h4 className="text-sm font-medium text-white mb-3">Section Status</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {sections.map((section) => (
            <div key={section.id} className={`p-2 rounded border-2 ${getSectionColor(section.status)} bg-slate-700/50`}>
              <div className="text-xs text-slate-300 font-medium">{section.name}</div>
              <div className="text-xs text-slate-400 mt-1">
                Occupancy: {section.currentOccupancy}/{section.capacity}
              </div>
              <div className="text-xs text-slate-400">
                Status: {section.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Stats */}
      <div className="absolute top-4 right-20 bg-slate-800/95 p-3 rounded-lg z-10 backdrop-blur-sm">
        <div className="text-xs text-slate-400 mb-1">Active Trains</div>
        <div className="text-lg font-bold text-white">{trains.length}</div>
        <div className="text-xs text-green-400 mt-1">
          {trains.filter(t => t.status === 'on_time').length} on time
        </div>
      </div>

      {/* Train Details Popup */}
      {selectedTrain && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-800/95 p-6 rounded-lg z-20 backdrop-blur-sm border border-slate-600">
          <div className="text-white min-w-64">
            <h3 className="text-lg font-bold mb-2">{selectedTrain.name}</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Number:</strong> {selectedTrain.number}</p>
              <p><strong>Speed:</strong> {selectedTrain.speed} km/h</p>
              <p><strong>Status:</strong> <span className={`px-2 py-1 rounded text-xs ${
                selectedTrain.status === 'on_time' ? 'bg-green-600' :
                selectedTrain.status === 'delayed' ? 'bg-yellow-600' :
                selectedTrain.status === 'critical' ? 'bg-red-600' : 'bg-gray-600'
              }`}>{selectedTrain.status.replace('_', ' ')}</span></p>
              <p><strong>Delay:</strong> {selectedTrain.currentDelay > 0 ? `+${selectedTrain.currentDelay}m` : 'On time'}</p>
              <p><strong>Destination:</strong> {selectedTrain.destination}</p>
              {selectedTrain.passengers && <p><strong>Passengers:</strong> {selectedTrain.passengers}</p>}
            </div>
            <button
              onClick={() => onTrainClick(selectedTrain)}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};