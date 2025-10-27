"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.push("/booking")
      } else {
        router.push("/sign-in")
      }
    }
  }, [user, isLoading, router])

  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Restaurant Reservation System</h1>
        <p className="text-lg text-slate-600 mb-8">Redirecting...</p>
      </div>
    </main>
  )
}
