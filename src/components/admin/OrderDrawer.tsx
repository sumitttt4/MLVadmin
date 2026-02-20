"use client"

import { useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
    SheetClose,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { toast } from "sonner"
import {
    Utensils,
    Printer,
    User,
    Clock,
    Trash2,
    SendHorizontal,
    CheckCircle2,
    Search,
    Plus,
    Minus,
    ChefHat,
    PackageOpen,
    Tag,
    Receipt,
    MoreHorizontal,
    CreditCard,
    ChevronRight,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface OrderItem {
    id: string
    name: string
    qty: number
    price: number
}

export interface DrawerData {
    kind: "table" | "delivery"
    title: string
    status: string
    statusColor: string
    assignee?: string
    customer?: string
    guestCount?: number
    timeInfo?: string
    items: OrderItem[]
}

/* ------------------------------------------------------------------ */
/* Menu catalog for quick-search                                       */
/* ------------------------------------------------------------------ */

const menuCatalog = [
    { id: "m1", name: "Chicken Dum Biryani", price: 280 },
    { id: "m2", name: "Butter Chicken", price: 450 },
    { id: "m3", name: "Paneer Tikka Masala", price: 350 },
    { id: "m4", name: "Garlic Naan", price: 40 },
    { id: "m5", name: "Jeera Rice", price: 180 },
    { id: "m6", name: "Dal Makhani", price: 280 },
    { id: "m7", name: "Chilli Garlic Potato", price: 220 },
    { id: "m8", name: "Tandoori Roti", price: 30 },
    { id: "m9", name: "Veg Manchurian", price: 250 },
    { id: "m10", name: "Fish Curry", price: 380 },
    { id: "m11", name: "Mutton Rogan Josh", price: 520 },
    { id: "m12", name: "Masala Dosa", price: 160 },
]

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

interface OrderDrawerProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    data: DrawerData | null
}

export function OrderDrawer({ open, onOpenChange, data }: OrderDrawerProps) {
    const [localItems, setLocalItems] = useState<OrderItem[]>([])
    const [searchQuery, setSearchQuery] = useState("")
    const [showResults, setShowResults] = useState(false)
    const [synced, setSynced] = useState(false)

    // Sync local state from prop data when drawer opens
    const activeItems = (() => {
        if (!data) return []
        if (!synced && data.items.length > 0) {
            // first render with new data
            return data.items
        }
        return localItems.length > 0 || synced ? localItems : data.items
    })()

    const searchResults = useMemo(() => {
        if (!searchQuery.trim()) return []
        return menuCatalog
            .filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .slice(0, 5)
    }, [searchQuery])

    const handleAddItem = (menuItem: typeof menuCatalog[0]) => {
        setSynced(true)
        const current = [...activeItems]
        const existing = current.find(i => i.id === menuItem.id)
        if (existing) {
            setLocalItems(current.map(i =>
                i.id === menuItem.id ? { ...i, qty: i.qty + 1 } : i
            ))
        } else {
            setLocalItems([...current, { id: menuItem.id, name: menuItem.name, qty: 1, price: menuItem.price }])
        }
        setSearchQuery("")
        setShowResults(false)
    }

    const handleRemoveItem = (id: string) => {
        setSynced(true)
        setLocalItems(activeItems.filter(i => i.id !== id))
    }

    const handleQtyChange = (id: string, delta: number) => {
        setSynced(true)
        const updated = activeItems.map(i => {
            if (i.id !== id) return i
            const newQty = i.qty + delta
            return newQty > 0 ? { ...i, qty: newQty } : i
        }).filter(i => i.qty > 0)
        setLocalItems(updated)
    }

    const subtotal = activeItems.reduce((sum, i) => sum + i.price * i.qty, 0)
    const gst = subtotal * 0.05
    const grandTotal = subtotal + gst

    const handleOpenChange = (o: boolean) => {
        if (!o) {
            setLocalItems([])
            setSearchQuery("")
            setShowResults(false)
            setSynced(false)
        }
        onOpenChange(o)
    }

    if (!data) return null

    return (
        <TooltipProvider>
            <Sheet open={open} onOpenChange={handleOpenChange}>
                <SheetContent className="w-[400px] sm:w-[450px] max-w-[100vw] sm:max-w-[450px] p-0 flex flex-col border-l border-slate-200 gap-0 shadow-2xl h-[100dvh]">
                    {/* ── Header ── */}
                    <SheetHeader className="shrink-0 px-6 pt-6 pb-4 border-b border-slate-100 bg-white space-y-3">
                        <div className="flex items-center justify-between">
                            <SheetTitle className="text-2xl font-black text-slate-900 tracking-tight">
                                {data.title}
                            </SheetTitle>
                            <Badge className={cn("capitalize font-bold rounded-lg px-3 py-1 text-xs", data.statusColor)}>
                                {data.status}
                            </Badge>
                        </div>
                        <SheetDescription className="sr-only">Order management for {data.title}</SheetDescription>

                        {/* Top Meta info */}
                        <div className="flex items-center gap-3 flex-wrap pt-1">
                            {data.timeInfo && (
                                <Badge variant="outline" className="font-semibold text-xs gap-1.5 rounded-lg border-slate-200 bg-slate-50 text-slate-600 px-3 py-1">
                                    <Clock className="w-3 h-3 text-brand-maroon" />
                                    {data.timeInfo}
                                </Badge>
                            )}
                            <Badge variant="outline" className="font-semibold text-xs gap-1.5 rounded-lg border-slate-200 bg-slate-50 text-slate-600 px-3 py-1">
                                <Utensils className="w-3 h-3 text-brand-maroon" />
                                {activeItems.length} items
                            </Badge>
                        </div>

                        {/* POS Features: Assignees & Covers */}
                        {data.kind === "table" && (
                            <div className="grid grid-cols-2 gap-3 pt-2">
                                {/* Covers (Guest Count) */}
                                <div className="space-y-1.5 col-span-2">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Covers (Guests)</h4>
                                    <div className="flex items-center h-10 border border-slate-200 rounded-xl bg-slate-50 overflow-hidden w-32 shadow-sm">
                                        <button className="w-10 h-full flex items-center justify-center text-slate-400 hover:text-brand-maroon hover:bg-slate-100 transition-colors">
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <div className="flex-1 h-full flex items-center justify-center font-bold text-slate-900 border-x border-slate-200 bg-white">
                                            {data.guestCount || 0}
                                        </div>
                                        <button className="w-10 h-full flex items-center justify-center text-slate-400 hover:text-brand-maroon hover:bg-slate-100 transition-colors">
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Link Customer */}
                                <div className="space-y-1.5">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</h4>
                                    <button className={cn(
                                        "w-full h-10 px-3 flex items-center justify-between border rounded-xl text-left transition-colors shadow-sm",
                                        data.customer
                                            ? "border-emerald-200 bg-emerald-50 hover:bg-emerald-100"
                                            : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                                    )}>
                                        <span className={cn("text-xs font-semibold truncate", data.customer ? "text-emerald-700" : "text-slate-500")}>
                                            {data.customer || "Link Customer"}
                                        </span>
                                        {!data.customer && <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                                    </button>
                                </div>

                                {/* Assign Server */}
                                <div className="space-y-1.5">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Server</h4>
                                    <button className={cn(
                                        "w-full h-10 px-3 flex items-center justify-between border rounded-xl text-left transition-colors shadow-sm",
                                        data.assignee
                                            ? "border-blue-200 bg-blue-50 hover:bg-blue-100"
                                            : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                                    )}>
                                        <span className={cn("text-xs font-semibold truncate", data.assignee ? "text-blue-700" : "text-slate-500")}>
                                            {data.assignee || "Assign Server"}
                                        </span>
                                        {!data.assignee && <ChefHat className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                                    </button>
                                </div>
                            </div>
                        )}
                    </SheetHeader>

                    {/* ── Scrollable Body ── */}
                    <div className="flex-1 min-h-0 overflow-y-auto">
                        <div className="px-6 py-5 space-y-5">
                            {/* Section: Running KOT */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                                        <ChefHat className="w-3.5 h-3.5" /> Running KOT
                                    </h4>
                                    <Badge variant="secondary" className="text-[10px] font-bold">
                                        {activeItems.reduce((s, i) => s + i.qty, 0)} qty
                                    </Badge>
                                </div>

                                {activeItems.length > 0 ? (
                                    <div className="space-y-2">
                                        {activeItems.map((item) => (
                                            <Card key={item.id} className="shadow-none border-slate-100 bg-slate-50/80 hover:bg-slate-50 transition-colors group">
                                                <CardContent className="flex items-center gap-3 px-3 py-2.5">
                                                    {/* Qty controls */}
                                                    <div className="flex items-center gap-0.5 shrink-0">
                                                        <Tooltip>
                                                            <TooltipTrigger asChild>
                                                                <Button
                                                                    variant="outline"
                                                                    size="icon"
                                                                    className="w-6 h-6 rounded-md border-slate-200 bg-white text-slate-400 hover:text-red-500 hover:border-red-200"
                                                                    onClick={() => handleQtyChange(item.id, -1)}
                                                                >
                                                                    <Minus className="w-3 h-3" />
                                                                </Button>
                                                            </TooltipTrigger>
                                                            <TooltipContent side="bottom"><p>Decrease</p></TooltipContent>
                                                        </Tooltip>

                                                        <span className="w-8 text-center text-sm font-black text-slate-800 tabular-nums">
                                                            {item.qty}
                                                        </span>

                                                        <Tooltip>
                                                            <TooltipTrigger asChild>
                                                                <Button
                                                                    variant="outline"
                                                                    size="icon"
                                                                    className="w-6 h-6 rounded-md border-slate-200 bg-white text-slate-400 hover:text-emerald-500 hover:border-emerald-200"
                                                                    onClick={() => handleQtyChange(item.id, 1)}
                                                                >
                                                                    <Plus className="w-3 h-3" />
                                                                </Button>
                                                            </TooltipTrigger>
                                                            <TooltipContent side="bottom"><p>Increase</p></TooltipContent>
                                                        </Tooltip>
                                                    </div>

                                                    {/* Name */}
                                                    <span className="flex-1 text-sm font-semibold text-slate-700 truncate">
                                                        {item.name}
                                                    </span>

                                                    {/* Price */}
                                                    <span className="text-sm font-bold text-slate-900 font-mono tabular-nums shrink-0">
                                                        ₹{(item.price * item.qty).toFixed(0)}
                                                    </span>

                                                    {/* Delete */}
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="w-7 h-7 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                                                                onClick={() => handleRemoveItem(item.id)}
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent side="bottom"><p>Remove item</p></TooltipContent>
                                                    </Tooltip>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                ) : (
                                    <Card className="shadow-none border-dashed border-slate-200 bg-slate-50/50">
                                        <CardContent className="flex flex-col items-center justify-center py-10 gap-2">
                                            <PackageOpen className="w-10 h-10 text-slate-200" />
                                            <p className="text-sm font-bold text-slate-400">No items yet</p>
                                            <p className="text-xs text-slate-300">Use the search below to add items</p>
                                        </CardContent>
                                    </Card>
                                )}
                            </div>

                            <Separator className="bg-slate-100" />

                            {/* Section: Quick Add */}
                            <div>
                                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2 mb-3">
                                    <Search className="w-3.5 h-3.5" /> Quick Add Item
                                </h4>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                    <Input
                                        placeholder="Type to add item to table..."
                                        value={searchQuery}
                                        onChange={(e) => {
                                            setSearchQuery(e.target.value)
                                            setShowResults(true)
                                        }}
                                        onFocus={() => searchQuery.trim() && setShowResults(true)}
                                        onBlur={() => setTimeout(() => setShowResults(false), 200)}
                                        className="pl-9 bg-white border-slate-200 focus-visible:ring-brand-maroon/20 focus-visible:border-brand-maroon/40 rounded-xl h-11 font-medium text-sm"
                                    />
                                </div>

                                {showResults && searchResults.length > 0 && (
                                    <Card className="mt-2 shadow-lg border-slate-200 overflow-hidden">
                                        <CardContent className="p-0">
                                            {searchResults.map((item, idx) => (
                                                <button
                                                    key={item.id}
                                                    className={cn(
                                                        "w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors text-left",
                                                        idx < searchResults.length - 1 && "border-b border-slate-50"
                                                    )}
                                                    onMouseDown={(e) => e.preventDefault()}
                                                    onClick={() => handleAddItem(item)}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-7 h-7 rounded-lg bg-brand-maroon/10 flex items-center justify-center shrink-0">
                                                            <Plus className="w-3.5 h-3.5 text-brand-maroon" />
                                                        </div>
                                                        <span className="text-sm font-semibold text-slate-700">{item.name}</span>
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-500 font-mono">₹{item.price}</span>
                                                </button>
                                            ))}
                                        </CardContent>
                                    </Card>
                                )}

                                {showResults && searchQuery.trim() && searchResults.length === 0 && (
                                    <Card className="mt-2 shadow-sm border-slate-200">
                                        <CardContent className="py-4 text-center">
                                            <p className="text-sm text-slate-400 font-medium">No items matching &ldquo;{searchQuery}&rdquo;</p>
                                        </CardContent>
                                    </Card>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* ── Sticky Footer ── */}
                    <SheetFooter className="shrink-0 flex-col border-t border-slate-200 bg-white px-6 py-5 gap-4 sm:flex-col">
                        {/* Bill Summary */}
                        <div className="w-full space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400 font-medium">Subtotal</span>
                                <span className="font-semibold text-slate-600 font-mono tabular-nums">₹{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400 font-medium">GST (5%)</span>
                                <span className="font-semibold text-slate-600 font-mono tabular-nums">₹{gst.toFixed(2)}</span>
                            </div>
                            <Separator className="bg-slate-100" />
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-bold text-slate-600">Grand Total</span>
                                <span className="text-xl font-black text-slate-900 font-mono tabular-nums">₹{grandTotal.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="w-full grid grid-cols-3 gap-2">
                            <Button
                                className="h-11 rounded-xl font-bold bg-brand-maroon hover:bg-brand-maroon/90 text-white gap-1.5 text-xs shadow-lg shadow-brand-maroon/15 cursor-pointer"
                                disabled={activeItems.length === 0}
                            >
                                <SendHorizontal className="w-3.5 h-3.5" />
                                Send KOT
                            </Button>
                            <Button
                                variant="outline"
                                className="h-11 rounded-xl font-bold border-slate-200 text-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300 gap-1.5 text-xs cursor-pointer"
                                disabled={activeItems.length === 0}
                            >
                                <Printer className="w-3.5 h-3.5" />
                                Print Bill
                            </Button>
                            <Button
                                className="h-11 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 text-xs shadow-lg shadow-emerald-100 cursor-pointer"
                                disabled={activeItems.length === 0}
                            >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Settle
                            </Button>
                        </div>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </TooltipProvider>
    )
}
