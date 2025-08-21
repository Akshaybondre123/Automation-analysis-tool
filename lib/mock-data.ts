export interface DealershipMetrics {
  sales: {
    totalRevenue: number;
    revenueChange: number;
    target: number;
    unitsTotal: number;
    unitsChange: number;
    avgDealValue: number;
    avgDealChange: number;
    topModel: string;
    topModelSales: number;
  };
  service: {
    totalRevenue: number;
    revenueChange: number;
    target: number;
    jobsCompleted: number;
    jobsChange: number;
    avgJobValue: number;
    avgJobValueChange: number;
    customerSatisfaction: number;
    satisfactionChange: number;
  };
  insurance: {
    totalRevenue: number;
    revenueChange: number;
    target: number;
    policiesTotal: number;
    policiesChange: number;
    renewalRate: number;
    renewalChange: number;
    avgPremium: number;
    premiumChange: number;
  };
}

export const mockMetrics: DealershipMetrics = {
  sales: {
    totalRevenue: 12500000,
    revenueChange: 12.5,
    target: 14000000,
    unitsTotal: 45,
    unitsChange: 8.2,
    avgDealValue: 277777,
    avgDealChange: 3.8,
    topModel: "Hyundai Creta",
    topModelSales: 18,
  },
  service: {
    totalRevenue: 850000,
    revenueChange: -3.2,
    target: 900000,
    jobsCompleted: 234,
    jobsChange: 5.1,
    avgJobValue: 3632,
    avgJobValueChange: -8.5,
    customerSatisfaction: 4.2,
    satisfactionChange: 0.3,
  },
  insurance: {
    totalRevenue: 320000,
    revenueChange: 18.7,
    target: 350000,
    policiesTotal: 89,
    policiesChange: 15.3,
    renewalRate: 78.5,
    renewalChange: 5.2,
    avgPremium: 3595,
    premiumChange: 2.8,
  },
};

export const monthlyRevenueData = [
  { month: "Jul", sales: 9800000, service: 720000, insurance: 280000 },
  { month: "Aug", sales: 11000000, service: 780000, insurance: 290000 },
  { month: "Sep", sales: 12500000, service: 850000, insurance: 320000 },
  { month: "Oct", sales: 11800000, service: 820000, insurance: 310000 },
  { month: "Nov", sales: 13500000, service: 890000, insurance: 340000 },
  { month: "Dec", sales: 14200000, service: 920000, insurance: 360000 },
];

export const salesByModel = [
  { model: "Creta", units: 18, revenue: 5400000, color: "#3b82f6" },
  { model: "Venue", units: 12, revenue: 2400000, color: "#f59e0b" },
  { model: "i20", units: 8, revenue: 1600000, color: "#84cc16" },
  { model: "Verna", units: 5, revenue: 1250000, color: "#ef4444" },
  { model: "Alcazar", units: 2, revenue: 800000, color: "#8b5cf6" },
];

export const serviceAdvisors = [
  {
    id: 1,
    name: "Rajesh Kumar",
    jobs: 45,
    revenue: 180000,
    rating: 4.8,
    efficiency: 92,
    specialization: "Engine & Transmission",
    experience: "8 years",
    avatar: "/indian-male-professional.png",
  },
  {
    id: 2,
    name: "Priya Sharma",
    jobs: 38,
    revenue: 165000,
    rating: 4.6,
    efficiency: 88,
    specialization: "Electrical & AC",
    experience: "6 years",
    avatar: "/indian-female-professional.png",
  },
  {
    id: 3,
    name: "Amit Singh",
    jobs: 42,
    revenue: 175000,
    rating: 4.7,
    efficiency: 90,
    specialization: "Body & Paint",
    experience: "10 years",
    avatar: "/indian-professional-beard.png",
  },
  {
    id: 4,
    name: "Neha Patel",
    jobs: 35,
    revenue: 145000,
    rating: 4.5,
    efficiency: 85,
    specialization: "General Service",
    experience: "4 years",
    avatar: "/indian-female-professional-glasses.png",
  },
];

export const recentServiceJobs = [
  {
    id: "SVC-2024-001",
    customer: "Rohit Mehta",
    phone: "+91 98765 43210",
    vehicle: "Hyundai Creta 2023",
    regNo: "MH 01 AB 1234",
    service: "Regular Service + Oil Change",
    status: "completed",
    amount: 4500,
    advisor: "Rajesh Kumar",
    startTime: "09:30 AM",
    completedTime: "11:45 AM",
    nextService: "2024-06-15",
  },
  {
    id: "SVC-2024-002",
    customer: "Anjali Gupta",
    phone: "+91 87654 32109",
    vehicle: "Hyundai i20 2022",
    regNo: "DL 08 CD 5678",
    service: "AC Repair + Compressor Replacement",
    status: "in-progress",
    amount: 8200,
    advisor: "Priya Sharma",
    startTime: "10:15 AM",
    estimatedCompletion: "02:30 PM",
    progress: 65,
  },
  {
    id: "SVC-2024-003",
    customer: "Vikram Joshi",
    phone: "+91 76543 21098",
    vehicle: "Hyundai Venue 2021",
    regNo: "KA 03 EF 9012",
    service: "Body Work + Dent Removal",
    status: "pending",
    amount: 15000,
    advisor: "Amit Singh",
    scheduledTime: "02:00 PM",
    estimatedDuration: "4 hours",
  },
  {
    id: "SVC-2024-004",
    customer: "Sunita Rao",
    phone: "+91 65432 10987",
    vehicle: "Hyundai Verna 2023",
    regNo: "TN 09 GH 3456",
    service: "Brake Service + Pad Replacement",
    status: "completed",
    amount: 6800,
    advisor: "Neha Patel",
    startTime: "08:00 AM",
    completedTime: "10:30 AM",
    nextService: "2024-09-15",
  },
];

export const insurancePolicies = [
  {
    id: "INS-2024-001",
    customer: "Arjun Reddy",
    vehicle: "Hyundai Creta 2024",
    policyType: "Comprehensive",
    premium: 4500,
    status: "active",
    expiryDate: "2025-03-15",
    advisor: "Kavita Jain",
  },
  {
    id: "INS-2024-002",
    customer: "Meera Nair",
    vehicle: "Hyundai i20 2023",
    policyType: "Third Party",
    premium: 2800,
    status: "renewal-due",
    expiryDate: "2024-01-20",
    advisor: "Ravi Kumar",
  },
];

export const departmentTargets = [
  { name: "Sales", current: 89.3, target: 100, label: "Monthly Target" },
  { name: "Service", current: 94.4, target: 100, label: "Revenue Target" },
  { name: "Insurance", current: 91.4, target: 100, label: "Policy Target" },
];

export const customerFeedback = [
  {
    id: 1,
    customer: "Rohit Mehta",
    rating: 5,
    comment: "Excellent service! Quick and professional work.",
    service: "Regular Service",
    date: "2024-01-10",
  },
  {
    id: 2,
    customer: "Anjali Gupta",
    rating: 4,
    comment: "Good service, but took longer than expected.",
    service: "AC Repair",
    date: "2024-01-09",
  },
  {
    id: 3,
    customer: "Vikram Joshi",
    rating: 5,
    comment: "Amazing body work! Car looks brand new.",
    service: "Body Work",
    date: "2024-01-08",
  },
];

export const customerSatisfactionData = [
  { name: "Excellent", value: 45, color: "#22c55e" },
  { name: "Good", value: 35, color: "#3b82f6" },
  { name: "Average", value: 15, color: "#f59e0b" },
  { name: "Poor", value: 5, color: "#ef4444" },
];

export const businessAlerts: Array<{
  type: "warning" | "success" | "info";
  message: string;
  action: string;
  priority: "high" | "medium" | "low";
}> = [
  {
    type: "warning",
    message:
      "Service department is approaching monthly target with 5 days remaining",
    action: "Focus on high-value services and upselling accessories",
    priority: "medium",
  },
  {
    type: "success",
    message: "Insurance renewals are 18% above target this month",
    action: "Continue current renewal strategies and expand to new customers",
    priority: "low",
  },
  {
    type: "info",
    message: "Hyundai Creta inventory is running low (8 units remaining)",
    action: "Place urgent order for popular variants and colors",
    priority: "high",
  },
  {
    type: "warning",
    message: "Customer satisfaction in bodyshop services dropped to 4.1/5",
    action: "Review bodyshop processes and provide additional training",
    priority: "medium",
  },
];

export const departmentData = {
  workshop: {
    revenue: 450000,
    revenuePercentage: 75,
    jobs: 156,
    avgTime: 2.5,
  },
  bodyshop: {
    revenue: 280000,
    revenuePercentage: 60,
    jobs: 45,
    avgTime: 8.5,
  },
  accessories: {
    revenue: 120000,
    revenuePercentage: 85,
    jobs: 33,
    avgTime: 1.2,
  },
};

export const dailyJobsData = [
  { day: "Mon", completed: 45, pending: 12, cancelled: 3 },
  { day: "Tue", completed: 52, pending: 8, cancelled: 2 },
  { day: "Wed", completed: 38, pending: 15, cancelled: 4 },
  { day: "Thu", completed: 48, pending: 10, cancelled: 1 },
  { day: "Fri", completed: 55, pending: 6, cancelled: 2 },
  { day: "Sat", completed: 42, pending: 18, cancelled: 5 },
  { day: "Sun", completed: 28, pending: 22, cancelled: 3 },
];

export const serviceTypeDistribution = [
  { name: "Regular Service", value: 35, color: "#3b82f6" },
  { name: "Repairs", value: 28, color: "#f59e0b" },
  { name: "Body Work", value: 20, color: "#84cc16" },
  { name: "Accessories", value: 17, color: "#ef4444" },
];

export interface ExtendedDealershipMetrics extends DealershipMetrics {
  customerSatisfaction: Array<{ name: string; value: number; color: string }>;
  alerts: Array<{
    type: "warning" | "success" | "info";
    message: string;
    action: string;
    priority: "high" | "medium" | "low";
  }>;
  department: typeof departmentData;
  dailyJobsData: typeof dailyJobsData;
  serviceTypeDistribution: typeof serviceTypeDistribution;
}

export const extendedMockMetrics: ExtendedDealershipMetrics = {
  ...mockMetrics,
  customerSatisfaction: customerSatisfactionData,
  alerts: businessAlerts,
  department: departmentData,
  dailyJobsData: dailyJobsData,
  serviceTypeDistribution: serviceTypeDistribution,
};

// ===== NEW SERVICE DASHBOARD MOCK DATA =====

import {
  BranchMetrics,
  MechanicalServiceMetrics,
  BodyshopMetrics,
  SparesMetrics,
  ServiceDashboardData,
  ServiceAlert,
  GDMSROData,
  AdvisorDailyMetrics,
  BodyshopAdvisorMetrics,
} from "@/lib/types";

// Service Advisors with enhanced data for Service Dashboard
export const mechanicalServiceAdvisors: AdvisorDailyMetrics[] = [
  {
    advisorId: 1,
    advisorName: "Rajesh Kumar",
    roCount: 12,
    labourAmount: 18500,
    partsAmount: 12200,
    avgLabourPerRO: 1542,
    askingRate: 85.5,
    dailyTrend: "up",
    efficiency: 92,
  },
  {
    advisorId: 2,
    advisorName: "Priya Sharma",
    roCount: 8,
    labourAmount: 14200,
    partsAmount: 9800,
    avgLabourPerRO: 1775,
    askingRate: 78.2,
    dailyTrend: "down",
    efficiency: 88,
  },
  {
    advisorId: 3,
    advisorName: "Amit Singh",
    roCount: 10,
    labourAmount: 16800,
    partsAmount: 11500,
    avgLabourPerRO: 1680,
    askingRate: 82.1,
    dailyTrend: "up",
    efficiency: 90,
  },
  {
    advisorId: 4,
    advisorName: "Neha Patel",
    roCount: 6,
    labourAmount: 9200,
    partsAmount: 6800,
    avgLabourPerRO: 1533,
    askingRate: 72.8,
    dailyTrend: "neutral",
    efficiency: 85,
  },
];

export const bodyshopAdvisors: BodyshopAdvisorMetrics[] = [
  {
    advisorId: 5,
    advisorName: "Suresh Reddy",
    roCount: 4,
    labourAmount: 25000,
    partsAmount: 18000,
    efficiency: 88,
    avgTAT: 6.2,
    specialization: "Major",
  },
  {
    advisorId: 6,
    advisorName: "Kavita Joshi",
    roCount: 7,
    labourAmount: 15500,
    partsAmount: 8500,
    efficiency: 92,
    avgTAT: 3.8,
    specialization: "Medium",
  },
  {
    advisorId: 7,
    advisorName: "Ravi Nair",
    roCount: 12,
    labourAmount: 8200,
    partsAmount: 3200,
    efficiency: 85,
    avgTAT: 1.5,
    specialization: "Minor",
  },
];

// Mock data for Palanpur branch (Main Showroom)
export const palanpurBranchData: BranchMetrics = {
  branchName: "Palanpur",
  mechanical: {
    totalROsToday: {
      free: 8,
      paid: 18,
      runningRepair: 4,
      labourValue: 58700,
      partsValue: 40300,
      totalValue: 99000,
    },
    advisorMetrics: mechanicalServiceAdvisors,
    bookingConversion: {
      totalBookings: 25,
      roFromBookings: 20,
      roFromWalkIns: 10,
      conversionRate: 80.0,
      trend: {
        bookings: 5,
        conversions: 3,
      },
    },
    dailyTrends: [
      { date: "2024-01-01", roCount: 28, revenue: 95000 },
      { date: "2024-01-02", roCount: 32, revenue: 102000 },
      { date: "2024-01-03", roCount: 25, revenue: 88000 },
      { date: "2024-01-04", roCount: 30, revenue: 99000 },
    ],
  },
  bodyshop: {
    turnaroundTime: {
      major: 8.5,
      medium: 4.2,
      minor: 1.8,
      averageOverall: 4.8,
    },
    pendingCars: {
      major: 6,
      medium: 12,
      minor: 8,
      total: 26,
    },
    pendingReasons: {
      parts: 10,
      insurance: 8,
      customer: 6,
      technical: 2,
    },
    advisorPerformance: bodyshopAdvisors,
    workloadDistribution: {
      major: 25,
      medium: 45,
      minor: 30,
    },
    monthlyTargets: {
      tatTarget: 5.0,
      currentTAT: 4.8,
      completionRate: 92.5,
    },
  },
  spares: {
    dailySales: {
      accessories: 15500,
      spares: 8200,
      total: 23700,
      margin: 28.5,
    },
    monthlyTarget: {
      current: 485000,
      target: 550000,
      achievement: 88.2,
      remainingDays: 12,
      dailyRequired: 5417,
    },
    dailyAskingRate: 78.5,
    topSellingItems: [
      { name: "Engine Oil (5W-30)", quantity: 24, revenue: 4800 },
      { name: "Brake Pads Set", quantity: 8, revenue: 3200 },
      { name: "Air Filter", quantity: 15, revenue: 2250 },
      { name: "Seat Covers", quantity: 6, revenue: 1800 },
    ],
    categoryBreakdown: [
      { category: "Engine Parts", sales: 8500, percentage: 35.9 },
      { category: "Body Parts", sales: 6200, percentage: 26.2 },
      { category: "Electrical", sales: 4200, percentage: 17.7 },
      { category: "Accessories", sales: 4800, percentage: 20.2 },
    ],
  },
  branchSummary: {
    totalRevenue: 122700,
    totalJobs: 53,
    customerSatisfaction: 4.3,
    efficiency: 89.2,
  },
};

// Mock data for Deesa RSO branch
export const deesaBranchData: BranchMetrics = {
  branchName: "Deesa",
  mechanical: {
    totalROsToday: {
      free: 3,
      paid: 8,
      runningRepair: 2,
      labourValue: 22500,
      partsValue: 15800,
      totalValue: 38300,
    },
    advisorMetrics: [
      {
        advisorId: 8,
        advisorName: "Mahesh Patel",
        roCount: 7,
        labourAmount: 12500,
        partsAmount: 8900,
        avgLabourPerRO: 1786,
        askingRate: 82.1,
        dailyTrend: "up",
        efficiency: 86,
      },
      {
        advisorId: 9,
        advisorName: "Pooja Modi",
        roCount: 6,
        labourAmount: 10000,
        partsAmount: 6900,
        avgLabourPerRO: 1667,
        askingRate: 75.5,
        dailyTrend: "neutral",
        efficiency: 83,
      },
    ],
    bookingConversion: {
      totalBookings: 12,
      roFromBookings: 8,
      roFromWalkIns: 5,
      conversionRate: 66.7,
      trend: {
        bookings: 2,
        conversions: 1,
      },
    },
    dailyTrends: [
      { date: "2024-01-01", roCount: 11, revenue: 35000 },
      { date: "2024-01-02", roCount: 14, revenue: 41000 },
      { date: "2024-01-03", roCount: 9, revenue: 32000 },
      { date: "2024-01-04", roCount: 13, revenue: 38300 },
    ],
  },
  bodyshop: {
    turnaroundTime: {
      major: 9.2,
      medium: 4.8,
      minor: 2.1,
      averageOverall: 5.4,
    },
    pendingCars: {
      major: 2,
      medium: 5,
      minor: 3,
      total: 10,
    },
    pendingReasons: {
      parts: 4,
      insurance: 3,
      customer: 2,
      technical: 1,
    },
    advisorPerformance: [
      {
        advisorId: 10,
        advisorName: "Kiran Dave",
        roCount: 3,
        labourAmount: 18000,
        partsAmount: 12000,
        efficiency: 82,
        avgTAT: 7.5,
        specialization: "All",
      },
    ],
    workloadDistribution: {
      major: 20,
      medium: 50,
      minor: 30,
    },
    monthlyTargets: {
      tatTarget: 6.0,
      currentTAT: 5.4,
      completionRate: 85.0,
    },
  },
  spares: {
    dailySales: {
      accessories: 6500,
      spares: 3200,
      total: 9700,
      margin: 26.8,
    },
    monthlyTarget: {
      current: 195000,
      target: 230000,
      achievement: 84.8,
      remainingDays: 12,
      dailyRequired: 2917,
    },
    dailyAskingRate: 72.3,
    topSellingItems: [
      { name: "Engine Oil (5W-30)", quantity: 8, revenue: 1600 },
      { name: "Windshield Wipers", quantity: 12, revenue: 1200 },
      { name: "Coolant", quantity: 6, revenue: 900 },
    ],
    categoryBreakdown: [
      { category: "Engine Parts", sales: 3200, percentage: 33.0 },
      { category: "Body Parts", sales: 2800, percentage: 28.9 },
      { category: "Electrical", sales: 1500, percentage: 15.5 },
      { category: "Accessories", sales: 2200, percentage: 22.6 },
    ],
  },
  branchSummary: {
    totalRevenue: 48000,
    totalJobs: 23,
    customerSatisfaction: 4.1,
    efficiency: 84.2,
  },
};

// Mock data for Patan branch
export const patanBranchData: BranchMetrics = {
  branchName: "Patan",
  mechanical: {
    totalROsToday: {
      free: 4,
      paid: 10,
      runningRepair: 2,
      labourValue: 28500,
      partsValue: 18200,
      totalValue: 46700,
    },
    advisorMetrics: [
      {
        advisorId: 11,
        advisorName: "Dinesh Shah",
        roCount: 8,
        labourAmount: 16000,
        partsAmount: 10500,
        avgLabourPerRO: 2000,
        askingRate: 79.2,
        dailyTrend: "up",
        efficiency: 88,
      },
      {
        advisorId: 12,
        advisorName: "Smita Rani",
        roCount: 8,
        labourAmount: 12500,
        partsAmount: 7700,
        avgLabourPerRO: 1563,
        askingRate: 76.8,
        dailyTrend: "neutral",
        efficiency: 85,
      },
      {
        advisorId: 12,
        advisorName: "Akshay Bondre",
        roCount: 8,
        labourAmount: 12500,
        partsAmount: 7700,
        avgLabourPerRO: 1563,
        askingRate: 76.8,
        dailyTrend: "neutral",
        efficiency: 85,
      },
      {
        advisorId: 12,
        advisorName: "Hritik Goyal",
        roCount: 8,
        labourAmount: 12500,
        partsAmount: 7700,
        avgLabourPerRO: 1563,
        askingRate: 76.8,
        dailyTrend: "neutral",
        efficiency: 85,
      },
    ],
    bookingConversion: {
      totalBookings: 18,
      roFromBookings: 12,
      roFromWalkIns: 4,
      conversionRate: 66.7,
      trend: {
        bookings: 3,
        conversions: 2,
      },
    },
    dailyTrends: [
      { date: "2024-01-01", roCount: 14, revenue: 42000 },
      { date: "2024-01-02", roCount: 17, revenue: 48500 },
      { date: "2024-01-03", roCount: 12, revenue: 39000 },
      { date: "2024-01-04", roCount: 16, revenue: 46700 },
    ],
  },
  bodyshop: {
    turnaroundTime: {
      major: 8.8,
      medium: 4.5,
      minor: 1.9,
      averageOverall: 5.1,
    },
    pendingCars: {
      major: 3,
      medium: 7,
      minor: 5,
      total: 15,
    },
    pendingReasons: {
      parts: 6,
      insurance: 5,
      customer: 3,
      technical: 1,
    },
    advisorPerformance: [
      {
        advisorId: 13,
        advisorName: "Rakesh Jain",
        roCount: 5,
        labourAmount: 22000,
        partsAmount: 14500,
        efficiency: 89,
        avgTAT: 6.2,
        specialization: "All",
      },
    ],
    workloadDistribution: {
      major: 30,
      medium: 40,
      minor: 30,
    },
    monthlyTargets: {
      tatTarget: 5.5,
      currentTAT: 5.1,
      completionRate: 88.5,
    },
  },
  spares: {
    dailySales: {
      accessories: 8200,
      spares: 4500,
      total: 12700,
      margin: 27.5,
    },
    monthlyTarget: {
      current: 255000,
      target: 290000,
      achievement: 87.9,
      remainingDays: 12,
      dailyRequired: 2917,
    },
    dailyAskingRate: 75.8,
    topSellingItems: [
      { name: "Brake Fluid", quantity: 10, revenue: 1500 },
      { name: "Car Mats", quantity: 8, revenue: 2400 },
      { name: "Air Freshener", quantity: 20, revenue: 1000 },
    ],
    categoryBreakdown: [
      { category: "Engine Parts", sales: 4200, percentage: 33.1 },
      { category: "Body Parts", sales: 3800, percentage: 29.9 },
      { category: "Electrical", sales: 1900, percentage: 15.0 },
      { category: "Accessories", sales: 2800, percentage: 22.0 },
    ],
  },
  branchSummary: {
    totalRevenue: 59400,
    totalJobs: 21,
    customerSatisfaction: 4.2,
    efficiency: 87.5,
  },
};

// Service Dashboard Alerts
export const serviceAlerts: ServiceAlert[] = [
  {
    id: "SA-001",
    type: "target",
    priority: "high",
    message: "Deesa branch spares sales below target",
    action: "Focus on accessories upselling and inventory promotion",
    timestamp: new Date("2024-01-04T10:30:00"),
    isRead: false,
    department: "spares",
    branch: "Deesa",
    metric: "monthly_target",
    threshold: 90,
    currentValue: 84.8,
  },
  {
    id: "SA-002",
    type: "performance",
    priority: "medium",
    message: "Bodyshop TAT exceeding target at Deesa",
    action: "Review workflow and provide additional support",
    timestamp: new Date("2024-01-04T09:15:00"),
    isRead: false,
    department: "bodyshop",
    branch: "Deesa",
    metric: "turnaround_time",
    threshold: 5.0,
    currentValue: 5.4,
  },
  {
    id: "SA-003",
    type: "efficiency",
    priority: "low",
    message: "Overall service efficiency dropped slightly",
    action: "Monitor advisor performance and provide training",
    timestamp: new Date("2024-01-04T08:45:00"),
    isRead: true,
    department: "mechanical",
    metric: "efficiency",
    threshold: 90,
    currentValue: 87.3,
  },
];

// Consolidated Service Dashboard Data
export const mockServiceDashboardData: ServiceDashboardData = {
  selectedBranch: "ALL",
  selectedPeriod: "daily",
  lastUpdated: new Date(),
  branches: [palanpurBranchData, deesaBranchData, patanBranchData],
  consolidated: {
    totalRevenue: 230100, // Sum of all branches
    totalJobs: 97, // Sum of all jobs
    avgCustomerSatisfaction: 4.2,
    avgEfficiency: 86.9,
    topPerformingBranch: "Palanpur",
    alerts: serviceAlerts.filter((alert) => !alert.isRead),
  },
};

// Mock GDMS Data (for future integration)
export const mockGDMSData: GDMSROData[] = [
  {
    roNumber: "RO-PAL-001",
    date: new Date("2024-01-04"),
    customerName: "Rohit Mehta",
    vehicleModel: "Creta 2023",
    advisorName: "Rajesh Kumar",
    labourAmount: 2500,
    partsAmount: 1800,
    totalAmount: 4300,
    status: "closed",
    jobType: "paid",
    branch: "Palanpur",
  },
  {
    roNumber: "RO-DEE-001",
    date: new Date("2024-01-04"),
    customerName: "Mahesh Patel",
    vehicleModel: "i20 2022",
    advisorName: "Mahesh Patel",
    labourAmount: 1500,
    partsAmount: 900,
    totalAmount: 2400,
    status: "open",
    jobType: "paid",
    branch: "Deesa",
  },
  {
    roNumber: "RO-PAT-001",
    date: new Date("2024-01-04"),
    customerName: "Anjali Shah",
    vehicleModel: "Venue 2023",
    advisorName: "Dinesh Shah",
    labourAmount: 3200,
    partsAmount: 2100,
    totalAmount: 5300,
    status: "closed",
    jobType: "paid",
    branch: "Patan",
  },
];
