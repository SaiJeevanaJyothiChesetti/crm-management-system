export type LeadStatus = 'New' | 'Interested' | 'Negotiation' | 'Won' | 'Lost'
export type PipelineStage = 'New' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Closed'
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed'

export type User = {
  _id: string
  name: string
  email: string
  role: string
  token: string
}

export type Lead = {
  _id: string
  clientName: string
  company: string
  phone: string
  email: string
  leadStatus: LeadStatus
  pipelineStage: PipelineStage
  assignedEmployee: string
  nextFollowUpDate: string
  estimatedRevenue: number
  createdAt?: string
}

export type Task = {
  _id: string
  title: string
  description: string
  status: TaskStatus
  priority: 'Low' | 'Medium' | 'High'
  dueDate?: string
  assignedTo: string
}

export type Activity = {
  _id: string
  message: string
  type: string
  createdAt: string
  user?: { name: string }
}

export type DashboardData = {
  stats: {
    totalLeads: number
    convertedLeads: number
    pendingFollowUps: number
    monthlyRevenue: number
    openTasks: number
  }
  leadStatus: { status: LeadStatus; count: number }[]
  teamPerformance: { name: string; leads: number; won: number; revenue: number }[]
  recentActivities: Activity[]
}
