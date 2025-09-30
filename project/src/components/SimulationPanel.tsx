import React, { useState } from 'react';
import { Train } from '../types';
import { Play, Pause, RotateCcw, Settings, TrendingUp } from 'lucide-react';

interface SimulationPanelProps {
  isActive: boolean;
  onToggle: (active: boolean) => void;
  trains: Train[];
  onSimulationResult: (result: any) => void;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({
  isActive,
  onToggle,
  trains,
  onSimulationResult
}) => {
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [scenarioType, setScenarioType] = useState<'delay' | 'congestion' | 'optimal'>('optimal');
  const [isRunning, setIsRunning] = useState(false);

  const startSimulation = () => {
    setIsRunning(true);
    onToggle(true);
    
    // Simulate optimization results
    setTimeout(() => {
      const result = {
        scenario: scenarioType,
        improvement: {
          delayReduction: Math.floor(Math.random() * 20) + 10,
          throughputIncrease: Math.floor(Math.random() * 15) + 5,
          fuelSavings: Math.floor(Math.random() * 25) + 15
        },
        affectedTrains: Math.floor(trains.length * 0.6),
        duration: simulationSpeed * 30
      };
      
      onSimulationResult(result);
      setIsRunning(false);
    }, 3000);
  };

  const stopSimulation = () => {
    setIsRunning(false);
    onToggle(false);
  };

  const resetSimulation = () => {
    setIsRunning(false);
    onToggle(false);
    setSimulationSpeed(1);
    setScenarioType('optimal');
  };

  return (
    <div>
      <div className="flex items-center space-x-2 mb-4">
        <Settings className="h-5 w-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-white">What-If Simulation</h3>
      </div>

      <div className="space-y-4">
        {/* Scenario Selection */}
        <div>
          <label className="text-sm text-slate-300 mb-2 block">Scenario Type</label>
          <select
            value={scenarioType}
            onChange={(e) => setScenarioType(e.target.value as any)}
            className="w-full p-2 bg-slate-700 text-white rounded text-sm"
            disabled={isRunning}
          >
            <option value="optimal">Optimal Routing</option>
            <option value="delay">Delay Recovery</option>
            <option value="congestion">Congestion Management</option>
          </select>
        </div>

        {/* Simulation Speed */}
        <div>
          <label className="text-sm text-slate-300 mb-2 block">
            Speed: {simulationSpeed}x
          </label>
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.5"
            value={simulationSpeed}
            onChange={(e) => setSimulationSpeed(Number(e.target.value))}
            className="w-full"
            disabled={isRunning}
          />
        </div>

        {/* Controls */}
        <div className="flex space-x-2">
          {!isRunning ? (
            <button
              onClick={startSimulation}
              className="flex items-center space-x-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors"
            >
              <Play className="h-4 w-4" />
              <span>Start</span>
            </button>
          ) : (
            <button
              onClick={stopSimulation}
              className="flex items-center space-x-1 px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition-colors"
            >
              <Pause className="h-4 w-4" />
              <span>Stop</span>
            </button>
          )}
          
          <button
            onClick={resetSimulation}
            className="flex items-center space-x-1 px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm rounded transition-colors"
            disabled={isRunning}
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>

        {/* Status */}
        {isActive && (
          <div className="bg-slate-700 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-400">Simulation Active</span>
            </div>
            <div className="text-xs text-slate-400">
              Analyzing {trains.length} trains across {scenarioType} scenario
            </div>
            
            {isRunning && (
              <div className="mt-2">
                <div className="w-full bg-slate-600 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Running optimization algorithms...
                </div>
              </div>
            )}
          </div>
        )}

        {/* Recent Results */}
        {!isRunning && (
          <div className="bg-slate-700 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-4 w-4 text-blue-400" />
              <span className="text-sm text-white">Last Simulation</span>
            </div>
            <div className="space-y-1 text-xs text-slate-300">
              <div>Delay Reduction: 12 minutes</div>
              <div>Throughput Increase: 8%</div>
              <div>Fuel Savings: 18%</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};