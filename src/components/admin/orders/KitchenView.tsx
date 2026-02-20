"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Clock, TrendingUp } from "lucide-react"

export function KitchenView() {
    const activeKots = [
        { id: "KOT-902", table: "04", items: ["Butter Chicken x1", "Paneer Tikka x2"], time: "12m" },
        { id: "KOT-903", table: "12", items: ["Dal Makhani x1", "Jeera Rice x1"], time: "5m" },
        { id: "KOT-904", table: "08", items: ["Chicken Biryani x1"], time: "2m" },
    ]

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeKots.map((kot) => (
                    <Card key={kot.id} className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
                        <CardHeader className="bg-slate-50 border-b border-slate-100 py-3 px-4">
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-sm font-black text-slate-800 uppercase tracking-tighter">
                                    {kot.id}
                                </CardTitle>
                                <Badge className="bg-brand-maroon text-white font-bold rounded-lg px-2 py-0.5">
                                    Table {kot.table}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                            <div className="space-y-2">
                                {kot.items.map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-maroon/40" />
                                        <span className="font-bold text-slate-700">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    <Clock className="w-3.5 h-3.5" />
                                    Running {kot.time}
                                </div>
                                <button className="text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700 transition-colors">
                                    Mark as Prepared →
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 border-dashed text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-maroon/5 rounded-2xl text-brand-maroon">
                    <ChefHat className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Kitchen Operations Monitor</h3>
                <p className="max-w-md mx-auto text-slate-500 font-medium">
                    Detailed thermal print logs and preparation analytics will appear here once linked with the POS terminal.
                </p>
                <div className="flex justify-center gap-8 pt-4">
                    <div className="text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Queue</p>
                        <p className="text-2xl font-black text-slate-900 leading-none">05</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Avg Lead</p>
                        <p className="text-2xl font-black text-slate-900 leading-none">14m</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Efficiency</p>
                        <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4 text-emerald-500" />
                            <p className="text-2xl font-black text-slate-900 leading-none">92%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
