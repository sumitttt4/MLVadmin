"use client"

import {
    ArrowUpRight,
    ArrowDownRight,
    Download
} from "lucide-react"
import { format, subDays } from "date-fns"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
// import { DatePickerWithRange } from "@/components/ui/date-picker-with-range" // Skipping actual calendar import for simplicity and layout focus

const chartData = [
    { date: "Mon", revenue: 42000 },
    { date: "Tue", revenue: 38000 },
    { date: "Wed", revenue: 51000 },
    { date: "Thu", revenue: 48000 },
    { date: "Fri", revenue: 65000 },
    { date: "Sat", revenue: 89000 },
    { date: "Sun", revenue: 112000 },
]

const recentTransactions = [
    { id: "#ORD-1025", time: "12:42 PM", type: "Delivery", status: "Completed", amount: 1250 },
    { id: "#ORD-1026", time: "12:55 PM", type: "Dine-In", status: "Completed", amount: 3420 },
    { id: "#ORD-1027", time: "01:10 PM", type: "Dine-In", status: "Completed", amount: 890 },
    { id: "#ORD-1028", time: "01:15 PM", type: "Delivery", status: "Void", amount: 450 },
    { id: "#ORD-1029", time: "01:30 PM", type: "Dine-In", status: "Completed", amount: 5600 },
]

const topSellers = [
    { name: "Chicken Dum Biryani", orders: 142 },
    { name: "Matka Chicken", orders: 98 },
    { name: "Garlic Naan", orders: 310 },
    { name: "Paneer Butter Masala", orders: 85 },
    { name: "Mutton Rogan Josh", orders: 64 },
]

const chartConfig = {
    revenue: {
        label: "Revenue",
        color: "var(--brand-maroon)",
    },
} satisfies ChartConfig

const kpiData = [
    { label: "Gross Sales", value: "₹4,74,371.86", trend: "-41.3%", trendUp: false },
    { label: "Revenue (Ex. Tax)", value: "₹4,49,650.50", trend: "-41.3%", trendUp: false },
    { label: "Revenue (Ex. Tax, Fees)", value: "₹4,49,650.50", trend: "-41.3%", trendUp: false },
    { label: "Cost", value: "₹0.00", trend: "+100%", trendUp: true, isNeutral: false },
    { label: "Profit", value: "₹4,49,650.50", trend: "-41.3%", trendUp: false },
    { label: "Discounts", value: "₹2,260.86", trend: "-50.6%", trendUp: false },
    { label: "Tax Collected", value: "₹22,460.50", trend: "-41.3%", trendUp: false },
    { label: "Fees Collected", value: "₹0.00", trend: "+100%", trendUp: true },
    { label: "Sales (Inc. Tax)", value: "₹4,72,111.00", trend: "-41.3%", trendUp: false },
    { label: "Sales Count", value: "964.00", trend: "-27.5%", trendUp: false },
    { label: "Refund Bills", value: "0.00", trend: "-- 0%", trendUp: true, isNeutral: true },
    { label: "Void Bills", value: "5.00", trend: "-28.6%", trendUp: false },
    { label: "Covers", value: "869.00", trend: "-5.3%", trendUp: false },
    { label: "Avg Daily Sales / Cover", value: "₹-587.74", trend: "-38.4%", trendUp: false },
    { label: "Average Order Value", value: "₹466.44", trend: "-19%", trendUp: false },
]

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-serif font-black text-slate-900">Business Analytics</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Showing data for Today</p>
                </div>

                <div className="flex items-center gap-3">
                    {/* Placeholder for DatePickerWithRange to keep it simple but visually matching */}
                    <Button variant="outline" className="bg-white rounded-xl border-slate-200 text-slate-700 font-medium justify-start text-left font-normal w-[260px]" onClick={() => toast(`Filter set to ${format(subDays(new Date(), 30), "LLL dd, y")} - ${format(new Date(), "LLL dd, y")}`)}>
                        {format(subDays(new Date(), 30), "LLL dd, y")} - {format(new Date(), "LLL dd, y")}
                    </Button>

                    <Button variant="outline" className="bg-white rounded-xl border-slate-200 text-slate-700 font-bold gap-2 shadow-sm" onClick={() => toast.success("Report downloaded")}>
                        <Download className="w-4 h-4" /> Export CSV
                    </Button>
                </div>
            </div>

            {/* Navigation Tabs (Aesthetic) */}
            <div className="flex items-center gap-6 border-b border-slate-200 pb-px pt-2 overflow-x-auto hide-scrollbar">
                {["Summary", "Items", "Categories", "Store Customers", "Locations"].map((tab, i) => (
                    <button
                        key={tab}
                        className={cn(
                            "pb-3 text-sm font-bold transition-colors whitespace-nowrap",
                            i === 0
                                ? "text-brand-maroon border-b-2 border-brand-maroon"
                                : "text-slate-500 hover:text-slate-800"
                        )}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <p className="text-xs font-semibold text-slate-500">Click a value below to see the trend over time</p>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
                {kpiData.map((kpi, idx) => (
                    <Card
                        key={kpi.label}
                        className={cn(
                            "transition-all cursor-pointer hover:shadow-md hover:border-slate-300",
                            idx === 0 && "ring-1 ring-brand-maroon/20 border-brand-maroon/20 shadow-sm bg-brand-maroon/5"
                        )}
                    >
                        <CardContent className="p-5 flex flex-col gap-3">
                            <span className={cn(
                                "text-xs font-semibold flex items-center gap-1.5 tracking-wide",
                                idx === 0 ? "text-brand-maroon" : "text-slate-500"
                            )}>
                                {kpi.label}
                                <svg className="w-3.5 h-3.5 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                            </span>
                            <div className="flex flex-col gap-1.5">
                                <span className={cn(
                                    "text-2xl font-bold tracking-tight",
                                    idx === 0 ? "text-brand-maroon" : "text-slate-800"
                                )}>
                                    {kpi.value}
                                </span>
                                <span className={cn(
                                    "text-xs font-medium flex items-center",
                                    kpi.isNeutral ? "text-slate-500" : kpi.trendUp ? "text-emerald-600" : "text-red-500"
                                )}>
                                    {!kpi.isNeutral && (
                                        kpi.trendUp ? <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-1" />
                                    )}
                                    {kpi.trend} vs last month
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Revenue Chart */}
            <Card className="rounded-2xl border-slate-200 shadow-sm overflow-hidden bg-white">
                <CardHeader className="border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg font-bold text-slate-800">Revenue Over Time (7 Days)</CardTitle>
                </CardHeader>
                <CardContent className="p-0 sm:p-6 pb-2 pt-6">
                    <ChartContainer config={chartConfig} className="h-[300px] w-full">
                        <AreaChart
                            accessibilityLayer
                            data={chartData}
                            margin={{ left: 12, right: 12, bottom: 0, top: 0 }}
                        >
                            <defs>
                                <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#800000" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#800000" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={10}
                                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `₹${value / 1000}k`}
                                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                            />
                            <ChartTooltip
                                cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                                content={<ChartTooltipContent className="bg-white border-slate-200 shadow-xl font-medium rounded-xl" />}
                            />
                            <Area
                                dataKey="revenue"
                                type="monotone"
                                fill="url(#fillRevenue)"
                                fillOpacity={1}
                                stroke="#800000"
                                strokeWidth={3}
                            />
                        </AreaChart>
                    </ChartContainer>
                </CardContent>
            </Card>

            {/* Bottom Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Transactions Table */}
                <div className="col-span-1 lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-bold text-slate-900">Recent Transactions</h3>
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <Table>
                            <TableHeader className="bg-slate-50 border-b border-slate-100">
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="font-bold text-slate-500 pl-6 h-11">Order ID</TableHead>
                                    <TableHead className="font-bold text-slate-500 h-11">Time</TableHead>
                                    <TableHead className="font-bold text-slate-500 h-11">Type</TableHead>
                                    <TableHead className="font-bold text-slate-500 h-11">Status</TableHead>
                                    <TableHead className="font-bold text-slate-500 text-right pr-6 h-11">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentTransactions.map((tx) => (
                                    <TableRow key={tx.id} className={cn("transition-colors duration-200 hover:bg-slate-50/50", tx.status === "Void" && "bg-slate-50/50")}>
                                        <TableCell className={cn("pl-6 py-3 font-semibold", tx.status === "Void" ? "text-slate-400 line-through" : "text-slate-900")}>
                                            {tx.id}
                                        </TableCell>
                                        <TableCell className={cn("py-3 text-sm font-medium", tx.status === "Void" ? "text-slate-400" : "text-slate-600")}>
                                            {tx.time}
                                        </TableCell>
                                        <TableCell className="py-3">
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md",
                                                tx.status === "Void" ? "bg-slate-100 text-slate-400" :
                                                    tx.type === "Dine-In" ? "bg-brand-maroon/10 text-brand-maroon" : "bg-blue-100 text-blue-700"
                                            )}>
                                                {tx.type}
                                            </span>
                                        </TableCell>
                                        <TableCell className="py-3 pt-4">
                                            {tx.status === "Completed" ? (
                                                <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Completed
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-1.5 text-red-500 font-bold text-xs line-through">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Voided
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell className={cn("py-3 pr-6 text-right font-mono font-bold", tx.status === "Void" ? "text-slate-400 line-through" : "text-slate-800")}>
                                            ₹{tx.amount.toFixed(2)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>

                {/* Top Selling Items */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-900">Top Sellers</h3>
                    <Card className="rounded-2xl border-slate-200 shadow-sm bg-white overflow-hidden">
                        <CardContent className="p-0">
                            <ul className="divide-y divide-slate-100">
                                {topSellers.map((item, index) => (
                                    <li key={item.name} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded bg-brand-maroon/10 text-brand-maroon flex items-center justify-center text-xs font-black font-mono">
                                                {index + 1}
                                            </div>
                                            <span className="text-sm font-bold text-slate-800">{item.name}</span>
                                        </div>
                                        <div className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                            {item.orders} <span className="font-medium lowercase tracking-normal">ords</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
