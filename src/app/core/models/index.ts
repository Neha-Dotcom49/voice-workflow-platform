//#region variables
export type AgentStatus = 'Deployed' | 'Draft';

export interface Agent {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  tags: string[];
  industry: string;
  agentType: string;
  calls: number;
  status: AgentStatus;
  createdAt: number;
}

export interface StatCardData { label: string; icon: string; value: string; delta: number; trend: 'up' | 'down'; }
export interface LiveCall { initials: string; name: string; agent: string; duration: string; confidence: number; color: string; }
export interface ActivityItem { icon: string; tone: 'green' | 'orange' | 'blue' | 'red'; title: string; text: string; time: string; }
export interface Voice { id: string; name: string; gender: string; style: string; color: string; }
export interface Lead { initials: string; name: string; email: string; phone: string; location: string; date: string; status: string; color: string; }
export interface ScoreMetric { label: string; value: number; weight: number; impact: string; icon: string; color: string; }
export interface FlowNode { id: number; type: 'greeting' | 'question' | 'condition' | 'recommendation' | 'record' | 'other'; title: string; subtitle: string; icon: string; }
//#endregion
