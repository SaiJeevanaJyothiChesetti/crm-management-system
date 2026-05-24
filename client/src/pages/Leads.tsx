import { type FormEvent, useEffect, useState } from 'react'
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import LoadingState from '../components/LoadingState'
import { useToast } from '../context/ToastContext'
import api from '../services/api'
import type { Lead, LeadStatus, PipelineStage } from '../types'

const initialForm = {
  clientName: '',
  company: '',
  phone: '',
  email: '',
  leadStatus: 'New' as LeadStatus,
  pipelineStage: 'New' as PipelineStage,
  assignedEmployee: '',
  nextFollowUpDate: '',
  estimatedRevenue: 0,
}

const statuses: LeadStatus[] = ['New', 'Interested', 'Negotiation', 'Won', 'Lost']

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All')
  const { notify } = useToast()

  const filteredLeads = leads.filter((lead) => {
    const searchText = `${lead.clientName} ${lead.company} ${lead.email} ${lead.phone} ${lead.assignedEmployee}`.toLowerCase()
    const matchesSearch = searchText.includes(query.toLowerCase())
    const matchesStatus = statusFilter === 'All' || lead.leadStatus === statusFilter
    return matchesSearch && matchesStatus
  })

  const loadLeads = () => {
    setLoading(true)
    api
      .get<Lead[]>('/leads')
      .then((response) => setLeads(response.data))
      .finally(() => setLoading(false))
  }

  useEffect(loadLeads, [])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSaving(true)
    try {
      if (editingId) {
        await api.put(`/leads/${editingId}`, form)
        notify('Lead updated')
      } else {
        await api.post('/leads', form)
        notify('Lead created')
      }
      setForm(initialForm)
      setEditingId(null)
      loadLeads()
    } catch {
      notify('Could not save lead', 'error')
    } finally {
      setSaving(false)
    }
  }

  const editLead = (lead: Lead) => {
    setEditingId(lead._id)
    setForm({
      clientName: lead.clientName,
      company: lead.company,
      phone: lead.phone,
      email: lead.email,
      leadStatus: lead.leadStatus,
      pipelineStage: lead.pipelineStage,
      assignedEmployee: lead.assignedEmployee,
      nextFollowUpDate: lead.nextFollowUpDate.slice(0, 10),
      estimatedRevenue: lead.estimatedRevenue,
    })
  }

  const deleteLead = async (id: string) => {
    try {
      await api.delete(`/leads/${id}`)
      notify('Lead deleted')
      loadLeads()
    } catch {
      notify('Could not delete lead', 'error')
    }
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="panel-heading">
          <h2>{editingId ? 'Update Lead' : 'Create Lead'}</h2>
          <span>Manufacturing sales opportunity</span>
        </div>
        <form className="lead-form" onSubmit={handleSubmit}>
          <input placeholder="Client name" value={form.clientName} onChange={(event) => setForm({ ...form, clientName: event.target.value })} required />
          <input placeholder="Company" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} required />
          <input placeholder="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required />
          <input placeholder="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          <select value={form.leadStatus} onChange={(event) => setForm({ ...form, leadStatus: event.target.value as LeadStatus })}>
            {statuses.map((status) => <option key={status}>{status}</option>)}
          </select>
          <input placeholder="Assigned employee" value={form.assignedEmployee} onChange={(event) => setForm({ ...form, assignedEmployee: event.target.value })} required />
          <input type="date" value={form.nextFollowUpDate} onChange={(event) => setForm({ ...form, nextFollowUpDate: event.target.value })} required />
          <input type="number" min="0" placeholder="Estimated revenue" value={form.estimatedRevenue} onChange={(event) => setForm({ ...form, estimatedRevenue: Number(event.target.value) })} />
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update lead' : <><Plus size={18} /> Add lead</>}
          </button>
          {editingId && (
            <button className="secondary-button" type="button" onClick={() => { setEditingId(null); setForm(initialForm) }}>
              <X size={18} /> Cancel
            </button>
          )}
        </form>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading">
          <h2>Lead Management</h2>
          <span>{filteredLeads.length} of {leads.length} records</span>
        </div>
        <div className="toolbar">
          <label className="search-field">
            <Search size={18} />
            <input placeholder="Search client, company, email, phone, or employee" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'All' | LeadStatus)}>
            <option>All</option>
            {statuses.map((status) => <option key={status}>{status}</option>)}
          </select>
        </div>
        {loading ? <LoadingState label="Loading leads" /> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Company</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Assigned</th>
                  <th>Follow-up</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.clientName}<small>{lead.email}</small></td>
                    <td>{lead.company}</td>
                    <td>{lead.phone}</td>
                    <td><span className={`badge badge-${lead.leadStatus.toLowerCase()}`}>{lead.leadStatus}</span></td>
                    <td>{lead.assignedEmployee}</td>
                    <td>{new Date(lead.nextFollowUpDate).toLocaleDateString()}</td>
                    <td className="actions">
                      <button type="button" onClick={() => editLead(lead)}><Pencil size={16} /> Edit</button>
                      <button type="button" onClick={() => deleteLead(lead._id)}><Trash2 size={16} /> Delete</button>
                    </td>
                  </tr>
                ))}
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={7}>
                      <p className="empty-text">No leads match the current search or filter.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
