'use client'

import { useState } from 'react'
import { Database } from 'lucide-react'

export default function SeedButton() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSeed = async () => {
    if (!confirm("This will insert mock data into your database. Proceed?")) return;
    
    setLoading(true)
    setMessage('')
    
    try {
      const res = await fetch('/api/seed', { method: 'POST' })
      const data = await res.json()
      
      if (res.ok) {
        setMessage('Success!')
      } else {
        setMessage(data.error || 'Failed to seed.')
      }
    } catch (err) {
      setMessage('Network error.')
    } finally {
      setLoading(false)
      setTimeout(() => setMessage(''), 3000)
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button 
        onClick={handleSeed}
        disabled={loading}
        className="flex items-center gap-2 bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30 px-4 py-2 rounded-xl font-bold transition-colors disabled:opacity-50"
      >
        <Database className="h-4 w-4" />
        {loading ? 'Seeding...' : 'Seed Mock Data'}
      </button>
      {message && <span className="text-xs font-bold text-emerald-500">{message}</span>}
    </div>
  )
}
