import Link from "next/link"
import { UtensilsCrossed, ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center space-y-8 border border-slate-100">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-maroon/10 rounded-2xl mb-4">
          <UtensilsCrossed className="w-10 h-10 text-brand-maroon" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Hotel MLV Grand</h1>
          <p className="text-slate-500 font-medium">Internal Management System</p>
        </div>

        <div className="pt-4">
          <Link
            href="/admin"
            className="group flex items-center justify-center w-full bg-slate-900 text-white py-4 px-6 rounded-2xl font-bold hover:bg-brand-maroon transition-all duration-300 shadow-lg shadow-slate-200"
          >
            Access Admin Panel
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <p className="text-xs text-slate-400 font-medium pt-4">
          Authorized personnel only. Please sign in with your credentials.
        </p>
      </div>
    </div>
  )
}
