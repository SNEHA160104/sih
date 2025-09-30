import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { RailwayMap } from './components/RailwayMap';
import { ControlPanel } from './components/ControlPanel';
import { AIRecommendations } from './components/AIRecommendations';
import { SafetyPanel } from './components/SafetyPanel';
import { PerformanceMetrics } from './components/PerformanceMetrics';
import { AlertsPanel } from './components/AlertsPanel';
import { TrainDetails } from './components/TrainDetails';
import { SimulationPanel } from './components/SimulationPanel';
import { Train, Section, Alert, AIRecommendation } from './types';
import { generateMockData } from './utils/mockData';

type TabType = 'overview' | 'control' | 'ai-recommendations' | 'safety' | 'performance' | 'alerts' | 'simulation';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  const [trains, setTrains] = useState<Train[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [aiRecommendations, setAiRecommendations] = useState<AIRecommendation[]>([]);
  const [isSimulationMode, setIsSimulationMode] = useState(false);

  useEffect(() => {
    const mockData = generateMockData();
    setTrains(mockData.trains);
    setSections(mockData.sections);
    setAlerts(mockData.alerts);
    setAiRecommendations(mockData.aiRecommendations);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setTrains(prevTrains => 
        prevTrains.map(train => ({
          ...train,
          currentDelay: Math.max(0, train.currentDelay + (Math.random() - 0.5) * 2),
          speed: Math.max(0, Math.min(160, train.speed + (Math.random() - 0.5) * 10))
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="flex h-full">
            {/* Main Railway Map */}
            <div className="flex-1 relative">
              <RailwayMap 
                trains={trains}
                sections={sections}
                selectedTrain={selectedTrain}
                onTrainClick={setSelectedTrain}
                isSimulationMode={isSimulationMode}
              />
            </div>

            {/* Right Panel - Train Details */}
            {selectedTrain && (
              <div className="w-80 bg-slate-800 border-l border-slate-700">
                <TrainDetails 
                  train={selectedTrain}
                  onClose={() => setSelectedTrain(null)}
                  onUpdateRoute={(trainId, newRoute) => {
                    setTrains(prev => prev.map(t => 
                      t.id === trainId ? { ...t, route: newRoute } : t
                    ));
                  }}
                />
              </div>
            )}
          </div>
        );

      case 'control':
        return (
          <div className="p-6 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Train Control Center</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ControlPanel 
                trains={trains}
                onTrainSelect={setSelectedTrain}
                selectedTrain={selectedTrain}
              />
              {selectedTrain && (
                <TrainDetails 
                  train={selectedTrain}
                  onClose={() => setSelectedTrain(null)}
                  onUpdateRoute={(trainId, newRoute) => {
                    setTrains(prev => prev.map(t => 
                      t.id === trainId ? { ...t, route: newRoute } : t
                    ));
                  }}
                />
              )}
            </div>
          </div>
        );

      case 'ai-recommendations':
        return (
          <div className="p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">AI-Powered Recommendations</h2>
            <AIRecommendations 
              recommendations={aiRecommendations}
              onApplyRecommendation={(rec) => {
                console.log('Applying recommendation:', rec);
                // Update train routing based on recommendation
              }}
            />
          </div>
        );

      case 'safety':
        return (
          <div className="p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Safety Monitoring</h2>
            <SafetyPanel alerts={alerts} />
          </div>
        );

      case 'performance':
        return (
          <div className="p-6 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Performance Analytics</h2>
            <PerformanceMetrics trains={trains} sections={sections} />
          </div>
        );

      case 'alerts':
        return (
          <div className="p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">System Alerts</h2>
            <AlertsPanel alerts={alerts} />
          </div>
        );

      case 'simulation':
        return (
          <div className="p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">What-If Simulation</h2>
            <SimulationPanel 
              isActive={isSimulationMode}
              onToggle={setIsSimulationMode}
              trains={trains}
              onSimulationResult={(result) => {
                console.log('Simulation result:', result);
              }}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="h-[calc(100vh-140px)]">
        {renderTabContent()}
      </div>
    </div>
  );
}

export default App;