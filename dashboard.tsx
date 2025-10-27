"use client"

import { useAuth } from "@/lib/auth-context"
import { useReservation } from "@/lib/reservation-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ReservationCard } from "@/components/reservation-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  const { user, isLoading, signOut } = useAuth()
  const { getUserReservations, cancelReservation } = useReservation()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/sign-in")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  const reservations = getUserReservations(user.id)
  const upcomingReservations = reservations.filter((res) => {
    const resDate = new Date(res.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return resDate >= today
  })

  const pastReservations = reservations.filter((res) => {
    const resDate = new Date(res.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return resDate < today
  })

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Reservations</h1>
            <p className="text-slate-600 mt-1">{user.name}</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => router.push("/booking")}>New Reservation</Button>
            <Button
              variant="ghost"
              onClick={() => {
                signOut()
                router.push("/sign-in")
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* User Info Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-slate-600">Email</p>
              <p className="font-semibold">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Phone</p>
              <p className="font-semibold">{user.phone}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Reservations</p>
              <p className="font-semibold">{reservations.length}</p>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Reservations */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Upcoming Reservations</h2>
          {upcomingReservations.length > 0 ? (
            <div className="grid gap-4">
              {upcomingReservations.map((reservation) => (
                <ReservationCard key={reservation.id} reservation={reservation} onCancel={cancelReservation} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-slate-600 mb-4">No upcoming reservations</p>
                <Button onClick={() => router.push("/booking")}>Make a Reservation</Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Past Reservations */}
        {pastReservations.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Past Reservations</h2>
            <div className="grid gap-4">
              {pastReservations.map((reservation) => (
                <ReservationCard key={reservation.id} reservation={reservation} onCancel={cancelReservation} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
