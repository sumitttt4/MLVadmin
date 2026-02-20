"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BellRing, BookOpen, LayoutGrid, TrendingUp, UtensilsCrossed } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Sidebar as ShadcnSidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar"

const navItems = [
    { name: "Live Orders", href: "/admin/orders", icon: BellRing },
    { name: "Menu Controller", href: "/admin/menu", icon: BookOpen },
    { name: "Table Matrix", href: "/admin/tables", icon: LayoutGrid },
    { name: "Analytics", href: "/admin/analytics", icon: TrendingUp },
]

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname()
    const { state } = useSidebar()

    return (
        <ShadcnSidebar collapsible="icon" className={className}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" className="hover:bg-transparent cursor-default">
                            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-brand-maroon/10 text-brand-maroon">
                                <UtensilsCrossed className="size-5" />
                            </div>
                            <div className="flex flex-col gap-0.5 leading-none">
                                <span className="font-bold font-serif text-lg tracking-tight">MLV Admin</span>
                                <span className="text-xs text-sidebar-foreground/60">Restaurant Control</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup className="pt-6">
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href || (pathname === "/admin" && item.href === "/admin/orders")
                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={isActive}
                                            tooltip={item.name}
                                            className={cn(
                                                "transition-all duration-200 h-10",
                                                isActive
                                                    ? "bg-slate-100 text-slate-900 font-semibold hover:bg-slate-100 hover:text-slate-900"
                                                    : "text-slate-500 font-medium hover:bg-slate-50 hover:text-slate-900"
                                            )}
                                        >
                                            <Link href={item.href}>
                                                <item.icon className={cn("size-5", isActive ? "text-brand-maroon" : "opacity-70 text-slate-400")} />
                                                <span className="text-[14.5px]">{item.name}</span>
                                                {isActive && state === "expanded" && (
                                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-maroon shadow-sm" />
                                                )}
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip="System is Online" className="cursor-default hover:bg-transparent">
                            <div className="flex size-4 items-center justify-center">
                                <span className="relative flex size-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full size-2 bg-green-500"></span>
                                </span>
                            </div>
                            <div className="flex flex-col gap-0.5 leading-none">
                                <span className="text-sm font-bold text-green-600">System Online</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </ShadcnSidebar>
    )
}
