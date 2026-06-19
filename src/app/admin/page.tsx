import React from 'react'
import { createClient } from '@/utils/supabase/server'
import SeedButton from './SeedButton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card' // We will mock these classes if missing

export default async function AdminDashboard() {
  const supabase = await createClient()

  const { data: users, error: usersError } = await supabase.auth.admin.listUsers() || { data: { users: [] } }
  // Note: auth.admin requires service_role key. In a standard setup, you'd fetch from a public.profiles table.

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Welcome to Mission Control</h1>
          <p className="text-muted-foreground mt-2">Manage predictions, monitor live feedback, and control the AI Hub.</p>
        </div>
        <SeedButton />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Stat Cards */}
        <div className="glass p-6 rounded-2xl border border-border">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Total Users</h3>
          <div className="text-4xl font-black text-foreground">1,248</div>
        </div>
        <div className="glass p-6 rounded-2xl border border-border">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Active Matches</h3>
          <div className="text-4xl font-black text-primary">12</div>
        </div>
        <div className="glass p-6 rounded-2xl border border-border">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">AI Accuracy</h3>
          <div className="text-4xl font-black text-emerald-500">76.4%</div>
        </div>
        <div className="glass p-6 rounded-2xl border border-border">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Unread Feedback</h3>
          <div className="text-4xl font-black text-accent">5</div>
        </div>
      </div>

      {/* System Status */}
      <div className="glass p-8 rounded-3xl border border-border mt-8">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div> System Status
        </h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-border/50">
            <span className="text-muted-foreground">Supabase Database connection</span>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold">ONLINE</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-border/50">
            <span className="text-muted-foreground">Realtime Subscriptions</span>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold">ONLINE</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-border/50">
            <span className="text-muted-foreground">Neural Net Prediction Engine</span>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold">ONLINE</span>
          </div>
        </div>
      </div>
    </div>
  )
}
