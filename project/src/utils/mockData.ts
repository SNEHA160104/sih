import { Train, Section, Alert, AIRecommendation } from '../types';

export function generateMockData() {
  const trains: Train[] = [
    {
      id: 'T001',
      number: '12002',
      name: 'Shatabdi Express',
      type: 'superfast',
      status: 'on_time',
      currentDelay: 2,
      speed: 110,
      position: { lat: 28.6339, lng: 77.2590, sectionId: 'SEC001' }, // Between Delhi and Ghaziabad
      route: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Kanpur'],
      priority: 'high',
      destination: 'Kanpur Central',
      estimatedArrival: '14:30',
      passengers: 1200,
      coaches: 18
    },
    {
      id: 'T002',
      number: '12004',
      name: 'Lucknow Mail',
      type: 'express',
      status: 'delayed',
      currentDelay: 15,
      speed: 85,
      position: { lat: 28.7041, lng: 77.8025, sectionId: 'SEC002' }, // Near Ghaziabad-Moradabad line
      route: ['Old Delhi', 'Ghaziabad', 'Moradabad', 'Bareilly'],
      priority: 'medium',
      destination: 'Lucknow Junction',
      estimatedArrival: '16:45',
      passengers: 980,
      coaches: 24
    },
    {
      id: 'T003',
      number: '14006',
      name: 'Lichchavi Express',
      type: 'express',
      status: 'critical',
      currentDelay: 45,
      speed: 60,
      position: { lat: 27.8974, lng: 78.0880, sectionId: 'SEC003' }, // Near Aligarh
      route: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Kanpur', 'Allahabad'],
      priority: 'high',
      destination: 'Darbhanga Junction',
      estimatedArrival: '22:15',
      passengers: 1450,
      coaches: 20
    },
    {
      id: 'T004',
      number: '12280',
      name: 'Taj Express',
      type: 'express',
      status: 'on_time',
      currentDelay: 0,
      speed: 105,
      position: { lat: 27.5706, lng: 77.7200, sectionId: 'SEC004' }, // Near Mathura
      route: ['New Delhi', 'Mathura', 'Agra Cantonment'],
      priority: 'medium',
      destination: 'Agra Cantonment',
      estimatedArrival: '10:30',
      passengers: 750,
      coaches: 16
    },
    {
      id: 'T005',
      number: '18478',
      name: 'Kalingutthkal Express',
      type: 'passenger',
      status: 'stopped',
      currentDelay: 8,
      speed: 0,
      position: { lat: 28.4595, lng: 77.0266, sectionId: 'SEC005' }, // Gurgaon station
      route: ['New Delhi', 'Gurgaon', 'Rewari', 'Jaipur'],
      priority: 'low',
      destination: 'Jaipur Junction',
      estimatedArrival: '18:20',
      passengers: 650,
      coaches: 22
    },
    {
      id: 'T006',
      number: '12056',
      name: 'Janshatabdi Express',
      type: 'superfast',
      status: 'on_time',
      currentDelay: 3,
      speed: 120,
      position: { lat: 28.8386, lng: 78.7733, sectionId: 'SEC006' },
      route: ['New Delhi', 'Ghaziabad', 'Moradabad', 'Bareilly'],
      priority: 'high',
      destination: 'Lucknow NE',
      estimatedArrival: '12:15',
      passengers: 1100,
      coaches: 12
    }
  ];

  const sections: Section[] = [
    {
      id: 'SEC001',
      name: 'Delhi-Ghaziabad',
      from: 'New Delhi',
      to: 'Ghaziabad',
      length: 25,
      capacity: 4,
      currentOccupancy: 2,
      status: 'occupied',
      signals: [],
      maxSpeed: 130
    },
    {
      id: 'SEC002',
      name: 'Ghaziabad-Aligarh',
      from: 'Ghaziabad',
      to: 'Aligarh',
      length: 130,
      capacity: 2,
      currentOccupancy: 1,
      status: 'occupied',
      signals: [],
      maxSpeed: 110
    },
    {
      id: 'SEC003',
      name: 'Aligarh-Kanpur',
      from: 'Aligarh',
      to: 'Kanpur',
      length: 190,
      capacity: 3,
      currentOccupancy: 1,
      status: 'clear',
      signals: [],
      maxSpeed: 120
    },
    {
      id: 'SEC004',
      name: 'Delhi-Mathura',
      from: 'New Delhi',
      to: 'Mathura',
      length: 145,
      capacity: 2,
      currentOccupancy: 1,
      status: 'occupied',
      signals: [],
      maxSpeed: 130
    },
    {
      id: 'SEC005',
      name: 'Delhi-Gurgaon',
      from: 'New Delhi',
      to: 'Gurgaon',
      length: 32,
      capacity: 3,
      currentOccupancy: 0,
      status: 'maintenance',
      signals: [],
      maxSpeed: 100
    },
    {
      id: 'SEC006',
      name: 'Ghaziabad-Moradabad',
      from: 'Ghaziabad',
      to: 'Moradabad',
      length: 165,
      capacity: 2,
      currentOccupancy: 2,
      status: 'occupied',
      signals: [],
      maxSpeed: 110
    }
  ];

  const alerts: Alert[] = [
    {
      id: 'A001',
      type: 'delay',
      severity: 'high',
      message: 'Train 12004 experiencing significant delay due to signal failure',
      trainId: 'T002',
      sectionId: 'SEC002',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      resolved: false
    },
    {
      id: 'A002',
      type: 'conflict',
      severity: 'critical',
      message: 'Potential route conflict detected between trains 12002 and 14006',
      trainId: 'T001',
      sectionId: 'SEC003',
      timestamp: new Date(Date.now() - 120000).toISOString(),
      resolved: false
    },
    {
      id: 'A003',
      type: 'maintenance',
      severity: 'medium',
      message: 'Scheduled maintenance on Delhi-Gurgaon section affecting train 18478',
      sectionId: 'SEC005',
      timestamp: new Date(Date.now() - 600000).toISOString(),
      resolved: false
    },
    {
      id: 'A004',
      type: 'congestion',
      severity: 'high',
      message: 'High traffic density in Ghaziabad-Moradabad section',
      sectionId: 'SEC006',
      timestamp: new Date(Date.now() - 180000).toISOString(),
      resolved: false
    }
  ];

  const aiRecommendations: AIRecommendation[] = [
    {
      id: 'R001',
      type: 'reroute',
      trainId: 'T002',
      confidence: 0.85,
      expectedImprovement: '12 minutes delay reduction',
      description: 'Reroute Lucknow Mail via alternate track to avoid congestion',
      impact: {
        delayReduction: 12,
        throughputIncrease: 15,
        fuelSavings: 8
      },
      reasoning: [
        'Current route has signal failure causing 15-minute delay',
        'Alternate route is clear with 90% on-time performance',
        'Minimal impact on other trains'
      ]
    },
    {
      id: 'R002',
      type: 'speed_adjust',
      trainId: 'T001',
      confidence: 0.92,
      expectedImprovement: '8% throughput increase',
      description: 'Increase Shatabdi Express speed to 125 km/h in clear sections',
      impact: {
        delayReduction: 5,
        throughputIncrease: 8,
        fuelSavings: 3
      },
      reasoning: [
        'Track conditions optimal for increased speed',
        'No conflicting traffic ahead',
        'Within safety parameters'
      ]
    },
    {
      id: 'R003',
      type: 'priority_change',
      trainId: 'T003',
      confidence: 0.78,
      expectedImprovement: '25 minutes delay recovery',
      description: 'Increase Lichchavi Express priority to high due to passenger load',
      impact: {
        delayReduction: 25,
        throughputIncrease: 5,
        fuelSavings: 12
      },
      reasoning: [
        'High passenger count (1450) justifies priority increase',
        'Current critical delay affects downstream services',
        'Green signal preference can reduce waiting time'
      ]
    }
  ];

  return {
    trains,
    sections,
    alerts,
    aiRecommendations
  };
}