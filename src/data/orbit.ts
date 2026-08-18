// ============================================================
// ORBIT — Sample Data
// All data here is fictional. Used for demonstration purposes.
// ============================================================

export type LifeAreaId = 'work' | 'study' | 'health' | 'personal' | 'projects' | 'goals';

export interface LifeArea {
  id: LifeAreaId;
  label: string;
  color: string;
  colorVar: string;
  angle: number; // degrees for orbital positioning
  tasks: Task[];
  summary: string;
}

export interface Task {
  id: string;
  title: string;
  time?: string;
  priority: 'high' | 'medium' | 'low';
  type: string;
}

export interface WeekBlock {
  day: string;
  blocks: TimeBlock[];
}

export interface TimeBlock {
  area: LifeAreaId;
  label: string;
  start: number; // hour
  duration: number; // hours
}

// ── Life areas ─────────────────────────────────────────────
export const LIFE_AREAS: LifeArea[] = [
  {
    id: 'work',
    label: 'Work',
    color: '#6C8EFF',
    colorVar: 'var(--orbit-work)',
    angle: 60,
    summary: '12 tasks · 2 deadlines · 1 deep-work block',
    tasks: [
      { id: 'w1', title: 'Finish portfolio case study', time: '10:00–12:00', priority: 'high', type: 'Deep work' },
      { id: 'w2', title: 'Review pull requests', time: '14:00', priority: 'medium', type: 'Collaboration' },
      { id: 'w3', title: 'Sprint planning session', time: '15:30', priority: 'medium', type: 'Meeting' },
    ],
  },
  {
    id: 'study',
    label: 'Study',
    color: '#5BC4B0',
    colorVar: 'var(--orbit-study)',
    angle: 0,
    summary: '3 sessions · Chapter 4 in progress',
    tasks: [
      { id: 's1', title: 'Prepare placement practice', time: '17:00–18:00', priority: 'high', type: 'Study' },
      { id: 's2', title: 'Read system design chapter', time: '20:00', priority: 'medium', type: 'Reading' },
    ],
  },
  {
    id: 'health',
    label: 'Health',
    color: '#FF7B7B',
    colorVar: 'var(--orbit-health)',
    angle: 300,
    summary: '3 movement blocks · 7h sleep target',
    tasks: [
      { id: 'h1', title: 'Evening run', time: '19:30', priority: 'high', type: 'Movement' },
      { id: 'h2', title: 'Meal prep for tomorrow', time: '20:30', priority: 'low', type: 'Nutrition' },
    ],
  },
  {
    id: 'personal',
    label: 'Personal',
    color: '#FFB86C',
    colorVar: 'var(--orbit-personal)',
    angle: 240,
    summary: '1 commitment · 2 open loops',
    tasks: [
      { id: 'p1', title: 'Call with family', time: '18:30', priority: 'high', type: 'Relationship' },
      { id: 'p2', title: 'Finish reading "Deep Work"', priority: 'low', type: 'Learning' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    color: '#C084FC',
    colorVar: 'var(--orbit-projects)',
    angle: 150,
    summary: '2 active · 1 milestone this week',
    tasks: [
      { id: 'pr1', title: 'Orbit Homepage — Release candidate', time: '09:00–13:00', priority: 'high', type: 'Build' },
      { id: 'pr2', title: 'Side project — auth flow', priority: 'medium', type: 'Build' },
    ],
  },
  {
    id: 'goals',
    label: 'Goals',
    color: '#60D394',
    colorVar: 'var(--orbit-goals)',
    angle: 180,
    summary: '4 active goals · 1 due this month',
    tasks: [
      { id: 'g1', title: 'Land first frontend role', priority: 'high', type: 'Career' },
      { id: 'g2', title: 'Ship 3 portfolio projects', priority: 'high', type: 'Career' },
      { id: 'g3', title: 'Run 5k without stopping', priority: 'medium', type: 'Health' },
    ],
  },
];

// ── Focus score ─────────────────────────────────────────────
export const FOCUS_SCORE = 87;

// ── Priority tasks for dashboard ────────────────────────────
export const PRIORITY_TASKS: Array<{
  title: string;
  area: LifeAreaId;
  time?: string;
  type: string;
}> = [
  { title: 'Finish portfolio case study', area: 'work', time: '10:00–12:00', type: 'Deep work' },
  { title: 'Prepare placement practice', area: 'study', time: '17:00–18:00', type: 'Study' },
  { title: 'Evening run', area: 'health', time: '19:30', type: 'Health' },
  { title: 'Call with family', area: 'personal', time: '18:30', type: 'Personal' },
];

// ── Week timeline data ───────────────────────────────────────
export const WEEK_DATA: WeekBlock[] = [
  {
    day: 'Mon',
    blocks: [
      { area: 'work', label: 'Deep work', start: 9, duration: 3 },
      { area: 'study', label: 'Study', start: 17, duration: 1.5 },
      { area: 'health', label: 'Run', start: 19.5, duration: 1 },
    ],
  },
  {
    day: 'Tue',
    blocks: [
      { area: 'projects', label: 'Build', start: 9, duration: 4 },
      { area: 'work', label: 'Meetings', start: 14, duration: 2 },
      { area: 'personal', label: 'Family', start: 18.5, duration: 1 },
    ],
  },
  {
    day: 'Wed',
    blocks: [
      { area: 'work', label: 'Deep work', start: 10, duration: 3 },
      { area: 'study', label: 'Practice', start: 16, duration: 2 },
      { area: 'health', label: 'Gym', start: 19, duration: 1 },
    ],
  },
  {
    day: 'Thu',
    blocks: [
      { area: 'goals', label: 'Review', start: 9, duration: 1 },
      { area: 'projects', label: 'Build', start: 10, duration: 3 },
      { area: 'work', label: 'Review', start: 14, duration: 1.5 },
      { area: 'health', label: 'Run', start: 19.5, duration: 1 },
    ],
  },
  {
    day: 'Fri',
    blocks: [
      { area: 'work', label: 'Deep work', start: 9, duration: 2.5 },
      { area: 'study', label: 'Study', start: 15, duration: 2 },
      { area: 'personal', label: 'Recharge', start: 19, duration: 2 },
    ],
  },
];

// ── Orbit area map for quick lookup ─────────────────────────
export const LIFE_AREA_MAP: Record<LifeAreaId, LifeArea> = Object.fromEntries(
  LIFE_AREAS.map((a) => [a.id, a])
) as Record<LifeAreaId, LifeArea>;
