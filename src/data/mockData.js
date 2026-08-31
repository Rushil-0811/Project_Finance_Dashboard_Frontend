import dayjs from "dayjs";

export const mockSummary = {
  total_balance: { primary: "$24,563.00", secondary: "+2.4% vs last month", trend: "up" },
  monthly_income: { primary: "$6,240.00", secondary: "3 sources", trend: "up" },
  monthly_expenses: { primary: "$3,891.00", secondary: "-8.1% vs last month", trend: "down" },
  savings: { primary: "$2,349.00", secondary: "37.6%", trend: "up" },
};

export const mockBalanceTrend = {
  this_week: [
    { name: "Mon", value: 23100 },
    { name: "Tue", value: 23450 },
    { name: "Wed", value: 23200 },
    { name: "Thu", value: 23800 },
    { name: "Fri", value: 24100 },
    { name: "Sat", value: 24400 },
    { name: "Sun", value: 24563 },
  ],
  this_month: [
    { name: "Week 1", value: 21800 },
    { name: "Week 2", value: 22500 },
    { name: "Week 3", value: 23100 },
    { name: "Week 4", value: 24563 },
  ],
  this_year: [
    { name: "Jan", value: 18200 },
    { name: "Feb", value: 19100 },
    { name: "Mar", value: 18800 },
    { name: "Apr", value: 20300 },
    { name: "May", value: 21500 },
    { name: "Jun", value: 20900 },
    { name: "Jul", value: 22100 },
    { name: "Aug", value: 23400 },
    { name: "Sep", value: 22800 },
    { name: "Oct", value: 23900 },
    { name: "Nov", value: 24100 },
    { name: "Dec", value: 24563 },
  ],
};

export const mockSpendingBreakdown = {
  this_week: [
    { name: "Food & Dining", value: 320 },
    { name: "Transport", value: 140 },
    { name: "Shopping", value: 210 },
    { name: "Utilities", value: 90 },
    { name: "Health", value: 60 },
  ],
  this_month: [
    { name: "Food & Dining", value: 1240 },
    { name: "Transport", value: 580 },
    { name: "Shopping", value: 890 },
    { name: "Utilities", value: 420 },
    { name: "Health", value: 310 },
    { name: "Entertainment", value: 451 },
  ],
  this_year: [
    { name: "Food & Dining", value: 14280 },
    { name: "Transport", value: 6960 },
    { name: "Shopping", value: 10680 },
    { name: "Utilities", value: 5040 },
    { name: "Health", value: 3720 },
    { name: "Entertainment", value: 5412 },
  ],
};

export const mockTransactions = [
  { id: 1, date: "2026-04-01", description: "Salary - April", category: "Income", type: "income", amount: 5200 },
  { id: 2, date: "2026-04-01", description: "Swiggy Order", category: "Food & Dining", type: "expense", amount: -480 },
  { id: 3, date: "2026-03-31", description: "Uber Ride", category: "Transport", type: "expense", amount: -220 },
  { id: 4, date: "2026-03-30", description: "Amazon Purchase", category: "Shopping", type: "expense", amount: -1340 },
  { id: 5, date: "2026-03-29", description: "Freelance Payment", category: "Income", type: "income", amount: 800 },
  { id: 6, date: "2026-03-28", description: "Electricity Bill", category: "Utilities", type: "expense", amount: -410 },
  { id: 7, date: "2026-03-27", description: "Gym Membership", category: "Health", type: "expense", amount: -999 },
  { id: 8, date: "2026-03-26", description: "Netflix Subscription", category: "Entertainment", type: "expense", amount: -649 },
  { id: 9, date: "2026-03-25", description: "Dividend Credit", category: "Income", type: "income", amount: 240 },
  { id: 10, date: "2026-03-24", description: "Zomato Order", category: "Food & Dining", type: "expense", amount: -360 },
  { id: 11, date: "2026-03-23", description: "Ola Auto", category: "Transport", type: "expense", amount: -85 },
  { id: 12, date: "2026-03-22", description: "Pharmacy", category: "Health", type: "expense", amount: -530 },
  { id: 13, date: "2026-03-21", description: "Book Purchase", category: "Shopping", type: "expense", amount: -420 },
  { id: 14, date: "2026-03-20", description: "Internet Bill", category: "Utilities", type: "expense", amount: -799 },
  { id: 15, date: "2026-03-18", description: "Movie Tickets", category: "Entertainment", type: "expense", amount: -560 },
  { id: 16, date: "2026-03-15", description: "Salary - March", category: "Income", type: "income", amount: 5200 },
  { id: 17, date: "2026-03-12", description: "Grocery Store", category: "Food & Dining", type: "expense", amount: -1100 },
  { id: 18, date: "2026-03-10", description: "Petrol", category: "Transport", type: "expense", amount: -2200 },
  { id: 19, date: "2026-03-08", description: "Clothing - Myntra", category: "Shopping", type: "expense", amount: -2800 },
  { id: 20, date: "2026-03-05", description: "Doctor Consultation", category: "Health", type: "expense", amount: -500 },
];

export const mockInsights = {
  highestSpendingCategory: "Food & Dining",
  highestSpendingAmount: 14280,
  monthlyComparison: [
    { month: "Feb", income: 5600, expenses: 4200 },
    { month: "Mar", income: 6040, expenses: 4231 },
    { month: "Apr", income: 6240, expenses: 3891 },
  ],
  savingsRate: 37.6,
  topObservation: "Your expenses dropped by 8.1% this month. Food & Dining is your biggest spending category — consider a monthly budget cap.",
};
