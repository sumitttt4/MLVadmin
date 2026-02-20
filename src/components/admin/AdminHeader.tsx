"use client"

import { useEffect, useState } from "react"
import { Bell, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { usePathname } from "next/navigation"
import { toast } from "sonner"

export function AdminHeader() {
    const [time, setTime] = useState("")
    const pathname = usePathname()

    useEffect(() => {
        const updateTime = () => {
            const now = new Date()
            setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
        }
        updateTime()
        const timer = setInterval(updateTime, 1000)
        return () => clearInterval(timer)
    }, [])

    const getPageTitle = () => {
        if (pathname.includes("/orders")) return "Live Orders"
        if (pathname.includes("/menu")) return "Menu Controller"
        if (pathname.includes("/tables")) return "Table Matrix"
        if (pathname.includes("/analytics")) return "Analytics"
        return "Dashboard"
    }

    return (
        <header className="bg-white border-b border-slate-200 h-16 px-6 flex items-center justify-between sticky top-0 z-30 w-full transition-all">
            <div className="flex items-center gap-4 flex-1">
                <SidebarTrigger className="-ml-2 text-slate-600 hover:text-slate-900" />
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">{getPageTitle()}</h1>
            </div>

            <div className="flex items-center gap-1.5 md:gap-3 pl-4">
                <div className="hidden md:flex items-center px-3 py-1 bg-slate-50 rounded-lg border border-slate-200/60 shadow-sm shrink-0">
                    <span className="text-xs font-black text-slate-600 font-mono tracking-tight">{time}</span>
                </div>

                <Button variant="ghost" size="icon" className="relative group hover:bg-slate-100 rounded-full" onClick={() => toast("No new notifications")}>
                    <Bell className="h-5 w-5 text-slate-600 group-hover:text-brand-maroon transition-colors" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white ring-2 ring-red-500/20"></span>
                </Button>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center space-x-2 p-1 hover:bg-slate-100 rounded-full pr-3">
                            <Avatar className="h-8 w-8 border border-slate-200">
                                <AvatarFallback className="bg-brand-maroon text-white text-xs font-bold font-serif">AD</AvatarFallback>
                            </Avatar>
                            <span className="hidden sm:inline text-sm font-semibold text-slate-700">Admin User</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 mt-2 shadow-xl border-slate-200">
                        <DropdownMenuLabel className="font-bold text-slate-900">Admin Dashboard</DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-slate-100" />
                        <DropdownMenuItem className="cursor-pointer hover:bg-slate-50" onClick={() => toast("Redirecting to Settings...")}>Profile Settings</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer hover:bg-slate-50" onClick={() => toast("Opening Logs Viewer...")}>Security & Logs</DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-slate-100" />
                        <DropdownMenuItem className="text-red-600 cursor-pointer font-semibold hover:bg-red-50 focus:bg-red-50 focus:text-red-600" onClick={() => toast.error("Logout feature active!")}>Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
