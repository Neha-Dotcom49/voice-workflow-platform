//#region imports
import { ActivityItem, Agent, LiveCall, ScoreMetric, StatCardData, Voice, Lead } from '../models';
//#endregion

//#region variables
// #region Agents
const mk = (id: number, name: string, description: string, icon: string, color: string, tags: string[],
            industry: string, agentType: string, calls: number, status: 'Deployed' | 'Draft'): Agent =>
  ({ id, name, description, icon, color, tags, industry, agentType, calls, status, createdAt: Date.now() - id * 86_400_000 });

export const AGENTS: Agent[] = [
  mk(1, 'Real Estate Sales Agent', 'Handles buyer qualification & property visit scheduling through AI voice conversations.', 'building', '#f0743a', ['REAL ESTATE', 'SALE AGENT'], 'Real Estate', 'Sales Agent', 1234, 'Deployed'),
  mk(2, 'Executive Recruiter', 'Screen candidates and automates recruiter interview scheduling.', 'users', '#4a63d9', ['RECRUITMENT', 'RECRUITMENT ASSISTANT'], 'Recruitment', 'Recruitment Assistant', 2430, 'Draft'),
  mk(3, 'MediCare Assistant', 'Handles patient appointment booking and insurance verification.', 'heart', '#1f9d8a', ['HEALTHCARE', 'HEALTHCARE SUPPORT'], 'Healthcare', 'Healthcare Support', 842, 'Deployed'),
  mk(4, 'Support Sync AI', 'Handles inbound customer queries and support ticket automation.', 'headset', '#4a63d9', ['REAL ESTATE', 'SUPPORT AGENT'], 'Real Estate', 'Support Agent', 2104, 'Draft'),
  mk(5, 'FinAssit Voice', 'Automates loan qualification and financial consultation calls.', 'bank', '#6d3df5', ['FINANCE', 'FINANCE CONSULTANT'], 'Finance', 'Finance Consultant', 3842, 'Deployed'),
  mk(6, 'EduConnect AI', 'Manage student admission inquiries and counseling workflows.', 'grad', '#1aa7d8', ['EDUCATION', 'ADMISSIONS COUNSELOR'], 'Education', 'Admissions Counselor', 624, 'Deployed'),
  mk(7, 'TravelMate AI', 'Handles holiday package recommendations and booking assistance.', 'plane', '#e8602c', ['TRAVEL', 'TRAVEL BOOKING AGENT'], 'Travel', 'Travel Booking Agent', 1920, 'Draft'),
  mk(8, 'AutoSales AI', 'Handles buyer qualification & property visit scheduling through AI voice conversations.', 'car', '#c9923a', ['AUTOMOBILE', 'AUTOMOBILE SALE AGENT'], 'Automobile', 'Automobile Sale Agent', 714, 'Deployed'),
];

export const INDUSTRIES = ['Real Estate', 'Recruitment', 'Healthcare', 'Finance', 'Education', 'Travel', 'Automobile', 'Legal', 'SaaS'];
export const AGENT_TYPES = ['Sales Agent', 'Recruitment Assistant', 'Healthcare Support', 'Support Agent', 'Finance Consultant', 'Admissions Counselor', 'Travel Booking Agent', 'Automobile Sale Agent'];
export const ROLES = ['Sales Specialist', 'Support Specialist', 'Recruiter', 'Appointment Scheduler', 'Lead Qualifier', 'Collections Agent'];
export const LANGUAGES = ['English', 'Hindi', 'Marathi', 'Gujarati', 'Tamil', 'Telugu', 'Bengali', 'Spanish', 'French', 'German'];
export const STATUSES = ['Deployed', 'Draft'];
export const SORTS = ['Recent', 'Name (A-Z)', 'Most calls'];
// #endregion

// #region Dashboard
export const STATS_BY_PERIOD: Record<string, StatCardData[]> = {
  Daily: [
    { label: 'Calls Today', icon: 'phone', value: '200', delta: 12, trend: 'up' },
    { label: 'AI Confidence', icon: 'zap', value: '92%', delta: 12, trend: 'up' },
    { label: 'Live Calls', icon: 'waveform', value: '126', delta: 12, trend: 'up' },
    { label: 'Conversion Rate', icon: 'file', value: '38%', delta: 12, trend: 'down' },
  ],
  Weekly: [
    { label: 'Calls This Week', icon: 'phone', value: '1,340', delta: 8, trend: 'up' },
    { label: 'AI Confidence', icon: 'zap', value: '90%', delta: 3, trend: 'up' },
    { label: 'Live Calls', icon: 'waveform', value: '118', delta: 5, trend: 'down' },
    { label: 'Conversion Rate', icon: 'file', value: '35%', delta: 2, trend: 'up' },
  ],
  Monthly: [
    { label: 'Calls This Month', icon: 'phone', value: '5,920', delta: 15, trend: 'up' },
    { label: 'AI Confidence', icon: 'zap', value: '91%', delta: 6, trend: 'up' },
    { label: 'Live Calls', icon: 'waveform', value: '122', delta: 4, trend: 'up' },
    { label: 'Conversion Rate', icon: 'file', value: '36%', delta: 1, trend: 'down' },
  ],
};

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
export const CALLS_SERIES = [210, 250, 270, 340, 300, 250, 190];
export const CONVERSION_SERIES = [210, 185, 205, 250, 232, 210, 160];
export const CAMPAIGN_LABELS = ['Finance', 'Real estate', 'Legal', 'SaaS', 'Healthcare'];
export const CAMPAIGN_VALUES = [53, 94, 86, 77, 33];

export const LIVE_CALLS: LiveCall[] = [
  { initials: 'SJ', name: 'Sarah Johnson', agent: 'Agent: Nova-03', duration: '4m 12s', confidence: 96, color: '#6a5acd' },
  { initials: 'AK', name: 'Michael Park', agent: 'Agent: Aria-01', duration: '2m 48s', confidence: 70, color: '#2bb673' },
  { initials: 'LK', name: 'Lisa Kim', agent: 'Agent: Nova-02', duration: '1m 05s', confidence: 88, color: '#d9534f' },
];

export const ACTIVITY: ActivityItem[] = [
  { icon: 'calendar', tone: 'green', title: 'Appointment Booked', text: 'Sarah AI successfully booked a demo with healthcare lead.', time: '2m' },
  { icon: 'flame', tone: 'orange', title: 'Hot Lead Detected', text: 'Sarah AI successfully booked a demo with healthcare lead.', time: '10m' },
  { icon: 'user', tone: 'blue', title: 'Human Escalation', text: 'Customer transferred to sales team for pricing negotiation.', time: '12m' },
  { icon: 'alert', tone: 'red', title: 'AI Risk Alert', text: 'AI Risk Alert Low AI confidence detected in legal discussion.', time: '16m' },
  { icon: 'calendar', tone: 'green', title: 'Appointment Booked', text: 'Sarah AI successfully booked a demo with healthcare lead.', time: '18m' },
];
// #endregion

// #region Agent details
export const SCORE_METRICS: ScoreMetric[] = [
  { label: 'Conversation Quality', value: 91, weight: 25, impact: '+23.5', icon: 'message', color: '#6d3df5' },
  { label: 'Knowledge Accuracy', value: 96, weight: 25, impact: '+23.5', icon: 'file', color: '#4a63d9' },
  { label: 'Workflow Success', value: 98, weight: 25, impact: '+23.5', icon: 'split', color: '#16a34a' },
  { label: 'Intent Detection', value: 91, weight: 25, impact: '+23.5', icon: 'target', color: '#ea7a1a' },
  { label: 'Lead Qualification', value: 86, weight: 25, impact: '+23.5', icon: 'user', color: '#c0398d' },
  { label: 'Escalation Handling', value: 90, weight: 25, impact: '+23.5', icon: 'phone', color: '#dc2626' },
  { label: 'Conversion Performance', value: 86, weight: 25, impact: '+23.5', icon: 'zap', color: '#1aa7d8' },
  { label: 'Compliance Safety', value: 95, weight: 25, impact: '+23.5', icon: 'shield', color: '#16a34a' },
];
export const STRENGTHS = ['Excellent KB Usage', 'High workflow Completion', 'Strong Customer Engagement'];
export const IMPROVEMENTS = ['Pricing Objection', 'Demo Booking Conversion', 'Follow-Up Optimization'];
export const LIVE_ACTIVITY = [
  { icon: 'calendar', title: 'Site Visit Booked', text: 'Scheduled for Saturday · 11:30 AM' },
  { icon: 'flame', title: 'Hot Lead Escalated', text: 'Scheduled for Saturday · 11:30 AM' },
  { icon: 'phone', title: 'Callback Requested', text: 'Customer asked for evening callback' },
  { icon: 'message', title: 'Property Recommendation Shared', text: 'Shared 3 premium apartment options' },
  { icon: 'calendar', title: 'Site Visit Booked', text: 'Scheduled for Saturday · 11:30 AM' },
];
export const FUNNEL = [
  { label: 'Calls Made', value: 12482, pct: 100 },
  { label: 'Connected', value: 9120, pct: 73 },
  { label: 'Qualified', value: 1282, pct: 38 },
  { label: 'Appointments', value: 218, pct: 18 },
];
// #endregion

// #region Create agent
export const VOICES: Voice[] = [
  { id: 'v1', name: 'Neha 002', gender: 'Female', style: 'Professional & Warm', color: '#f3d9a8' },
  { id: 'v2', name: 'SHREYA', gender: 'Female', style: 'Authoritative & Confident', color: '#f6c9a8' },
  { id: 'v3', name: 'ANKIT', gender: 'Male', style: 'Luxury & Sophisticated', color: '#c5d6ee' },
  { id: 'v4', name: 'NISHA', gender: 'Female', style: 'Casual & Approachable', color: '#f2b8b0' },
];
export const TONES = ['Friendly', 'Professional', 'Premium', 'Sales-focused', 'Formal', 'Casual'];
export const PERSONALITIES = ['Conversational', 'Polite', 'Confident', 'Helpful', 'Empathetic', 'Smart'];
export const HANDLING_RULES = [
  'Use Knowledge Base for customer questions', 'Resume workflow automatically after interruptions',
  'Transfer angry customers to human agents', 'Keep responses short and natural',
  'Handle objections naturally', 'Ask one question at a time',
];
export const AI_SUGGESTIONS = ['Add Specific Examples For Handling Price Objections', 'Include Guidance For Multi-Property Comparisons', 'Define When To Escalate To Human Agents'];
export const DEFAULT_INSTRUCTIONS =
`You are a professional real estate sales assistant.

Responsibilities:
- Qualify property buyers
- Use KB for customer questions
- Handle objections naturally

Behavior Rules:
- Speak professionally
- Use English + Hindi
- Resume workflow after interruptions`;

export const COLLECTIONS = [
  { name: 'Real Estate', docs: 24, age: '2 days ago' }, { name: 'Recruitment/HR', docs: 24, age: '2 days ago' },
  { name: 'Insurance', docs: 24, age: '2 days ago' }, { name: 'Banking & finance', docs: 24, age: '2 days ago' },
  { name: 'Education', docs: 24, age: '2 days ago' },
];
export const KB_DOCUMENTS = [
  { name: 'Price Knowledge', docs: 24, age: '2 days ago' }, { name: 'FAQ Collection', docs: 24, age: '2 days ago' },
  { name: 'Compliance & Legal', docs: 24, age: '2 days ago' }, { name: 'Onboarding Doc', docs: 24, age: '2 days ago' },
  { name: 'Products Details', docs: 24, age: '2 days ago' },
];
export const KB_WEBSITES = [
  { name: 'acmehealthclinic.com', docs: 12, age: '1 day ago' }, { name: 'premiumproperties.in', docs: 8, age: '3 days ago' },
];
export const SAMPLE_URLS = [
  'https://www.acmehealthclinic.com/', 'https://www.acmehealthclinic.com/about-us', 'https://www.acmehealthclinic.com/services',
  'https://www.acmehealthclinic.com/book-appointment', 'https://www.acmehealthclinic.com/faq',
];
export const TRAINING_STATUS = ['Documents indexed', 'FAQs extracted', 'Building embeddings', 'Training agent', 'Validating KB'];

export const NODE_LIBRARY = [
  { group: 'Conversation', items: [
    { type: 'greeting', title: 'Greeting', icon: 'message' }, { type: 'question', title: 'Ask Question', icon: 'help' },
    { type: 'recommendation', title: 'AI Recommendation', icon: 'sparkles' }, { type: 'other', title: 'Confirmation', icon: 'checkCircle' },
    { type: 'other', title: 'End Call', icon: 'phoneOff' } ] },
  { group: 'Logic', items: [ { type: 'condition', title: 'IF / ELSE', icon: 'split' }, { type: 'other', title: 'Delay', icon: 'clock' } ] },
  { group: 'Actions', items: [
    { type: 'record', title: 'Create Records', icon: 'file' }, { type: 'other', title: 'Book Appointment', icon: 'calendar' },
    { type: 'other', title: 'Send WhatsApp', icon: 'message' } ] },
];
export const OPERATORS = ['>', '<', '=', '>=', '<=', 'contains'];
export const VARIABLES = ['Budget', 'Location', 'Property Type', 'Timeline'];
export const RECORD_TYPES = ['Lead', 'Contact', 'Deal', 'Ticket'];
export const CRM_OPTIONS = ['Salesforce', 'HubSpot', 'Zoho CRM'];

export const LEADS: Lead[] = [
  { initials: 'NP', name: 'Neha Patil', email: 'Nehalandkar@gmail.com', phone: '+91 8668262766', location: 'Wagholi, Pune', date: '25/05/2026', status: 'Hot', color: '#6a5acd' },
  { initials: 'AK', name: 'Ankit Kapile', email: 'ankitkapile@gmail.com', phone: '+91 8668262766', location: 'Kharadi, Pune', date: '25/05/2026', status: 'Hot', color: '#2bb673' },
  { initials: 'AC', name: 'Ankita Chauhan', email: 'ankitachuahna@gmail.com', phone: '+91 8668262766', location: 'Wagholi, Pune', date: '25/05/2026', status: 'Hot', color: '#d9534f' },
  { initials: 'KP', name: 'Kshitija Palakhe', email: 'kshitijapalake@gmail.com', phone: '+91 8668262766', location: 'Kharadi, Pune', date: '25/05/2026', status: 'Hot', color: '#d9a21f' },
  { initials: 'SP', name: 'Shubham Pharandhe', email: 'shubhamph@gmail.com', phone: '+91 8668262766', location: 'Wagholi, Pune', date: '25/05/2026', status: 'Hot', color: '#4a63d9' },
  { initials: 'NS', name: 'Nisha Sonune', email: 'nishasonune@gmail.com', phone: '+91 8668262766', location: 'Kharadi, Pune', date: '25/05/2026', status: 'Hot', color: '#e0719c' },
];

export const TRANSCRIPT = [
  { who: 'Agent', time: '00:01', text: "Hello Rahul, I'm calling from Premium Properties regarding luxury apartments in Baner. Is this a good time to talk?" },
  { who: 'Caller', time: '00:13', text: "Yes, sure. I've been looking for options in Baner." },
  { who: 'Agent', time: '00:17', text: 'Wonderful! We have some beautiful 3 BHK projects starting from 1.8 Crores. What would be your approximate budget range?' },
  { who: 'Caller', time: '00:29', text: 'My budget is around 2 Crores, maybe a little more if the property is good' },
  { who: 'Agent', time: '00:31', text: "That's perfect! We have an exclusive project with rooftop infinity pool and premium amenities priced at 1.95 Crores. Would you be interested in a site visit this weekend?" },
];
export const WORKFLOW_TRACE = [
  { label: 'Start outbound call', time: '0.0s' }, { label: 'Greeting node', time: '0:35' }, { label: 'Ask budget → budget = 2 Cr', time: '1:12' },
  { label: 'IF/ELSE → Luxury branch (TRUE)', time: '0.1s' }, { label: 'Luxury recommendation', time: '1:44' }, { label: 'Luxury recommendation', time: '0:47' },
];
export const REPORT_ACTIONS = [
  { icon: 'file', title: 'CRM lead created', text: 'Salesforce · ID #LD-29341', color: '#c0398d' },
  { icon: 'message', title: 'WhatsApp message sent', text: 'Brochure + property link', color: '#16a34a' },
  { icon: 'calendar', title: 'Site visit booked', text: 'Saturday 10 AM · Balewadi Heights', color: '#4a63d9' },
  { icon: 'mail', title: 'Follow-up email queued', text: 'Scheduled for 6 PM today', color: '#ea7a1a' },
];
export const QUALITY = [
  { label: 'Completed 12:05:42', value: 92 }, { label: 'Objection handling', value: 78 },
  { label: 'Script adherence', value: 88 }, { label: 'Natural language flow', value: 95 },
];
// #endregion
//#endregion
