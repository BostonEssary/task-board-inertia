import { useEffect } from 'react'
import { Link, router } from '@inertiajs/react'
import { useBoardStore } from '../stores/boardStore'

const COLUMN_NAMES = { todo: 'To Do', in_progress: 'In Progress', done: 'Done' }
const COLUMN_KEYS = ['todo', 'in_progress', 'done']

export default function Board({ columns: serverColumns }) {
  const { columns, setColumns, moveCard } = useBoardStore()

  useEffect(() => {
    setColumns(serverColumns)
  }, [serverColumns])

  const handleMove = (card, targetColumn) => {
    moveCard(card.id, card.column, targetColumn)
    router.patch(`/board/cards/${card.id}`, { column: targetColumn }, {
      preserveState: true,
      preserveScroll: true,
    })
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
        Task Board <span style={{ fontSize: '14px', color: '#6b7280' }}>(Inertia + React)</span>
      </h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        {COLUMN_KEYS.map(key => (
          <div key={key} style={{
            flex: 1, backgroundColor: '#f3f4f6', padding: '16px',
            borderRadius: '8px', minHeight: '400px'
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>
              {COLUMN_NAMES[key]} ({(columns[key] || []).length})
            </h2>
            {(columns[key] || []).map(card => (
              <div key={card.id} style={{
                backgroundColor: 'white', padding: '12px', borderRadius: '6px',
                marginBottom: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}>
                <Link href={`/board/cards/${card.id}`} style={{
                  fontWeight: '500', color: '#1a1a1a', textDecoration: 'none'
                }}>
                  {card.title}
                </Link>
                <div style={{ marginTop: '8px', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {COLUMN_KEYS.filter(c => c !== key).map(target => (
                    <button
                      key={target}
                      onClick={() => handleMove(card, target)}
                      style={{
                        fontSize: '12px', padding: '2px 8px', backgroundColor: '#e5e7eb',
                        border: 'none', borderRadius: '4px', cursor: 'pointer'
                      }}
                    >
                      Move to {COLUMN_NAMES[target]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
