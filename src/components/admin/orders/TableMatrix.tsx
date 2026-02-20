"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Clock } from "lucide-react"
import { OrderDrawer, type DrawerData, type OrderItem } from "@/components/admin/OrderDrawer"

type TableStatus = "available" | "occupied" | "bill-printed"

interface TableData {
    id: number
    status: TableStatus
    timeSeated?: string
    server?: string
    customer?: string
    guestCount?: number
    capacity: number
    orderItems: OrderItem[]
}

const initialTables: TableData[] = Array.from({ length: 16 }, (_, i) => {
    const isOccupied = i % 5 === 0;
    const isBillPrinted = i % 7 === 0;
    const isActive = isOccupied || isBillPrinted;
    const capacity = i % 3 === 0 ? 6 : 4;

    return {
        id: i + 1,
        status: isOccupied ? "occupied" : isBillPrinted ? "bill-printed" : "available" as TableStatus,
        timeSeated: isOccupied ? "25m" : isBillPrinted ? "45m" : undefined,
        server: isActive ? "Rahul" : undefined,
        customer: isActive && i % 2 === 0 ? "Sumit K." : undefined,
        guestCount: isActive ? Math.floor(capacity * 0.8) : undefined, // slightly less than or equal to capacity
        capacity: capacity,
        orderItems: isActive ? [
            { id: "m2", name: "Butter Chicken", qty: 1, price: 450 },
            { id: "m4", name: "Garlic Naan", qty: 2, price: 40 },
            { id: "m5", name: "Jeera Rice", qty: 1, price: 180 }
        ] : []
    }
})

function LegendItem({ color, label }: { color: string; label: string }) {
    return (
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span className={cn("w-3 h-3 rounded-full border", color)} />
            {label}
        </div>
    )
}

export function TableMatrix() {
    const [tables] = useState<TableData[]>(initialTables)
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [drawerData, setDrawerData] = useState<DrawerData | null>(null)

    const counts = {
        available: tables.filter(t => t.status === "available").length,
        occupied: tables.filter(t => t.status === "occupied").length,
        billPrinted: tables.filter(t => t.status === "bill-printed").length,
    }

    const statusToDrawer = (table: TableData): DrawerData => ({
        kind: "table",
        title: `Table ${table.id}`,
        status: table.status === "occupied" ? "Occupied" : table.status === "bill-printed" ? "Bill Printed" : "Available",
        statusColor: table.status === "occupied"
            ? "bg-red-50 text-red-700 border border-red-200"
            : table.status === "bill-printed"
                ? "bg-amber-50 text-amber-700 border border-amber-200"
                : "bg-slate-50 text-slate-600 border border-slate-200",
        assignee: table.server,
        customer: table.customer,
        guestCount: table.guestCount,
        timeInfo: table.timeSeated,
        items: table.orderItems,
    })

    const handleTableClick = (table: TableData) => {
        setDrawerData(statusToDrawer(table))
        setDrawerOpen(true)
    }

    return (
        <div className="space-y-6">
            {/* Summary bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 px-6 py-4 shadow-sm">
                <div className="flex items-center gap-6">
                    <LegendItem color="bg-white border-slate-300" label={`Available (${counts.available})`} />
                    <LegendItem color="bg-red-50 border-red-300" label={`Occupied (${counts.occupied})`} />
                    <LegendItem color="bg-amber-50 border-amber-300" label={`Bill Printed (${counts.billPrinted})`} />
                </div>
                <p className="text-xs font-bold text-slate-400 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    {tables.length} TABLES LIVE
                </p>
            </div>

            {/* Table Grid - Tighter, more structured layout */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-4 py-2">
                {tables.map((table) => (
                    <button
                        key={table.id}
                        onClick={() => handleTableClick(table)}
                        className={cn(
                            "group flex flex-col justify-between p-4 rounded-3xl border-2 transition-all duration-200 h-32 text-left relative overflow-hidden",
                            "hover:shadow-lg hover:-translate-y-1",
                            table.status === "occupied" && "bg-red-50/50 border-red-200 hover:border-red-300 shadow-sm",
                            table.status === "bill-printed" && "bg-amber-50/50 border-amber-200 hover:border-amber-300 shadow-sm",
                            table.status === "available" && "bg-white border-slate-100 hover:border-slate-300 shadow-sm",
                        )}
                    >
                        {/* Decorative Background Shape */}
                        <div className={cn(
                            "absolute -right-4 -top-4 w-16 h-16 rounded-full opacity-20",
                            table.status === "occupied" && "bg-red-400",
                            table.status === "bill-printed" && "bg-amber-400",
                            table.status === "available" && "bg-slate-200"
                        )} />

                        {/* Top: Table Number & Capacity */}
                        <div className="flex justify-between items-start w-full relative z-10">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Table</p>
                                <span className={cn(
                                    "text-2xl font-black leading-none",
                                    table.status === "occupied" && "text-red-700",
                                    table.status === "bill-printed" && "text-amber-700",
                                    table.status === "available" && "text-slate-800",
                                )}>
                                    {table.id}
                                </span>
                            </div>

                            {/* Capacity Pip */}
                            <div className="flex gap-0.5 mt-1">
                                {Array.from({ length: table.capacity }).map((_, i) => (
                                    <span key={i} className="w-1.5 h-1.5 rounded-full transition-colors bg-slate-200 group-hover:bg-slate-300" />
                                ))}
                            </div>
                        </div>

                        {/* Bottom: Status & Meta */}
                        <div className="w-full relative z-10">
                            {table.timeSeated ? (
                                <div className="flex items-center justify-between">
                                    <span className={cn(
                                        "flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg",
                                        table.status === "occupied" && "text-red-700 bg-red-100",
                                        table.status === "bill-printed" && "text-amber-700 bg-amber-100",
                                    )}>
                                        <Clock className="w-3 h-3" />
                                        {table.timeSeated}
                                    </span>
                                    {table.orderItems.length > 0 && (
                                        <span className="text-[10px] font-bold text-slate-400 bg-white/50 px-1.5 py-0.5 rounded">
                                            {table.orderItems.reduce((s, i) => s + i.qty, 0)} items
                                        </span>
                                    )}
                                </div>
                            ) : (
                                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                                    Available
                                </span>
                            )}
                        </div>
                    </button>
                ))}
            </div>

            {/* Shared Order Drawer */}
            <OrderDrawer
                open={drawerOpen}
                onOpenChange={setDrawerOpen}
                data={drawerData}
            />
        </div>
    )
}
