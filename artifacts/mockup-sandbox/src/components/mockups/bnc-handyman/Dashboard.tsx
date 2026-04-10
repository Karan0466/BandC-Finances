import React from 'react';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, Briefcase, 
  Wrench, Car, Hammer, CircleDollarSign, Plus, Download,
  MoreVertical, Calendar, Building2, ChevronRight, ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

// Mock Data
const revenueTrend = [
  { month: 'Sep', revenue: 145000, expenses: 82000 },
  { month: 'Oct', revenue: 162000, expenses: 89000 },
  { month: 'Nov', revenue: 138000, expenses: 76000 },
  { month: 'Dec', revenue: 195000, expenses: 105000 },
  { month: 'Jan', revenue: 155000, expenses: 85000 },
  { month: 'Feb', revenue: 188000, expenses: 92000 },
];

const expenseBreakdown = [
  { name: 'Materials', value: 45000, color: '#0f172a' },
  { name: 'Labour', value: 32000, color: '#334155' },
  { name: 'Transport', value: 8500, color: '#64748b' },
  { name: 'Equipment', value: 4500, color: '#94a3b8' },
  { name: 'Other', value: 2000, color: '#cbd5e1' },
];

const recentTransactions = [
  { id: 'TRX-1092', date: 'Today, 2:30 PM', desc: 'Mid-Levels Condo Painting - Deposit', category: 'Income', amount: 25000, type: 'income' },
  { id: 'TRX-1091', date: 'Today, 10:15 AM', desc: 'Wan Chai Hardware Supply', category: 'Materials', amount: -3450, type: 'expense' },
  { id: 'TRX-1090', date: 'Yesterday', desc: 'Taikoo Shing Plumbing Repair', category: 'Income', amount: 1800, type: 'income' },
  { id: 'TRX-1089', date: 'Yesterday', desc: 'Van Fuel & Tolls (Cross Harbour)', category: 'Transport', amount: -650, type: 'expense' },
  { id: 'TRX-1088', date: 'Feb 26, 2025', desc: 'Subcontractor Payout (Electrician)', category: 'Labour', amount: -4500, type: 'expense' },
  { id: 'TRX-1087', date: 'Feb 25, 2025', desc: 'Floor Polishing (Kwun Tong Office)', category: 'Income', amount: 12500, type: 'income' },
];

const formatHKD = (val: number) => new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD', minimumFractionDigits: 0 }).format(val);

export function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <header className="bg-slate-900 text-white sticky top-0 z-10 shadow-md">
        <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-sm shadow-inner">
              B&C
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-wide">B&C HANDYMAN</h1>
              <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Business Portal</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
              <Calendar className="w-4 h-4 mr-2" />
              Feb 2025
              <ChevronDown className="w-3 h-3 ml-2" />
            </Button>
            <div className="w-px h-6 bg-slate-700 mx-2"></div>
            <Avatar className="w-8 h-8 border border-slate-700">
              <AvatarFallback className="bg-slate-800 text-slate-300 text-xs">BC</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 lg:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Financial Overview</h2>
            <p className="text-slate-500 text-sm mt-1">Track your revenue, expenses, and profitability.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-white">
              <Download className="w-4 h-4 mr-2" /> Export
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" /> New Transaction
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Total Revenue</CardTitle>
              <DollarSign className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{formatHKD(188000)}</div>
              <p className="text-xs text-emerald-600 flex items-center mt-1 font-medium">
                <TrendingUp className="w-3 h-3 mr-1" /> +21.2% from last month
              </p>
            </CardContent>
          </Card>
          
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Total Expenses</CardTitle>
              <CircleDollarSign className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{formatHKD(92000)}</div>
              <p className="text-xs text-rose-600 flex items-center mt-1 font-medium">
                <TrendingUp className="w-3 h-3 mr-1" /> +8.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200 bg-slate-900 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Net Profit</CardTitle>
              <TrendingUp className="w-4 h-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{formatHKD(96000)}</div>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-emerald-400 flex items-center font-medium">
                  <TrendingUp className="w-3 h-3 mr-1" /> +37.1%
                </p>
                <Badge variant="outline" className="border-slate-700 text-slate-300 text-[10px] px-1.5 py-0 h-4">51% MARGIN</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Jobs Completed</CardTitle>
              <Briefcase className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">24</div>
              <p className="text-xs text-slate-500 flex items-center mt-1">
                4 pending invoicing
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Main Chart */}
          <Card className="lg:col-span-2 shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-base text-slate-900">Revenue vs Expenses</CardTitle>
              <CardDescription>6-month trailing performance (HKD)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12}}
                      tickFormatter={(value) => `$${value/1000}k`}
                    />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                      formatter={(value: number) => [formatHKD(value), undefined]}
                    />
                    <Legend iconType="circle" wrapperStyle={{fontSize: '12px', paddingTop: '20px'}} />
                    <Bar dataKey="revenue" name="Revenue" fill="#0f172a" radius={[4, 4, 0, 0]} barSize={32} />
                    <Bar dataKey="expenses" name="Expenses" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Expense Breakdown */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-base text-slate-900">Expense Breakdown</CardTitle>
              <CardDescription>Current month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => formatHKD(value)}
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 space-y-2">
                {expenseBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-slate-600">{item.name}</span>
                    </div>
                    <span className="font-medium text-slate-900">{formatHKD(item.value)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Transactions */}
          <Card className="lg:col-span-2 shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base text-slate-900">Recent Transactions</CardTitle>
                <CardDescription>Latest income and expenses</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 bg-slate-50 border-y border-slate-200 uppercase">
                    <tr>
                      <th className="px-4 py-3 font-medium rounded-tl-lg">Description</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium text-right rounded-tr-lg">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTransactions.map((trx) => (
                      <tr key={trx.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-medium text-slate-900">{trx.desc}</div>
                          <div className="text-xs text-slate-500">{trx.id}</div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal hover:bg-slate-200">
                            {trx.category}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-slate-500">
                          {trx.date}
                        </td>
                        <td className={`px-4 py-3 text-right font-medium ${trx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                          {trx.type === 'income' ? '+' : ''}{formatHKD(trx.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Top Revenue Sources */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-base text-slate-900">Revenue by Service</CardTitle>
              <CardDescription>Where your money comes from</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center text-blue-600">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">Renovation Contracts</div>
                      <div className="text-xs text-slate-500">8 projects</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{formatHKD(95000)}</div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '50%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-emerald-50 flex items-center justify-center text-emerald-600">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">Painting Jobs</div>
                      <div className="text-xs text-slate-500">5 projects</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{formatHKD(55000)}</div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '30%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center text-amber-600">
                      <Hammer className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">Floor Polishing</div>
                      <div className="text-xs text-slate-500">4 projects</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{formatHKD(25000)}</div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '13%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-600">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">Repair Calls</div>
                      <div className="text-xs text-slate-500">7 jobs</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{formatHKD(13000)}</div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-slate-400 h-1.5 rounded-full" style={{ width: '7%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
