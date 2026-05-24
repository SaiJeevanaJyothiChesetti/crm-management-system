import { useEffect, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { CircleDollarSign, Clock3, ListChecks, Target, Trophy } from 'lucide-react'
import LoadingState from '../components/LoadingState'
import StatCard from '../components/StatCard'
import api from '../services/api'
import type { DashboardData } from '../types'

const emptyDashboard: DashboardData = {
  stats: {
    totalLeads: 0,
    convertedLeads: 0,
    pendingFollowUps: 0,
    monthlyRevenue: 0,
    openTasks: 0,
  },
  leadStatus: [],
  teamPerformance: [],
  recentActivities: [],
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData>(emptyDashboard)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<DashboardData>('/dashboard')
      .then((response) => setData(response.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingState />

  const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  })

  return (
    <div className="page-stack">
      <section className="stats-grid">
        <StatCard label="Total Leads" value={data.stats.totalLeads} accent="#2563eb" icon={Target} />
        <StatCard label="Converted Leads" value={data.stats.convertedLeads} accent="#16a34a" icon={Trophy} />
        <StatCard label="Pending Follow-ups" value={data.stats.pendingFollowUps} accent="#f59e0b" icon={Clock3} />
        <StatCard label="Monthly Revenue" value={currency.format(data.stats.monthlyRevenue)} accent="#dc2626" icon={CircleDollarSign} />
        <StatCard label="Open Tasks" value={data.stats.openTasks} accent="#0f766e" icon={ListChecks} />
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Lead Status</h2>
            <span>Current funnel</span>
          </div>
          <div className="chart-frame">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.leadStatus}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="status" tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h2>Team Performance</h2>
            <span>Won deals and revenue</span>
          </div>
          <div className="team-list">
            {data.teamPerformance.length === 0 && <p className="muted">No team data yet.</p>}
            {data.teamPerformance.map((member) => (
              <div className="team-row" key={member.name}>
                <div>
                  <strong>{member.name}</strong>
                  <small>{member.leads} leads managed</small>
                </div>
                <span>{member.won} won</span>
                <b>{currency.format(member.revenue)}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h2>Recent Activities</h2>
          <span>Lead, follow-up, and task history</span>
        </div>
        <div className="activity-list">
          {data.recentActivities.length === 0 && <p className="muted">Activities will appear here.</p>}
          {data.recentActivities.map((activity) => (
            <div className="activity-item" key={activity._id}>
              <span>{activity.type}</span>
              <p>{activity.message}</p>
              <small>{new Date(activity.createdAt).toLocaleString()}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
