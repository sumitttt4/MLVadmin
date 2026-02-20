"use client"

import { useState } from "react"
import {
    Clock,
    MapPin,
    ChevronRight,
    MoreVertical,
    Ticket,
    UserCheck
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { OrderDrawer, type DrawerData } from "@/components/admin/OrderDrawer"
import { toast } from "sonner"

interface DeliveryOrder {
    id: string
    customer: string
    address: string
    status: "new" | "preparing" | "ready" | "dispatched"
    timeAgo: number
    amount: number
    driver?: string
    kotStatus: "View Ticket" | "In Progress" | "Completed"
}

const initialOrders: DeliveryOrder[] = [
    { id: "1024", customer: "Sumit S.", address: "Sector 14, Gurgaon", status: "new", timeAgo: 12, amount: 466.44, kotStatus: "View Ticket" },
    { id: "1025", customer: "Priya R.", address: "MG Road, Sector 28", status: "new", timeAgo: 5, amount: 320.00, kotStatus: "View Ticket" },
    { id: "1023", customer: "Neha K.", address: "Sushant Lok 1", status: "preparing", timeAgo: 25, amount: 320.00, kotStatus: "In Progress" },
    { id: "1022", customer: "Rajesh M.", address: "DLF Phase 3", status: "ready", timeAgo: 38, amount: 1250.50, kotStatus: "Completed" },
    { id: "1021", customer: "Vikram P.", address: "Golf Course Road", status: "dispatched", timeAgo: 48, amount: 890.00, driver: "Ramesh Kumar", kotStatus: "Completed" },
]

export function DeliveryKanban() {
    const [orders] = useState<DeliveryOrder[]>(initialOrders)
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [drawerData, setDrawerData] = useState<DrawerData | null>(null)

    const columns = [
        { id: "new", label: "New Orders", badge: "bg-amber-100 text-amber-700", circle: "bg-amber-500" },
        { id: "preparing", label: "Preparing", badge: "bg-blue-100 text-blue-700", circle: "bg-blue-500" },
        { id: "ready", label: "Ready", badge: "bg-emerald-100 text-emerald-700", circle: "bg-emerald-500" },
        { id: "dispatched", label: "Dispatched", badge: "bg-slate-100 text-slate-700", circle: "bg-slate-500" },
    ]

    const getOrdersByStatus = (status: string) => orders.filter(order => order.status === status)

    const handleOrderClick = (order: DeliveryOrder) => {
        setDrawerData({
            kind: "delivery",
            title: `Order #${order.id}`,
            status: order.status === "new" ? "New" : order.status === "preparing" ? "Preparing" : order.status === "ready" ? "Ready" : "Dispatched",
            statusColor:
                order.status === "new" ? "bg-amber-50 text-amber-700 border border-amber-200" :
                    order.status === "preparing" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                        order.status === "ready" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                            "bg-slate-50 text-slate-600 border border-slate-200",
            assignee: order.driver || order.customer,
            timeInfo: `${order.timeAgo}m ago`,
            items: [
                { id: "m2", name: "Butter Chicken", qty: 1, price: 450 },
                { id: "m4", name: "Garlic Naan", qty: 2, price: 40 },
            ],
        })
        setDrawerOpen(true)
    }

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[60vh]">
                {columns.map((col) => (
                    <div key={col.id} className="flex flex-col space-y-4">
                        <div className="flex items-center justify-between px-1">
                            <div className="flex items-center gap-2">
                                <span className={cn("w-2 h-2 rounded-full", col.circle)} />
                                <h3 className="font-black text-slate-800 tracking-tight uppercase text-xs">{col.label}</h3>
                                <Badge className={cn("ml-1 rounded-full h-5 min-w-5 flex items-center justify-center border-none font-black text-[10px]", col.badge)}>
                                    {getOrdersByStatus(col.id).length}
                                </Badge>
                            </div>
                        </div>

                        <ScrollArea className="flex-1 rounded-2xl">
                            <div className="space-y-3 pr-2 pb-4">
                                {getOrdersByStatus(col.id).map((order) => (
                                    <Card
                                        key={order.id}
                                        className="border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group rounded-2xl overflow-hidden bg-white"
                                        onClick={() => handleOrderClick(order)}
                                    >
                                        <CardContent className="p-4 space-y-3">
                                            {/* Header */}
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Order</p>
                                                    <h4 className="font-black text-slate-900 leading-tight">#{order.id}</h4>
                                                </div>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => handleOrderClick(order)}>View Full Details</DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => toast("Order Cancelled")}>Cancel Order</DropdownMenuItem>
                                                        <DropdownMenuItem className="text-red-600 font-bold" onClick={() => toast.error("Marked as Urgent!")}>Mark as Urgent</DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>

                                            {/* Customer */}
                                            <div>
                                                <h5 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                                                    <UserCheck className="w-3.5 h-3.5 text-brand-maroon shrink-0" /> {order.customer}
                                                </h5>
                                                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                                    <MapPin className="w-3 h-3 shrink-0" /> {order.address}
                                                </p>
                                            </div>

                                            {/* Meta */}
                                            <div className="flex items-center justify-between pt-1">
                                                <Badge variant="outline" className="text-[10px] font-bold gap-1 border-slate-100 bg-slate-50 rounded-md px-2">
                                                    <Ticket className="w-3 h-3" />
                                                    {order.kotStatus}
                                                </Badge>
                                                <Badge
                                                    variant="outline"
                                                    className={cn(
                                                        "text-[10px] font-black gap-1 rounded-md px-2",
                                                        order.timeAgo > 45 ? "bg-red-50 text-red-600 border-red-200" : "bg-slate-50 text-slate-500 border-slate-200"
                                                    )}
                                                >
                                                    <Clock className="w-3 h-3" />
                                                    {order.timeAgo}m
                                                </Badge>
                                            </div>

                                            {/* Amount & Driver */}
                                            <div className="pt-2 flex flex-col gap-2.5 border-t border-slate-50">
                                                <div className="flex items-center justify-between">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Amount</p>
                                                    <span className="font-black text-lg text-slate-900 font-mono tabular-nums">₹{order.amount.toFixed(2)}</span>
                                                </div>

                                                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                                    <Select defaultValue={order.driver}>
                                                        <SelectTrigger className="h-9 text-xs font-bold border-slate-100 bg-slate-50/50 rounded-lg flex-1">
                                                            <SelectValue placeholder="Assign Driver" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="Ramesh Kumar">Ramesh Kumar</SelectItem>
                                                            <SelectItem value="Suresh Yadav">Suresh Yadav</SelectItem>
                                                            <SelectItem value="Aman Singh">Aman Singh</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <Button size="icon" variant="ghost" className="h-9 w-9 bg-slate-50 hover:bg-brand-maroon hover:text-white rounded-lg transition-all shrink-0">
                                                        <ChevronRight className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}

                                {getOrdersByStatus(col.id).length === 0 && (
                                    <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-2xl">
                                        <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">Empty</p>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </div>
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
