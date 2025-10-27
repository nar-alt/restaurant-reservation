"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { BookingForm } from "@/components/booking-form"
import { Button } from "@/components/ui/button"

export default function BookingPage() {
  const { user, isLoading, signOut } = useAuth()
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

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Restaurant Reservation</h1>
            <p className="text-slate-600 mt-1">Welcome, {user.name}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push("/dashboard")}>
              My Reservations
            </Button>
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

        {/* Booking Form */}
        <BookingForm />
      </div>
    </main>
  )
}
