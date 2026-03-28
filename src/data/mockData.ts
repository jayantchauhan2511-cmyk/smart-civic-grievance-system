export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';
export type Priority = 'High' | 'Medium' | 'Low';
export type Category = 'Roads' | 'Water' | 'Electricity' | 'Garbage' | 'Sanitation' | 'Public Safety' | 'Parks' | 'Drainage';
export type UserRole = 'citizen' | 'worker' | 'admin';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: Category;
  location: string;
  status: ComplaintStatus;
  priority: Priority;
  votes: number;
  citizenId: string;
  citizenName: string;
  assignedWorker: string;
  assignedWorkerId: string;
  department: string;
  createdAt: string;
  deadline: string;
  progressNotes: { note: string; date: string; by: string }[];
  imageUrl?: string;
  resolvedAt?: string;
  rating?: number;
  feedback?: string;
  votedBy: string[];
}

export interface Worker {
  id: string;
  name: string;
  department: string;
  email: string;
  activeTasks: number;
  completedTasks: number;
  avgResolutionDays: number;
  efficiencyScore: number;
  rating: number;
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'urgent';
  time: string;
  read: boolean;
}

export const CATEGORIES: Category[] = ['Roads', 'Water', 'Electricity', 'Garbage', 'Sanitation', 'Public Safety', 'Parks', 'Drainage'];
export const LOCATIONS = ['Sector 12', 'Sector 15', 'Sector 22', 'Sector 34', 'Sector 45', 'Old City', 'New Town', 'Industrial Area', 'Market Road', 'Civil Lines'];
export const STATUSES: ComplaintStatus[] = ['Pending', 'In Progress', 'Resolved'];

export const workers: Worker[] = [
  { id: 'w1', name: 'Rajesh Kumar', department: 'Roads', email: 'rajesh@gov.in', activeTasks: 5, completedTasks: 42, avgResolutionDays: 3.2, efficiencyScore: 87, rating: 4.3 },
  { id: 'w2', name: 'Priya Sharma', department: 'Water', email: 'priya@gov.in', activeTasks: 3, completedTasks: 58, avgResolutionDays: 2.1, efficiencyScore: 94, rating: 4.7 },
  { id: 'w3', name: 'Amit Singh', department: 'Electricity', email: 'amit@gov.in', activeTasks: 7, completedTasks: 35, avgResolutionDays: 4.5, efficiencyScore: 72, rating: 3.9 },
  { id: 'w4', name: 'Sunita Devi', department: 'Sanitation', email: 'sunita@gov.in', activeTasks: 4, completedTasks: 61, avgResolutionDays: 1.8, efficiencyScore: 96, rating: 4.8 },
  { id: 'w5', name: 'Vikram Yadav', department: 'Garbage', email: 'vikram@gov.in', activeTasks: 6, completedTasks: 29, avgResolutionDays: 3.8, efficiencyScore: 68, rating: 3.5 },
  { id: 'w6', name: 'Meena Patel', department: 'Parks', email: 'meena@gov.in', activeTasks: 2, completedTasks: 47, avgResolutionDays: 2.5, efficiencyScore: 91, rating: 4.5 },
];

export const complaints: Complaint[] = [
  {
    id: 'CMP-001', title: 'Large Pothole on Main Road', description: 'A dangerous pothole near the school zone causing accidents. Multiple vehicles damaged.', category: 'Roads', location: 'Sector 12', status: 'In Progress', priority: 'High', votes: 24, citizenId: 'c1', citizenName: 'Rahul Mehta', assignedWorker: 'Rajesh Kumar', assignedWorkerId: 'w1', department: 'Roads', createdAt: '2025-03-15', deadline: '2025-03-25', progressNotes: [{ note: 'Inspection completed', date: '2025-03-16', by: 'Rajesh Kumar' }, { note: 'Material ordered for repair', date: '2025-03-18', by: 'Rajesh Kumar' }], votedBy: ['c1', 'c2', 'c3'],
  },
  {
    id: 'CMP-002', title: 'Water Supply Disruption', description: 'No water supply for 3 days in the entire sector. Residents facing severe issues.', category: 'Water', location: 'Sector 22', status: 'Pending', priority: 'High', votes: 45, citizenId: 'c2', citizenName: 'Anjali Gupta', assignedWorker: 'Priya Sharma', assignedWorkerId: 'w2', department: 'Water', createdAt: '2025-03-20', deadline: '2025-03-23', progressNotes: [], votedBy: ['c1', 'c2'],
  },
  {
    id: 'CMP-003', title: 'Street Light Not Working', description: 'Multiple street lights on the main road are non-functional for weeks.', category: 'Electricity', location: 'Sector 15', status: 'Resolved', priority: 'Medium', votes: 12, citizenId: 'c3', citizenName: 'Karan Verma', assignedWorker: 'Amit Singh', assignedWorkerId: 'w3', department: 'Electricity', createdAt: '2025-03-10', deadline: '2025-03-18', progressNotes: [{ note: 'Bulbs replaced', date: '2025-03-14', by: 'Amit Singh' }], resolvedAt: '2025-03-14', rating: 4, feedback: 'Good work, timely resolution.', votedBy: ['c3'],
  },
  {
    id: 'CMP-004', title: 'Garbage Not Collected', description: 'Garbage has been piling up for a week. Health hazard for residents.', category: 'Garbage', location: 'Old City', status: 'In Progress', priority: 'High', votes: 32, citizenId: 'c4', citizenName: 'Deepika Nair', assignedWorker: 'Vikram Yadav', assignedWorkerId: 'w5', department: 'Garbage', createdAt: '2025-03-18', deadline: '2025-03-22', progressNotes: [{ note: 'Team dispatched', date: '2025-03-19', by: 'Vikram Yadav' }], votedBy: ['c4', 'c2'],
  },
  {
    id: 'CMP-005', title: 'Broken Park Bench', description: 'Park bench in central park is broken and unsafe for elderly.', category: 'Parks', location: 'Sector 34', status: 'Pending', priority: 'Low', votes: 5, citizenId: 'c5', citizenName: 'Suresh Iyer', assignedWorker: 'Meena Patel', assignedWorkerId: 'w6', department: 'Parks', createdAt: '2025-03-21', deadline: '2025-04-01', progressNotes: [], votedBy: ['c5'],
  },
  {
    id: 'CMP-006', title: 'Sewage Overflow', description: 'Sewage overflowing on main road causing foul smell and health hazard.', category: 'Sanitation', location: 'Market Road', status: 'In Progress', priority: 'High', votes: 38, citizenId: 'c1', citizenName: 'Rahul Mehta', assignedWorker: 'Sunita Devi', assignedWorkerId: 'w4', department: 'Sanitation', createdAt: '2025-03-19', deadline: '2025-03-22', progressNotes: [{ note: 'Cleaning crew assigned', date: '2025-03-20', by: 'Sunita Devi' }], votedBy: ['c1', 'c4'],
  },
  {
    id: 'CMP-007', title: 'Power Outage in Area', description: 'Frequent power cuts lasting 4-5 hours daily affecting businesses.', category: 'Electricity', location: 'Industrial Area', status: 'Pending', priority: 'High', votes: 56, citizenId: 'c6', citizenName: 'Pooja Reddy', assignedWorker: 'Amit Singh', assignedWorkerId: 'w3', department: 'Electricity', createdAt: '2025-03-22', deadline: '2025-03-26', progressNotes: [], votedBy: ['c6', 'c1', 'c3'],
  },
  {
    id: 'CMP-008', title: 'Road Flooding Issue', description: 'Waterlogging on main road during rains due to blocked drainage.', category: 'Drainage', location: 'Sector 45', status: 'Resolved', priority: 'Medium', votes: 18, citizenId: 'c2', citizenName: 'Anjali Gupta', assignedWorker: 'Rajesh Kumar', assignedWorkerId: 'w1', department: 'Roads', createdAt: '2025-03-08', deadline: '2025-03-16', progressNotes: [{ note: 'Drainage cleared', date: '2025-03-12', by: 'Rajesh Kumar' }, { note: 'Road repaired', date: '2025-03-14', by: 'Rajesh Kumar' }], resolvedAt: '2025-03-14', rating: 5, feedback: 'Excellent! No more flooding.', votedBy: ['c2'],
  },
  {
    id: 'CMP-009', title: 'Illegal Dumping Ground', description: 'Vacant plot being used as illegal dump. Attracting stray animals.', category: 'Garbage', location: 'New Town', status: 'Pending', priority: 'Medium', votes: 15, citizenId: 'c3', citizenName: 'Karan Verma', assignedWorker: 'Vikram Yadav', assignedWorkerId: 'w5', department: 'Garbage', createdAt: '2025-03-23', deadline: '2025-03-30', progressNotes: [], votedBy: ['c3'],
  },
  {
    id: 'CMP-010', title: 'Water Pipeline Leak', description: 'Major water pipeline leak wasting thousands of liters daily.', category: 'Water', location: 'Civil Lines', status: 'In Progress', priority: 'High', votes: 29, citizenId: 'c5', citizenName: 'Suresh Iyer', assignedWorker: 'Priya Sharma', assignedWorkerId: 'w2', department: 'Water', createdAt: '2025-03-20', deadline: '2025-03-24', progressNotes: [{ note: 'Leak identified and marked', date: '2025-03-21', by: 'Priya Sharma' }], votedBy: ['c5', 'c6'],
  },
];

export const notifications: Notification[] = [
  { id: 'n1', message: 'New complaint assigned: CMP-007', type: 'info', time: '2 min ago', read: false },
  { id: 'n2', message: 'Deadline approaching for CMP-002', type: 'warning', time: '1 hour ago', read: false },
  { id: 'n3', message: 'CMP-003 resolved successfully', type: 'success', time: '3 hours ago', read: true },
  { id: 'n4', message: 'CMP-004 marked as urgent by admin', type: 'urgent', time: '5 hours ago', read: false },
  { id: 'n5', message: 'New feedback received on CMP-008', type: 'info', time: '1 day ago', read: true },
];

export const categoryKeywords: Record<string, Category> = {
  road: 'Roads', pothole: 'Roads', highway: 'Roads', street: 'Roads', pavement: 'Roads',
  water: 'Water', pipeline: 'Water', supply: 'Water', leak: 'Water', tap: 'Water',
  electric: 'Electricity', power: 'Electricity', light: 'Electricity', transformer: 'Electricity', outage: 'Electricity',
  garbage: 'Garbage', waste: 'Garbage', dump: 'Garbage', trash: 'Garbage', litter: 'Garbage',
  sewer: 'Sanitation', sewage: 'Sanitation', drain: 'Sanitation', toilet: 'Sanitation', hygiene: 'Sanitation',
  safety: 'Public Safety', crime: 'Public Safety', theft: 'Public Safety', danger: 'Public Safety',
  park: 'Parks', garden: 'Parks', playground: 'Parks', bench: 'Parks', tree: 'Parks',
  drainage: 'Drainage', flood: 'Drainage', waterlog: 'Drainage',
};

export function detectCategory(text: string): Category | null {
  const lower = text.toLowerCase();
  for (const [keyword, category] of Object.entries(categoryKeywords)) {
    if (lower.includes(keyword)) return category;
  }
  return null;
}

export function findSimilarComplaints(category: Category, location: string, allComplaints: Complaint[]): Complaint[] {
  return allComplaints.filter(c => c.category === category || c.location === location);
}

export function getDeadlineDays(deadline: string): number {
  const d = new Date(deadline);
  const now = new Date();
  return Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export const chartData = {
  categoryDistribution: [
    { name: 'Roads', value: 28, fill: 'hsl(220, 70%, 25%)' },
    { name: 'Water', value: 22, fill: 'hsl(200, 70%, 50%)' },
    { name: 'Electricity', value: 18, fill: 'hsl(45, 90%, 55%)' },
    { name: 'Garbage', value: 15, fill: 'hsl(152, 60%, 42%)' },
    { name: 'Sanitation', value: 10, fill: 'hsl(0, 70%, 55%)' },
    { name: 'Others', value: 7, fill: 'hsl(270, 50%, 55%)' },
  ],
  complaintsOverTime: [
    { month: 'Oct', complaints: 45, resolved: 38 },
    { month: 'Nov', complaints: 52, resolved: 44 },
    { month: 'Dec', complaints: 48, resolved: 42 },
    { month: 'Jan', complaints: 61, resolved: 50 },
    { month: 'Feb', complaints: 55, resolved: 48 },
    { month: 'Mar', complaints: 67, resolved: 52 },
  ],
  areaComplaints: [
    { area: 'Sector 12', count: 18 },
    { area: 'Sector 22', count: 24 },
    { area: 'Old City', count: 31 },
    { area: 'Sector 15', count: 12 },
    { area: 'Market Rd', count: 20 },
    { area: 'New Town', count: 15 },
  ],
  workerPerformance: [
    { name: 'Rajesh', completed: 42, pending: 5, score: 87 },
    { name: 'Priya', completed: 58, pending: 3, score: 94 },
    { name: 'Amit', completed: 35, pending: 7, score: 72 },
    { name: 'Sunita', completed: 61, pending: 4, score: 96 },
    { name: 'Vikram', completed: 29, pending: 6, score: 68 },
    { name: 'Meena', completed: 47, pending: 2, score: 91 },
  ],
};

export const chatbotResponses: Record<string, string> = {
  complaint: "You can submit a complaint by logging in as a citizen and clicking 'Submit Complaint'. Fill in the details like title, description, category, and location.",
  track: "Use the 'Track Complaint' feature on our homepage. Enter your Complaint ID to see real-time status updates.",
  status: "Complaints go through these stages: Registered → AI Categorized → Assigned to Worker → In Progress → Resolved.",
  login: "Click 'Login' in the top navigation. You can log in as a Citizen, Worker, or Admin to access different features.",
  features: "Our platform offers AI complaint categorization, real-time tracking, worker assignment, performance analytics, and location-based issue tracking.",
  contact: "You can reach us at support@publicservicescrm.gov.in or call 1800-XXX-XXXX (toll free).",
  default: "I'm here to help! You can ask about submitting complaints, tracking status, our features, or how to use the platform. How can I assist you?",
};
