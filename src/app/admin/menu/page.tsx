"use client"

import { useState } from "react"
import { Search, Filter, Plus, MoreHorizontal, Image as ImageIcon, UploadCloud } from "lucide-react"
import { cn } from "@/lib/utils"

// UI Components
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetFooter,
} from "@/components/ui/sheet"

interface MenuItem {
    id: string
    name: string
    category: string
    type: "Veg" | "Non Veg" | "Egg"
    dineInPrice: number
    deliveryPrice: number
    available: boolean
}

const mockMenuData: MenuItem[] = [
    { id: "1", name: "Matka Chicken", category: "Main Course", type: "Non Veg", dineInPrice: 399, deliveryPrice: 449, available: true },
    { id: "2", name: "Mutton Biryani Family Pack", category: "Biryani", type: "Non Veg", dineInPrice: 1249, deliveryPrice: 1399, available: true },
    { id: "3", name: "Lemon Coriander Soup", category: "Soups", type: "Veg", dineInPrice: 140, deliveryPrice: 169, available: true },
    { id: "4", name: "Chicken Ghee Roast", category: "Indian Flavours", type: "Non Veg", dineInPrice: 310, deliveryPrice: 349, available: false },
    { id: "5", name: "Paneer Tikka", category: "Tandoori Starters", type: "Veg", dineInPrice: 279, deliveryPrice: 309, available: true },
    { id: "6", name: "Egg Biryani", category: "Biryani", type: "Egg", dineInPrice: 249, deliveryPrice: 279, available: true },
]

export default function MenuControllerPage() {
    const [items, setItems] = useState<MenuItem[]>(mockMenuData)
    const [sheetOpen, setSheetOpen] = useState(false)
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null)

    const handleToggleAvailability = (id: string, checked: boolean) => {
        setItems(items.map(item => item.id === id ? { ...item, available: checked } : item))
    }

    const openCreateDrawer = () => {
        setEditingItem(null)
        setSheetOpen(true)
    }

    const openEditDrawer = (item: MenuItem) => {
        setEditingItem(item)
        setSheetOpen(true)
    }

    const closeDrawer = () => {
        setSheetOpen(false)
        setEditingItem(null)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-serif font-black text-slate-900">Menu Controller</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Manage restaurant catalogue and pricing</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative hidden md:block w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search menu items..."
                            className="pl-9 bg-white border-slate-200 focus-visible:ring-brand-maroon/20 focus-visible:border-brand-maroon/50 rounded-xl"
                        />
                    </div>
                    <Button variant="outline" className="bg-white rounded-xl border-slate-200 text-slate-700 font-bold gap-2">
                        <Filter className="w-4 h-4" />
                        <span className="hidden sm:inline">Categories</span>
                    </Button>
                    <Button
                        onClick={openCreateDrawer}
                        className="rounded-xl font-bold bg-brand-maroon hover:bg-brand-maroon/90 text-white gap-2 shadow-sm shadow-brand-maroon/20 px-5"
                    >
                        <Plus className="w-4 h-4" /> Add New Item
                    </Button>
                </div>
            </div>

            {/* Main Table Container */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-slate-50 border-b border-slate-100">
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="font-bold text-slate-500 pl-6 h-12">Dish</TableHead>
                            <TableHead className="font-bold text-slate-500 h-12">Category</TableHead>
                            <TableHead className="font-bold text-slate-500 text-right h-12">Dine In Price</TableHead>
                            <TableHead className="font-bold text-slate-500 text-right h-12">Delivery Price</TableHead>
                            <TableHead className="font-bold text-slate-500 text-center h-12">Availability</TableHead>
                            <TableHead className="w-[80px] h-12"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.map((item) => (
                            <TableRow
                                key={item.id}
                                className={cn(
                                    "transition-opacity duration-200 hover:bg-slate-50/50",
                                    !item.available && "opacity-50"
                                )}
                            >
                                <TableCell className="pl-6 py-2">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                                            <ImageIcon className="w-4 h-4 text-slate-300" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900 leading-tight">
                                                {item.name}
                                            </p>
                                            <div className="mt-1 flex items-center gap-1.5">
                                                {item.type === "Veg" && (
                                                    <div className="w-[14px] h-[14px] rounded-[2px] border-2 border-emerald-600 flex items-center justify-center shrink-0">
                                                        <div className="w-[6px] h-[6px] rounded-full bg-emerald-600"></div>
                                                    </div>
                                                )}
                                                {item.type === "Non Veg" && (
                                                    <div className="w-[14px] h-[14px] rounded-[2px] border-2 border-red-600 flex items-center justify-center shrink-0">
                                                        <div className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[6px] border-l-transparent border-r-transparent border-b-red-600 mb-[1px]"></div>
                                                    </div>
                                                )}
                                                {item.type === "Egg" && (
                                                    <div className="w-[14px] h-[14px] rounded-[2px] border-2 border-amber-500 flex items-center justify-center shrink-0">
                                                        <div className="w-[6px] h-[6px] rounded-full bg-amber-500"></div>
                                                    </div>
                                                )}
                                                <span className={cn(
                                                    "text-[10px] font-black uppercase tracking-widest",
                                                    item.type === "Veg" ? "text-emerald-700" : item.type === "Non Veg" ? "text-red-600" : "text-amber-600"
                                                )}>
                                                    {item.type}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-2 text-sm font-medium text-slate-600">
                                    {item.category}
                                </TableCell>
                                <TableCell className="py-2 text-right font-mono font-bold text-slate-800">
                                    ₹{item.dineInPrice.toFixed(2)}
                                </TableCell>
                                <TableCell className="py-2 text-right font-mono font-bold text-slate-800">
                                    ₹{item.deliveryPrice.toFixed(2)}
                                </TableCell>
                                <TableCell className="py-2 text-center">
                                    <Switch
                                        checked={item.available}
                                        onCheckedChange={(checked) => handleToggleAvailability(item.id, checked)}
                                        className="data-[state=checked]:bg-emerald-500 transition-all"
                                    />
                                </TableCell>
                                <TableCell className="py-2 pr-6 text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-48 rounded-xl font-medium">
                                            <DropdownMenuItem onClick={() => openEditDrawer(item)} className="cursor-pointer">Edit Item</DropdownMenuItem>
                                            <DropdownMenuItem className="cursor-pointer">Manage Variants</DropdownMenuItem>
                                            <DropdownMenuItem className="text-red-600 cursor-pointer">Delete Item</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Add / Edit Drawer */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetContent className="w-[450px] sm:w-[500px] max-w-[100vw] sm:max-w-[500px] p-0 flex flex-col border-l border-slate-200 shadow-2xl">
                    <SheetHeader className="px-6 py-5 border-b border-slate-100 bg-white shadow-sm shrink-0">
                        <SheetTitle className="text-2xl font-serif font-black text-slate-900">
                            {editingItem ? "Edit Item" : "Add New Item"}
                        </SheetTitle>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto bg-white p-7 space-y-8">
                        {/* Image Upload */}
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 rounded-full border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center cursor-pointer hover:border-brand-maroon/50 hover:bg-brand-maroon/5 transition-all shrink-0">
                                <ImageIcon className="w-8 h-8 text-slate-300" />
                            </div>
                            <div className="flex-1 space-y-1.5">
                                <h3 className="text-sm font-bold text-slate-900">Item Photo</h3>
                                <p className="text-[11px] font-medium text-slate-500 leading-relaxed pr-4">Upload a high-quality image of the dish. Recommended size: 800x800px.</p>
                                <Button variant="outline" size="sm" className="mt-2 h-8 rounded-lg font-semibold text-xs border-slate-200">
                                    <UploadCloud className="w-3 h-3 mr-2" /> Select File
                                </Button>
                            </div>
                        </div>

                        {/* Basic Info */}
                        <div className="space-y-5 pt-2">
                            <div className="space-y-2">
                                <Label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Item Name</Label>
                                <Input placeholder="e.g. Chicken Dum Biryani" defaultValue={editingItem?.name} className="h-12 rounded-xl bg-slate-50 border border-slate-200 shadow-none focus-visible:ring-brand-maroon/20 focus-visible:border-brand-maroon/50 transition-all font-semibold text-[15px] px-4" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Description</Label>
                                <Textarea placeholder="Short description of the dish..." className="rounded-xl resize-none bg-slate-50 border border-slate-200 shadow-none focus-visible:ring-brand-maroon/20 focus-visible:border-brand-maroon/50 font-medium text-sm p-4 h-24" />
                            </div>
                        </div>

                        {/* Dietary Details */}
                        <div className="space-y-3 pt-2">
                            <Label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Dietary Filter</Label>
                            <RadioGroup defaultValue={editingItem?.type || "Veg"} className="flex gap-3">
                                <div className="flex flex-1">
                                    <RadioGroupItem value="Veg" id="type-veg" className="peer sr-only" />
                                    <Label htmlFor="type-veg" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-slate-100 font-bold text-slate-400 cursor-pointer hover:bg-slate-50 peer-data-[state=checked]:border-emerald-500 peer-data-[state=checked]:text-emerald-700 peer-data-[state=checked]:bg-emerald-50 shadow-sm transition-all">
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm"></span> Veg
                                    </Label>
                                </div>
                                <div className="flex flex-1">
                                    <RadioGroupItem value="Non Veg" id="type-nonveg" className="peer sr-only" />
                                    <Label htmlFor="type-nonveg" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-slate-100 font-bold text-slate-400 cursor-pointer hover:bg-slate-50 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:text-red-700 peer-data-[state=checked]:bg-red-50 shadow-sm transition-all">
                                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm"></span> Non Veg
                                    </Label>
                                </div>
                                <div className="flex flex-1">
                                    <RadioGroupItem value="Egg" id="type-egg" className="peer sr-only" />
                                    <Label htmlFor="type-egg" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-slate-100 font-bold text-slate-400 cursor-pointer hover:bg-slate-50 peer-data-[state=checked]:border-amber-500 peer-data-[state=checked]:text-amber-700 peer-data-[state=checked]:bg-amber-50 shadow-sm transition-all">
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm"></span> Egg
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>

                        {/* Pricing Matrix */}
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100/60 shadow-inner space-y-4">
                            <Label className="text-[11px] font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                Pricing Configuration
                            </Label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-slate-500 font-bold">Dine-In Price (Default)</Label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold font-mono">₹</span>
                                        <Input type="number" defaultValue={editingItem?.dineInPrice} className="pl-9 h-12 rounded-xl bg-white border-white shadow-sm font-mono font-bold text-base focus-visible:ring-brand-maroon/20 focus-visible:border-brand-maroon/50" />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-slate-500 font-bold">Delivery Price</Label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold font-mono">₹</span>
                                        <Input type="number" defaultValue={editingItem?.deliveryPrice} className="pl-9 h-12 rounded-xl bg-white border-white shadow-sm font-mono font-bold text-base focus-visible:ring-brand-maroon/20 focus-visible:border-brand-maroon/50" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <SheetFooter className="px-6 py-4 border-t border-slate-100 bg-white shrink-0">
                        <Button
                            onClick={closeDrawer}
                            className="w-full h-11 rounded-xl font-bold bg-brand-maroon hover:bg-brand-maroon/90 text-white shadow-lg shadow-brand-maroon/20 text-sm"
                        >
                            Save Changes
                        </Button>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </div>
    )
}
