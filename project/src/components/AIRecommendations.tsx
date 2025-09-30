import React from 'react';
import { AIRecommendation } from '../types';
import { Brain, TrendingUp, CheckCircle, AlertCircle, Zap } from 'lucide-react';

interface AIRecommendationsProps {
  recommendations: AIRecommendation[];
  onApplyRecommendation: (recommendation: AIRecommendation) => void;
}

export const AIRecommendations: React.FC<AIRecommendationsProps> = ({
  recommendations,
  onApplyRecommendation
}) => {
  const getRecommendationIcon = (type: AIRecommendation['type']) => {
    switch (type) {
      case 'reroute': return <MapPin className="h-4 w-4" />;
      case 'speed_adjust': return <Zap className="h-4 w-4" />;
      case 'priority_change': return <TrendingUp className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-400 bg-green-900/30';
    if (confidence >= 0.6) return 'text-yellow-400 bg-yellow-900/30';
    return 'text-orange-400 bg-orange-900/30';
  };

  return (
    <div className="bg-slate-800 rounded-lg p-4">
      <div className="flex items-center space-x-2 mb-4">
        <Brain className="h-5 w-5 text-blue-400" />
        <h3 className="text-lg font-semibold text-white">AI Recommendations</h3>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec) => (
          <div key={rec.id} className="bg-slate-700 rounded-lg p-3">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className="text-blue-400">
                  {getRecommendationIcon(rec.type)}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">
                    Train {rec.trainId}
                  </div>
                  <div className="text-xs text-slate-400">
                    {rec.type.replace('_', ' ')}
                  </div>
                </div>
              </div>
              <div className={`text-xs px-2 py-1 rounded-full ${getConfidenceColor(rec.confidence)}`}>
                {Math.round(rec.confidence * 100)}%
              </div>
            </div>

            <p className="text-sm text-slate-300 mb-2">{rec.description}</p>

            <div className="text-xs text-green-400 mb-2">
              Expected: {rec.expectedImprovement}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-3">
              <div>Delay: -{rec.impact.delayReduction}m</div>
              <div>Throughput: +{rec.impact.throughputIncrease}%</div>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => onApplyRecommendation(rec)}
                className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition-colors"
              >
                <CheckCircle className="h-3 w-3" />
                <span>Apply</span>
              </button>
              
              <button className="text-xs text-slate-400 hover:text-slate-300">
                Details
              </button>
            </div>

            {rec.reasoning && rec.reasoning.length > 0 && (
              <div className="mt-2 pt-2 border-t border-slate-600">
                <div className="text-xs text-slate-400">
                  <strong>Reasoning:</strong> {rec.reasoning[0]}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Fix the import
import { MapPin } from 'lucide-react';