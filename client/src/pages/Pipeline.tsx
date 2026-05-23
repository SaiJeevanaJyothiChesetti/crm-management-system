import { useEffect, useState } from 'react'
import LoadingState from '../components/LoadingState'
import { useToast } from '../context/ToastContext'
import api from '../services/api'
import type { Lead, PipelineStage } from '../types'

const columns: PipelineStage[] = ['New', 'Contacted', 'Proposal', 'Negotiation', 'Closed']

export default function Pipeline() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const { notify } = useToast()

  useEffect(() => {
    api
      .get<Lead[]>('/leads')
      .then((response) => setLeads(response.data))
      .finally(() => setLoading(false))
  }, [])

  const moveLead = async (stage: PipelineStage) => {
    if (!draggedId) return
    const lead = leads.find((item) => item._id === draggedId)
    if (!lead || lead.pipelineStage === stage) return

    setLeads((current) =>
      current.map((item) => (item._id === draggedId ? { ...item, pipelineStage: stage } : item)),
    )
    setDraggedId(null)

    try {
      await api.put(`/leads/${draggedId}`, { pipelineStage: stage })
      notify('Pipeline updated')
    } catch {
      notify('Could not update pipeline', 'error')
    }
  }

  if (loading) return <LoadingState label="Loading pipeline" />

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="panel-heading">
          <h2>Kanban Pipeline</h2>
          <span>Drag cards between stages</span>
        </div>
        <div className="kanban-board">
          {columns.map((column) => {
            const columnLeads = leads.filter((lead) => lead.pipelineStage === column)
            return (
              <div
                className="kanban-column"
                key={column}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => moveLead(column)}
              >
                <div className="column-title">
                  <h3>{column}</h3>
                  <span>{columnLeads.length}</span>
                </div>
                {columnLeads.map((lead) => (
                  <article
                    className="kanban-card"
                    draggable
                    key={lead._id}
                    onDragStart={() => setDraggedId(lead._id)}
                    onDragEnd={() => setDraggedId(null)}
                  >
                    <strong>{lead.company}</strong>
                    <p>{lead.clientName}</p>
                    <small>{lead.assignedEmployee}</small>
                    <span className={`badge badge-${lead.leadStatus.toLowerCase()}`}>{lead.leadStatus}</span>
                  </article>
                ))}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
