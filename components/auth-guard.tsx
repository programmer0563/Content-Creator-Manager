"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, Lock } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  requireAuth?: boolean
  requireConnectedAccounts?: boolean
  redirectTo?: string
}

export function AuthGuard({
  children,
  requireAuth = true,
  requireConnectedAccounts = false,
  redirectTo,
}: AuthGuardProps) {
  const { user, isLoading, isAuthenticated, hasConnectedAccounts } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return

    if (requireAuth && !isAuthenticated) {
      router.push(redirectTo || "/auth")
      return
    }

    if (requireConnectedAccounts && !hasConnectedAccounts) {
      router.push("/connect-accounts")
      return
    }

    if (isAuthenticated && !user?.hasCompletedOnboarding) {
      router.push("/onboarding")
      return
    }
  }, [
    isLoading,
    isAuthenticated,
    hasConnectedAccounts,
    user,
    router,
    requireAuth,
    requireConnectedAccounts,
    redirectTo,
  ])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <Card className="glass border-0 p-8">
          <CardContent className="flex flex-col items-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (requireAuth && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <Card className="glass border-0 p-8">
          <CardContent className="flex flex-col items-center space-y-4">
            <Lock className="h-8 w-8 text-muted-foreground" />
            <p className="text-muted-foreground">Redirecting to login...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (requireConnectedAccounts && !hasConnectedAccounts) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <Card className="glass border-0 p-8">
          <CardContent className="flex flex-col items-center space-y-4">
            <Lock className="h-8 w-8 text-muted-foreground" />
            <p className="text-muted-foreground">Please connect your accounts first...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <>{children}</>
}
