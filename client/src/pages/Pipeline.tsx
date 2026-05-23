import { useEffect, useState } from 'react'
import {
  DndContext,
  type DragEndEvent,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import LoadingState from '../components/LoadingState'
import { useToast } from '../context/ToastContext'
import api from '../services/api'
import type { Lead, PipelineStage } from '../types'

const columns: PipelineStage[] = ['New', 'Contacted', 'Proposal', 'Negotiation', 'Closed']

export default function Pipeline() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const { notify } = useToast()

  useEffect(() => {
    api
      .get<Lead[]>('/leads')
      .then((response) => setLeads(response.data))
      .finally(() => setLoading(false))
  }, [])

  const moveLead = async (event: DragEndEvent) => {
    const draggedId = String(event.active.id)
    const stage = event.over?.id as PipelineStage | undefined
    if (!stage) return

    const lead = leads.find((item) => item._id === draggedId)
    if (!lead || lead.pipelineStage === stage) return

    setLeads((current) =>
      current.map((item) => (item._id === draggedId ? { ...item, pipelineStage: stage } : item)),
    )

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
        <DndContext onDragEnd={moveLead}>
          <div className="kanban-board">
            {columns.map((column) => (
              <PipelineColumn
                column={column}
                key={column}
                leads={leads.filter((lead) => lead.pipelineStage === column)}
              />
            ))}
          </div>
        </DndContext>
      </section>
    </div>
  )
}

function PipelineColumn({ column, leads }: { column: PipelineStage; leads: Lead[] }) {
  const { isOver, setNodeRef } = useDroppable({ id: column })

  return (
    <div className={`kanban-column ${isOver ? 'kanban-over' : ''}`} ref={setNodeRef}>
      <div className="column-title">
        <h3>{column}</h3>
        <span>{leads.length}</span>
      </div>
      {leads.map((lead) => (
        <PipelineCard key={lead._id} lead={lead} />
      ))}
    </div>
  )
}

function PipelineCard({ lead }: { lead: Lead }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: lead._id,
  })
  const style = {
    transform: CSS.Translate.toString(transform),
  }

  return (
    <article className="kanban-card" ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <strong>{lead.company}</strong>
      <p>{lead.clientName}</p>
      <small>{lead.assignedEmployee}</small>
      <span className={`badge badge-${lead.leadStatus.toLowerCase()}`}>{lead.leadStatus}</span>
    </article>
  )
}
