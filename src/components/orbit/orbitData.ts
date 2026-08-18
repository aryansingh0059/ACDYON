// ============================================================
// ORBIT — Memphis Orbital Visualization Data Model
// Saturated flat fills · High-contrast outlines · Real continuous rotation
// ============================================================

export type OrbitalLayer = 'inner' | 'middle' | 'outer';
export type OrbitAreaId = 'work' | 'study' | 'health' | 'personal' | 'projects' | 'goals';

export interface OrbitNodeData {
  id: OrbitAreaId;
  label: string;
  category: string;
  layer: OrbitalLayer;
  angle: number; // Starting angle in degrees
  radiusFactor: number; // Factor of visualization size
  velocity: number; // Angular velocity in degrees per second
  direction: 1 | -1; // 1 = clockwise, -1 = counter-clockwise
  color: string;
  summary: string;
  metrics: {
    primary: string;
    secondary: string;
    tertiary?: string;
  };
  tasks: Array<{
    id: string;
    title: string;
    time?: string;
    type: string;
    priority: 'high' | 'medium' | 'low';
  }>;
}

export interface OrbitSystemData {
  center: {
    eyebrow: string;
    title: string;
    score: number;
    sublabel: string;
    status: string;
  };
  nodes: OrbitNodeData[];
}

export const ORBIT_SYSTEM_DATA: OrbitSystemData = {
  center: {
    eyebrow: 'THIS WEEK',
    title: 'Focus 87',
    score: 87,
    sublabel: '6 active life planes',
    status: 'OPTIMAL EQUILIBRIUM',
  },
  nodes: [
    {
      id: 'work',
      label: 'Work',
      category: 'Deep Execution',
      layer: 'inner',
      angle: 45,
      radiusFactor: 0.23,
      velocity: 6.8, // ~0.118 rad/s
      direction: 1, // clockwise
      color: '#3AA0FF', // Sky Blue
      summary: '12 tasks · 2 deadlines · 3.2h focus',
      metrics: {
        primary: '12 tasks queued',
        secondary: '2 key deadlines',
        tertiary: '3.2h deep focus block',
      },
      tasks: [
        { id: 'w1', title: 'Finish portfolio case study', time: '10:00–12:00', type: 'Deep work', priority: 'high' },
        { id: 'w2', title: 'Sprint architecture review', time: '14:30', type: 'Review', priority: 'medium' },
      ],
    },
    {
      id: 'study',
      label: 'Study',
      category: 'Cognitive Mastery',
      layer: 'inner',
      angle: 315,
      radiusFactor: 0.23,
      velocity: 7.2, // ~0.125 rad/s
      direction: 1, // clockwise
      color: '#12B3A4', // Teal
      summary: '4 sessions · 2 exams · 6.5h planned',
      metrics: {
        primary: '4 study sessions',
        secondary: '2 practice exams',
        tertiary: '6.5h planned mastery',
      },
      tasks: [
        { id: 's1', title: 'System design practice', time: '17:00–18:30', type: 'Study', priority: 'high' },
        { id: 's2', title: 'Algorithms review', time: '20:00', type: 'Practice', priority: 'medium' },
      ],
    },
    {
      id: 'health',
      label: 'Health',
      category: 'Physical Vitality',
      layer: 'middle',
      angle: 215,
      radiusFactor: 0.35,
      velocity: 4.8, // ~0.083 rad/s
      direction: -1, // counter-clockwise
      color: '#FF5B57', // Coral
      summary: '5 workouts · 7.4h sleep avg · 82 recovery',
      metrics: {
        primary: '5 movement blocks',
        secondary: '7.4h sleep average',
        tertiary: '82 recovery index',
      },
      tasks: [
        { id: 'h1', title: 'Evening interval run', time: '19:30', type: 'Cardio', priority: 'high' },
        { id: 'h2', title: 'Hydration & mobility reset', time: '21:00', type: 'Recovery', priority: 'low' },
      ],
    },
    {
      id: 'personal',
      label: 'Personal',
      category: 'Relationships & Life',
      layer: 'middle',
      angle: 135,
      radiusFactor: 0.35,
      velocity: 4.5, // ~0.078 rad/s
      direction: 1, // clockwise
      color: '#FFC531', // Mustard
      summary: '3 commitments · 2 events this week',
      metrics: {
        primary: '3 key commitments',
        secondary: '2 scheduled events',
        tertiary: 'Uncluttered life admin',
      },
      tasks: [
        { id: 'p1', title: 'Family dinner & catchup', time: '18:30', type: 'Social', priority: 'high' },
        { id: 'p2', title: 'Read "Deep Work" ch. 4', time: '21:30', type: 'Personal', priority: 'low' },
      ],
    },
    {
      id: 'projects',
      label: 'Projects',
      category: 'Active Builds',
      layer: 'outer',
      angle: 80,
      radiusFactor: 0.44,
      velocity: 3.2, // ~0.055 rad/s
      direction: 1, // clockwise
      color: '#6B5BE6', // Violet
      summary: '3 active builds · 1 milestone release',
      metrics: {
        primary: '3 active builds',
        secondary: '1 milestone target',
        tertiary: 'Production candidate',
      },
      tasks: [
        { id: 'pr1', title: 'Orbit Homepage — Release candidate', time: '09:00–13:00', type: 'Engineering', priority: 'high' },
        { id: 'pr2', title: 'Open-source SVG toolkit', type: 'Release', priority: 'medium' },
      ],
    },
    {
      id: 'goals',
      label: 'Goals',
      category: 'Quarterly Trajectory',
      layer: 'outer',
      angle: 190,
      radiusFactor: 0.44,
      velocity: 2.8, // ~0.048 rad/s
      direction: -1, // counter-clockwise
      color: '#12B3A4', // Teal
      summary: '4 quarterly goals · 78% velocity',
      metrics: {
        primary: '4 quarterly goals',
        secondary: '78% target velocity',
        tertiary: '0 high-risk drifts',
      },
      tasks: [
        { id: 'g1', title: 'Land high-growth frontend role', type: 'Career', priority: 'high' },
        { id: 'g2', title: 'Maintain 5k weekly running streak', type: 'Health', priority: 'medium' },
      ],
    },
  ],
};
