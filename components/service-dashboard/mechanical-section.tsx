import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, CheckCircle, Timer, Users, Car, TrendingUp, Calendar, UserCheck, ArrowUpRight } from "lucide-react"
import { KPICard } from "./kpi-card"
import { AdvisorTable } from "./advisor-table"
import { formatCurrency } from "./utils"

interface MechanicalSectionProps {
  displayData: any
}

export function MechanicalSection({ displayData }: MechanicalSectionProps) {
  const conversionRate = displayData?.mechanical?.bookingConversion?.conversionRate || 0;
  const isConversionGood = conversionRate >= 70;
  const isConversionAverage = conversionRate >= 40 && conversionRate < 70;
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 p-2">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Wrench className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-card-foreground">Mechanical Service</h2>
          <p className="text-sm text-muted-foreground">Performance metrics and advisor statistics</p>
        </div>
      </div>
      
      {/* RO Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Free ROs"
          value={displayData?.mechanical?.totalROsToday?.free || 0}
          icon={<CheckCircle className="h-4 w-4" />}
          trend={{ value: 12.5, isPositive: true }}
          subtitle="Today"
          className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200"
        />
        <KPICard
          title="Paid ROs"
          value={displayData?.mechanical?.totalROsToday?.paid || 0}
          icon={<Wrench className="h-4 w-4" />}
          trend={{ value: 8.3, isPositive: true }}
          subtitle="Today"
          className="bg-gradient-to-br from-green-50 to-green-100 border-green-200"
        />
        <KPICard
          title="Running Repair"
          value={displayData?.mechanical?.totalROsToday?.runningRepair || 0}
          icon={<Timer className="h-4 w-4" />}
          subtitle="In progress"
          className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200"
        />
        <KPICard
          title="Labour Value"
          value={formatCurrency(displayData?.mechanical?.totalROsToday?.labourValue || 0, true)}
          icon={<Users className="h-4 w-4" />}
          trend={{ value: 15.2, isPositive: true }}
          subtitle="Revenue"
          className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200"
        />
        <KPICard
          title="Parts Value"
          value={formatCurrency(displayData?.mechanical?.totalROsToday?.partsValue || 0, true)}
          icon={<Car className="h-4 w-4" />}
          trend={{ value: 5.7, isPositive: true }}
          subtitle="Revenue"
          className="bg-gradient-to-br from-cyan-50 to-cyan-100 border-cyan-200"
        />
      </div>

      {/* Advisor Performance & Booking Conversion */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AdvisorTable 
            advisors={displayData?.mechanical?.advisorMetrics || []} 
            title="Mechanical Advisors Performance"
            department="mechanical"
          />
        </div>
        
        <div className="space-y-6">
          <Card className="bg-card border-border shadow-sm overflow-hidden">
            <CardHeader className="pb-3 bg-muted/30">
              <div className="flex justify-between items-center">
                <CardTitle className="text-card-foreground text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Booking Conversion
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </div>
              <CardDescription>Today's booking vs walk-in performance</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-muted-foreground">Conversion Rate</div>
                    <div className={`text-3xl font-bold ${isConversionGood ? 'text-green-600' : isConversionAverage ? 'text-amber-600' : 'text-red-600'}`}>
                      {conversionRate.toFixed(1)}%
                    </div>
                  </div>
                  <div className={`p-2 rounded-full ${isConversionGood ? 'bg-green-100 text-green-600' : isConversionAverage ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'}`}>
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-blue-100 rounded">
                        <UserCheck className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm">From Bookings</span>
                    </div>
                    <span className="font-semibold">{displayData?.mechanical?.bookingConversion?.roFromBookings || 0}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-amber-100 rounded">
                        <Users className="h-4 w-4 text-amber-600" />
                      </div>
                      <span className="text-sm">Walk-ins</span>
                    </div>
                    <span className="font-semibold">{displayData?.mechanical?.bookingConversion?.roFromWalkIns || 0}</span>
                  </div>
                </div>
                
                <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Total Bookings</span>
                    <span className="font-medium">{displayData?.mechanical?.bookingConversion?.totalBookings || 0}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Additional mini stats card */}
          
        </div>
      </div>
    </div>
  )
}