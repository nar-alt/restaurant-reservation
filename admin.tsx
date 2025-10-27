"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AdminReservationsTable } from "@/components/admin-reservations-table"
import { AdminTablesOverview } from "@/components/admin-tables-overview"
import { useReservation } from "@/lib/reservation-context"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"reservations" | "tables">("reservations")
  const { reservations } = useReservation()

  const confirmedCount = reservations.filter((r) => r.status === "confirmed").length
  const cancelledCount = reservations.filter((r) => r.status === "cancelled").length

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 pt-6">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
          <p className="text-slate-600">Manage reservations and restaurant tables</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm text-slate-600">Total Reservations</p>
                <p className="text-3xl font-bold">{reservations.length}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm text-slate-600">Confirmed</p>
                <p className="text-3xl font-bold text-green-600">{confirmedCount}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm text-slate-600">Cancelled</p>
                <p className="text-3xl font-bold text-red-600">{cancelledCount}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === "reservations" ? "default" : "outline"}
            onClick={() => setActiveTab("reservations")}
          >
            All Reservations
          </Button>
          <Button variant={activeTab === "tables" ? "default" : "outline"} onClick={() => setActiveTab("tables")}>
            Tables Overview
          </Button>
        </div>

        {/* Content */}
        {activeTab === "reservations" && <AdminReservationsTable />}
        {activeTab === "tables" && <AdminTablesOverview />}
      </div>
    </main>
  )
}
