import React from 'react'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ShieldAlert, LayoutDashboard, MessageSquare, Trophy, FileText, LogOut } from 'lucide-react'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // NOTE: In a real production app, you would check `user.user_metadata.role === 'admin'` 
  // or a similar database flag before allowing access.

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-card/50 border-r border-border backdrop-blur-md flex flex-col hidden md:flex">
        <div className="p-6 border-b border-border flex items-center gap-2 text-primary font-black text-xl">
          <ShieldAlert className="h-6 w-6" /> Admin Hub
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted text-foreground transition-colors font-medium">
            <LayoutDashboard className="h-5 w-5 text-muted-foreground" /> Dashboard
          </Link>
          <Link href="/admin/matches" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted text-foreground transition-colors font-medium">
            <Trophy className="h-5 w-5 text-muted-foreground" /> Matches
          </Link>
          <Link href="/admin/feedback" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted text-foreground transition-colors font-medium">
            <MessageSquare className="h-5 w-5 text-muted-foreground" /> Feedback
          </Link>
          <Link href="/admin/news" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted text-foreground transition-colors font-medium">
            <FileText className="h-5 w-5 text-muted-foreground" /> News
          </Link>
        </nav>
        <div className="p-4 border-t border-border">
          <form action="/auth/signout" method="post">
            <button className="flex w-full items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 text-red-500 transition-colors font-medium">
              <LogOut className="h-5 w-5" /> Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
