"use client"

import { Sidebar } from "@/components/admin/Sidebar"
import { AdminHeader } from "@/components/admin/AdminHeader"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <SidebarProvider>
            <Sidebar />

            {/* Main Content Area */}
            <SidebarInset className="flex max-w-full flex-col bg-slate-50 min-h-screen relative overflow-hidden">
                <AdminHeader />
                <main className="flex-1 p-6 md:p-10 animate-in fade-in duration-500">
                    <div className="max-w-7xl mx-auto space-y-8">
                        {children}
                    </div>
                </main>

                <footer className="py-6 px-10 border-t border-slate-200 bg-white">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
                        <p>© 2026 Admin Portal • Hotel MLV Grand</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-slate-600 transition-colors">Support</a>
                        </div>
                    </div>
                </footer>
            </SidebarInset>
        </SidebarProvider>
    )
}
