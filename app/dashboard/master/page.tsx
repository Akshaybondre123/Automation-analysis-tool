"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Car,
  DollarSign,
  TrendingUp,
  Users,
  Wrench,
  BarChart3,
  Target,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Download,
  PieChartIcon,
} from "lucide-react"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { useServiceDashboard, useServiceAlerts } from "@/hooks/use-data"
import { useAuth } from "@/hooks/use-auth"
import { formatCurrency, formatNumber } from "@/components/service-dashboard/utils"
import { Skeleton } from "@/components/ui/skeleton"

// Types
interface BranchPerformanceData {
  name: string
  revenue: number
  jobs: number
  efficiency: number
  satisfaction: number
}

interface DepartmentRevenueData {
  name: string
  value: number
  color: string
}

interface CustomTooltipProps {
  active?: boolean
  payload?: any[]
  label?: string
}

interface RevenueTrendData {
  period: string
  value: number
}

// Custom Tooltip Component for Branch Performance Chart
const CustomBranchTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length > 0) {
    const data = payload[0].payload

    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 min-w-[200px]">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <h4 className="font-semibold text-gray-900 dark:text-gray-100">{label} Branch</h4>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Revenue:</span>
            <span className="font-medium text-blue-600">{formatCurrency(data.revenue, true)}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Efficiency:</span>
            <span className="font-medium text-green-600">{data.efficiency.toFixed(1)}%</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Total Jobs:</span>
            <span className="font-medium text-gray-900 dark:text-gray-100">{formatNumber(data.jobs)}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Satisfaction:</span>
            <div className="flex items-center gap-1">
              <span className="font-medium text-yellow-600">{data.satisfaction.toFixed(1)}</span>
              <span className="text-xs text-gray-500">/5</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-gray-200 dark:border-gray-600">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Performance Status</span>
            <Badge
              variant={data.efficiency >= 90 ? "default" : data.efficiency >= 80 ? "secondary" : "destructive"}
              className="text-xs"
            >
              {data.efficiency >= 90 ? "Excellent" : data.efficiency >= 80 ? "Good" : "Needs Improvement"}
            </Badge>
          </div>
        </div>
      </div>
    )
  }

  return null
}

// Department Cards Component
const DepartmentCard = ({
  title,
  icon,
  metrics,
  color,
}: {
  title: string
  icon: React.ReactNode
  metrics: { label: string; value: string | number }[]
  color: string
}) => (
  <Card className="bg-card border-border/50 shadow-none">
  <CardHeader className="pb-3">
    <CardTitle className="text-card-foreground flex items-center gap-2 text-base font-medium">
      <span className={`p-1.5 rounded-md ${color}`}>{icon}</span>
      {title}
    </CardTitle>
  </CardHeader>
  <CardContent className="space-y-3">
    {metrics.map((metric, index) => (
      <div 
        key={index} 
        className="flex justify-between items-center py-1.5 border-b border-border/30 last:border-b-0"
      >
        <span className="text-sm text-muted-foreground">{metric.label}</span>
        <span className="font-medium text-card-foreground text-sm">
          {metric.value}
        </span>
      </div>
    ))}
  </CardContent>
</Card>
)

const KPICard = ({
  title,
  value,
  description,
  icon,
  trend,
}: {
  title: string
  value: string | number
  description: string
  icon: React.ReactNode
  trend?: { value: number; isPositive: boolean }
}) => (
<Card className="bg-white border border-gray-200 relative overflow-hidden h-32"> 
  <CardContent className="p-2 h-full"> 
    <div className="flex items-start justify-between h-full">
      {/* Left Content */}
      <div className="flex flex-col justify-between flex-1">
    <h2 className="text-sm font-medium text-gray-600 -mt-5">{title}</h2>


        
        <div className="mt-5">
          <div className="text-2xl font-bold text-gray-900">{value}</div>

          <div className="flex items-center gap-1">
            <p className="text-[10px] text-gray-500">{description}</p>
            {trend && (
              <span
                className={`text-[12px] font-medium ${
                  trend.isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {trend.isPositive ? "+" : ""}
                {trend.value}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Icon */}
      <div className="text-gray-400 ml-2 -mt-5">{icon}</div>
    </div>
  </CardContent>

  {/* Bottom Gradient */}
  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600"></div>
</Card>




)

// Loading Skeleton Component
const DashboardSkeleton = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-64 mt-2" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-32" />
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-24" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-32 rounded-lg" />
      ))}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton key={i} className="h-40 rounded-lg" />
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Skeleton className="h-80 rounded-lg" />
      <Skeleton className="h-80 rounded-lg" />
    </div>

    <Skeleton className="h-80 rounded-lg" />
  </div>
)

export default function AdminDashboard() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState<"daily" | "weekly" | "monthly" | "quarterly" | "all">("daily")

  const {
    dashboardData,
    loading: dashboardLoading,
    error: dashboardError,
    refreshData,
  } = useServiceDashboard({ branch: "ALL", period: selectedPeriod as any })

  const { alerts, unreadCount } = useServiceAlerts()

  // Aggregate service data across all branches
  const serviceMetrics = useMemo(() => {
    if (!dashboardData?.branches) return null

    const branches = dashboardData.branches
    return {
      totalRevenue: branches.reduce((acc, branch) => acc + branch.branchSummary.totalRevenue, 0),
      totalJobs: branches.reduce((acc, branch) => acc + branch.branchSummary.totalJobs, 0),
      avgCustomerSatisfaction:
        branches.reduce((acc, branch) => acc + branch.branchSummary.customerSatisfaction, 0) / branches.length,
      avgEfficiency: branches.reduce((acc, branch) => acc + branch.branchSummary.efficiency, 0) / branches.length,

      // Department aggregation
      mechanical: {
        totalROs: branches.reduce(
          (acc, branch) =>
            acc +
            branch.mechanical.totalROsToday.free +
            branch.mechanical.totalROsToday.paid +
            branch.mechanical.totalROsToday.runningRepair,
          0,
        ),
        revenue: branches.reduce((acc, branch) => acc + branch.mechanical.totalROsToday.totalValue, 0),
        advisorCount: branches.reduce((acc, branch) => acc + branch.mechanical.advisorMetrics.length, 0),
      },

      bodyshop: {
        pendingCars: branches.reduce((acc, branch) => acc + branch.bodyshop.pendingCars.total, 0),
        avgTAT:
          branches.reduce((acc, branch) => acc + branch.bodyshop.turnaroundTime.averageOverall, 0) / branches.length,
        advisorCount: branches.reduce((acc, branch) => acc + branch.bodyshop.advisorPerformance.length, 0),
      },

      spares: {
        dailySales: branches.reduce((acc, branch) => acc + branch.spares.dailySales.total, 0),
        monthlyAchievement:
          branches.reduce((acc, branch) => acc + branch.spares.monthlyTarget.achievement, 0) / branches.length,
        askingRate: branches.reduce((acc, branch) => acc + branch.spares.dailyAskingRate, 0) / branches.length,
      },
    }
  }, [dashboardData])

  // Branch performance data for comparison
  const branchComparison = useMemo((): BranchPerformanceData[] => {
    if (!dashboardData?.branches) return []

    return dashboardData.branches.map((branch) => ({
      name: branch.branchName,
      revenue: branch.branchSummary.totalRevenue,
      jobs: branch.branchSummary.totalJobs,
      efficiency: branch.branchSummary.efficiency,
      satisfaction: branch.branchSummary.customerSatisfaction,
    }))
  }, [dashboardData])

  // Revenue trend data (mock for demonstration)
  const revenueTrend = useMemo(
    (): RevenueTrendData[] => [
      { period: "Jan", value: 850000 },
      { period: "Feb", value: 920000 },
      { period: "Mar", value: 780000 },
      { period: "Apr", value: 1050000 },
      { period: "May", value: 980000 },
      { period: "Jun", value: 1120000 },
    ],
    [],
  )

  // Department performance data for pie chart
  const departmentRevenue = useMemo((): DepartmentRevenueData[] => {
    if (!serviceMetrics) return []

    return [
      { name: "Mechanical", value: serviceMetrics.mechanical.revenue, color: "#3B82F6" },
      { name: "Bodyshop", value: serviceMetrics.totalRevenue * 0.3, color: "#EF4444" },
      { name: "Spares", value: serviceMetrics.spares.dailySales, color: "#10B981" },
    ]
  }, [serviceMetrics])

  const handleRefresh = async () => {
    await refreshData()
  }

  // Handle loading state
  if (dashboardLoading) {
    return (
      <AuthGuard allowedRoles={["admin"]}>
        <DashboardLayout title="Admin Dashboard">
          <DashboardSkeleton />
        </DashboardLayout>
      </AuthGuard>
    )
  }

  // Handle error state
  if (dashboardError || !dashboardData || !serviceMetrics) {
    return (
      <AuthGuard allowedRoles={["admin"]}>
        <DashboardLayout title="Admin Dashboard">
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-6">
            <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
            <h3 className="text-lg font-medium mb-2">Error loading dashboard data</h3>
            <p className="text-muted-foreground mb-4">{dashboardError || "Unknown error occurred"}</p>
            <Button onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </div>
        </DashboardLayout>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["admin"]}>
      <DashboardLayout title="Admin Dashboard">
        <div className="space-y-6">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Executive overview of service operations across all branches
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {unreadCount > 0 && (
                <Badge variant="destructive" className="animate-pulse">
                  {unreadCount} alerts
                </Badge>
              )}
              <Select value={selectedPeriod} onValueChange={(value: any) => setSelectedPeriod(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={dashboardLoading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${dashboardLoading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </div>

          {/* Executive KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Service Revenue"
              value="₹2.3L"
              description="Across all branches"
              icon={<DollarSign className="h-5 w-5" />}
              trend={{ value: 12.5, isPositive: true }}
            />

            <KPICard
              title="Total Jobs"
              value="97"
              description="Active service jobs"
              icon={<Wrench className="h-5 w-5" />}
              trend={{ value: 8.2, isPositive: true }}
            />

            <KPICard
              title="Customer Satisfaction"
              value="4.2/5"
              description="Average rating"
              icon={<CheckCircle className="h-5 w-5" />}
              trend={{ value: -2.1, isPositive: false }}
            />

            <KPICard
              title="Overall Efficiency"
              value="87.0%"
              description="Service efficiency"
              icon={<TrendingUp className="h-5 w-5" />}
            />
          </div>

          {/* Department Performance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DepartmentCard
              title="Mechanical Service"
              icon={<Wrench className="h-5 w-5" />}
              color="text-blue-600"
              metrics={[
                { label: "Total ROs", value: serviceMetrics.mechanical.totalROs },
                { label: "Revenue", value: formatCurrency(serviceMetrics.mechanical.revenue, true) },
                { label: "Advisors", value: serviceMetrics.mechanical.advisorCount },
              ]}
            />

            <DepartmentCard
              title="Bodyshop"
              icon={<Car className="h-5 w-5" />}
              color="text-red-600"
              metrics={[
                { label: "Pending Cars", value: serviceMetrics.bodyshop.pendingCars },
                { label: "Avg TAT", value: `${serviceMetrics.bodyshop.avgTAT.toFixed(1)}d` },
                { label: "Advisors", value: serviceMetrics.bodyshop.advisorCount },
              ]}
            />

            <DepartmentCard
              title="Spares"
              icon={<Target className="h-5 w-5" />}
              color="text-green-600"
              metrics={[
                { label: "Daily Sales", value: formatCurrency(serviceMetrics.spares.dailySales, true) },
                { label: "Target Achievement", value: `${serviceMetrics.spares.monthlyAchievement.toFixed(1)}%` },
                { label: "Asking Rate", value: `${serviceMetrics.spares.askingRate.toFixed(1)}%` },
              ]}
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trend */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Service Revenue Trend
                </CardTitle>
                <CardDescription>Monthly service revenue across all departments</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueTrend}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="period"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                      tickFormatter={(value) => formatCurrency(value, true)}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                        color: "hsl(var(--card-foreground))",
                      }}
                      formatter={(value: number) => [formatCurrency(value), "Revenue"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      fill="url(#revenueGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  Department Revenue Split
                </CardTitle>
                <CardDescription>Revenue contribution by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col lg:flex-row items-center gap-6">
                  <div className="flex-1">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={departmentRevenue}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={100}
                          paddingAngle={2}
                          dataKey="value"
                          strokeWidth={2}
                          stroke="#ffffff"
                        >
                          {departmentRevenue.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          }}
                          formatter={(value: number) => [formatCurrency(value), "Revenue"]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                    {departmentRevenue.map((item, index) => (
                      <div key={item.name} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                        <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                        <div className="flex-1">
                          <div className="font-medium text-sm text-gray-900">{item.name}</div>
                          <div className="text-xs text-gray-500">{formatCurrency(item.value)}</div>
                        </div>
                        <div className="text-sm font-semibold text-gray-700">
                          {((item.value / departmentRevenue.reduce((sum, d) => sum + d.value, 0)) * 100).toFixed(1)}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Executive Alerts */}
          {alerts.length > 0 && (
            <Card className="bg-card border-border border-l-4 border-l-orange-500">
              <CardHeader>
                <CardTitle className="text-card-foreground flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Executive Alerts ({unreadCount} unread)
                </CardTitle>
                <CardDescription>High-priority service alerts requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.slice(0, 5).map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 rounded-lg border-l-4 ${
                        alert.priority === "high"
                          ? "border-l-red-500 bg-red-50/50"
                          : alert.priority === "medium"
                            ? "border-l-yellow-500 bg-yellow-50/50"
                            : "border-l-blue-500 bg-blue-50/50"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-card-foreground">{alert.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{alert.action}</p>
                          {alert.branch && (
                            <Badge variant="outline" className="mt-2 text-xs">
                              {alert.branch}
                            </Badge>
                          )}
                        </div>
                        <Badge
                          variant={
                            alert.priority === "high"
                              ? "destructive"
                              : alert.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {alert.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Executive Actions</CardTitle>
              <CardDescription>Quick access to administrative functions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-16 flex-col bg-transparent">
                  <DollarSign className="h-6 w-6 mb-2" />
                  <span className="text-sm">Financial Report</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col bg-transparent">
                  <Users className="h-6 w-6 mb-2" />
                  <span className="text-sm">Performance Review</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col bg-transparent">
                  <Target className="h-6 w-6 mb-2" />
                  <span className="text-sm">Set Targets</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col bg-transparent">
                  <BarChart3 className="h-6 w-6 mb-2" />
                  <span className="text-sm">Analytics</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
