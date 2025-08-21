import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface KPICardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: number
  description?: string
  className?: string
}

export function KPICard({ title, value, icon, trend, description, className }: KPICardProps) {
  return (
    <Card className={`bg-card border border-border relative overflow-hidden ${className}`}>
  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
    <CardTitle className="text-sm font-medium text-card-foreground">
      {title}
    </CardTitle>
    <div className="h-4 w-4 text-muted-foreground">{icon}</div>
  </CardHeader>

  <CardContent>
    <div className="text-2xl font-bold text-card-foreground">{value}</div>

    {trend !== undefined && (
      <div
        className={`flex items-center text-xs ${
          trend > 0
            ? "text-green-600"
            : trend < 0
            ? "text-red-600"
            : "text-muted-foreground"
        }`}
      >
        {trend > 0 ? (
          <TrendingUp className="h-3 w-3 mr-1" />
        ) : trend < 0 ? (
          <TrendingDown className="h-3 w-3 mr-1" />
        ) : null}

        {trend !== 0 && `${Math.abs(trend)}%`} {description}
      </div>
    )}
  </CardContent>

  {/* Bottom Gradient Accent */}
  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600"></div>
</Card>

  )
}