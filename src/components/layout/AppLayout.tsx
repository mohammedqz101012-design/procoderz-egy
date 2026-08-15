import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { MobileSidebar } from './MobileSidebar'
import { Sidebar } from './Sidebar'
import { TopNavbar } from './TopNavbar'
import { TechStackFooter } from './TechStackFooter'

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen light-surface dark:bg-slate-950">
      <Sidebar />
      <MobileSidebar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex min-h-screen flex-1 flex-col">
        <TopNavbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <Outlet />
        </main>
        <TechStackFooter />
      </div>
    </div>
  )
}
