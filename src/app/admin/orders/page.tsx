"use client"

import { useState } from "react"
import {
    LayoutGrid,
    Bike,
    ChefHat,
    Plus,
    Search,
    Filter
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TableMatrix } from "@/components/admin/orders/TableMatrix"
import { DeliveryKanban } from "@/components/admin/orders/DeliveryKanban"
import { KitchenView } from "@/components/admin/orders/KitchenView"
import { toast } from "sonner"

export default function OrdersPage() {
    const [activeTab, setActiveTab] = useState("dine-in")

    return (
        <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
                        Orders & POS
                    </h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Manage live restaurant operations</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative hidden lg:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search orders, tables..."
                            className="pl-9 w-64 bg-white border-slate-200 focus-visible:ring-brand-maroon/20 focus-visible:border-brand-maroon/50"
                        />
                    </div>
                    <Button variant="outline" size="icon" className="bg-white lg:hidden" onClick={() => toast.info("Search focused")}>
                        <Search className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="bg-white" onClick={() => toast.info("Filter menu opened")}>
                        <Filter className="h-4 w-4" />
                    </Button>
                    <Button className="bg-brand-maroon hover:bg-brand-maroon/90 text-white font-bold shadow-lg shadow-brand-maroon/20 gap-2 px-6" onClick={() => toast.success("New Order initiated")}>
                        <Plus className="h-5 w-5" />
                        <span className="hidden sm:inline">New Order</span>
                    </Button>
                </div>
            </div>

            {/* Main Tabs System */}
            <Tabs defaultValue="dine-in" className="w-full" onValueChange={setActiveTab}>
                <div className="bg-white p-1 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between mb-6">
                    <TabsList className="bg-transparent gap-1 h-auto p-0">
                        <TabsTrigger
                            value="dine-in"
                            className="data-[state=active]:bg-brand-maroon data-[state=active]:text-white data-[state=active]:shadow-md px-6 py-2.5 rounded-xl font-bold gap-2 text-sm transition-all"
                        >
                            <LayoutGrid className="w-4 h-4" />
                            Dine-In Tables
                        </TabsTrigger>
                        <TabsTrigger
                            value="delivery"
                            className="data-[state=active]:bg-brand-maroon data-[state=active]:text-white data-[state=active]:shadow-md px-6 py-2.5 rounded-xl font-bold gap-2 text-sm transition-all text-slate-500 hover:text-slate-900"
                        >
                            <Bike className="w-4 h-4" />
                            Delivery/Takeaway
                        </TabsTrigger>
                        <TabsTrigger
                            value="kitchen"
                            className="data-[state=active]:bg-brand-maroon data-[state=active]:text-white data-[state=active]:shadow-md px-6 py-2.5 rounded-xl font-bold gap-2 text-sm transition-all text-slate-500 hover:text-slate-900"
                        >
                            <ChefHat className="w-4 h-4" />
                            Kitchen (KOT)
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="dine-in" className="mt-0 focus-visible:outline-none">
                    <TableMatrix />
                </TabsContent>

                <TabsContent value="delivery" className="mt-0 focus-visible:outline-none">
                    <DeliveryKanban />
                </TabsContent>

                <TabsContent value="kitchen" className="mt-0 focus-visible:outline-none">
                    <KitchenView />
                </TabsContent>
            </Tabs>
        </div>
    )
}
