export interface Train {
  id: string;
  number: string;
  name: string;
  type: 'express' | 'passenger' | 'freight' | 'superfast';
  status: 'on_time' | 'delayed' | 'critical' | 'stopped';
  currentDelay: number; // in minutes
  speed: number; // in km/h
  position: {
    lat: number;
    lng: number;
    sectionId: string;
  };
  route: string[];
  priority: 'high' | 'medium' | 'low';
  destination: string;
  estimatedArrival: string;
  passengers?: number;
  coaches?: number;
}

export interface Section {
  id: string;
  name: string;
  from: string;
  to: string;
  length: number; // in km
  capacity: number;
  currentOccupancy: number;
  status: 'clear' | 'occupied' | 'blocked' | 'maintenance';
  signals: Signal[];
  maxSpeed: number;
}

export interface Signal {
  id: string;
  position: { lat: number; lng: number };
  status: 'green' | 'yellow' | 'red';
  type: 'automatic' | 'manual';
}

export interface Alert {
  id: string;
  type: 'delay' | 'conflict' | 'maintenance' | 'safety' | 'congestion';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  trainId?: string;
  sectionId?: string;
  timestamp: string;
  resolved: boolean;
}

export interface AIRecommendation {
  id: string;
  type: 'reroute' | 'speed_adjust' | 'priority_change' | 'stop_extend' | 'platform_change';
  trainId: string;
  confidence: number; // 0-1
  expectedImprovement: string;
  description: string;
  impact: {
    delayReduction: number;
    throughputIncrease: number;
    fuelSavings?: number;
  };
  reasoning: string[];
  alternatives?: AIRecommendation[];
}

export interface PerformanceMetrics {
  avgDelay: number;
  onTimePerformance: number;
  throughput: number;
  utilization: number;
  fuelEfficiency: number;
  passengerSatisfaction: number;
}