import { useEffect, useState } from 'react'
import './App.css'

type Summary = {
  users: number
  active: number
  revenue: number
  conversionRate: number
}

type Item = {
  id: number
  name: string
  status: string
}

function App() {
  const [summary, setSummary] = useState<Summary | null>(null)
  const [items, setItems] = useState<Item[]>([])
  const [health, setHealth] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    async function fetchAll() {
      try {
        const [healthRes, summaryRes, itemsRes] = await Promise.all([
          fetch('/health'),
          fetch('/api/summary'),
          fetch('/api/items'),
        ])
        if (!healthRes.ok || !summaryRes.ok || !itemsRes.ok) {
          throw new Error('Failed to fetch one or more endpoints')
        }
        const healthJson = await healthRes.json()
        const summaryJson = await summaryRes.json()
        const itemsJson = await itemsRes.json()
        setHealth(healthJson.status)
        setSummary(summaryJson)
        setItems(itemsJson)
      } catch (err: any) {
        setError(err?.message ?? 'Unknown error')
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  return (
    <div className="container">
      <header>
        <h1>MeDirect Dashboard</h1>
        <div className={`health ${health === 'ok' ? 'ok' : 'bad'}`}>Health: {health || '...'}</div>
      </header>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {summary && (
        <section className="cards">
          <div className="card"><h3>Users</h3><p>{summary.users.toLocaleString()}</p></div>
          <div className="card"><h3>Active</h3><p>{summary.active.toLocaleString()}</p></div>
          <div className="card"><h3>Revenue</h3><p>${summary.revenue.toLocaleString()}</p></div>
          <div className="card"><h3>Conversion</h3><p>{summary.conversionRate}%</p></div>
        </section>
      )}
      <section>
        <h2>Items</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td><span className={`badge ${item.status}`}>{item.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default App
