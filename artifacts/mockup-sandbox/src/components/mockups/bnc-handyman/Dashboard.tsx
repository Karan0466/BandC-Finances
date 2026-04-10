import React, { useState } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  TrendingUp, DollarSign, Briefcase,
  Wrench, Hammer, Plus, Download,
  Calendar, Building2, ChevronRight, ChevronDown, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type TrxType = 'income' | 'expense';
interface Transaction {
  id: string;
  date: string;
  desc: string;
  category: string;
  amount: number;
  type: TrxType;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'TRX-1092', date: 'Today, 2:30 PM',    desc: 'Mid-Levels Condo Painting - Deposit',   category: 'Income',    amount:  25000, type: 'income' },
  { id: 'TRX-1091', date: 'Today, 10:15 AM',   desc: 'Wan Chai Hardware Supply',              category: 'Materials', amount: -3450,  type: 'expense' },
  { id: 'TRX-1090', date: 'Yesterday',          desc: 'Taikoo Shing Plumbing Repair',          category: 'Income',    amount:  1800,  type: 'income' },
  { id: 'TRX-1089', date: 'Yesterday',          desc: 'Van Fuel & Tolls (Cross Harbour)',      category: 'Transport', amount: -650,   type: 'expense' },
  { id: 'TRX-1088', date: 'Feb 26, 2025',       desc: 'Subcontractor Payout (Electrician)',    category: 'Labour',    amount: -4500,  type: 'expense' },
  { id: 'TRX-1087', date: 'Feb 25, 2025',       desc: 'Floor Polishing (Kwun Tong Office)',    category: 'Income',    amount:  12500, type: 'income' },
];

const EXPENSE_COLORS: Record<string, string> = {
  Materials: '#0f172a',
  Labour:    '#334155',
  Transport: '#64748b',
  Equipment: '#94a3b8',
  Other:     '#cbd5e1',
};

const revenueTrend = [
  { month: 'Sep', revenue: 145000, expenses: 82000 },
  { month: 'Oct', revenue: 162000, expenses: 89000 },
  { month: 'Nov', revenue: 138000, expenses: 76000 },
  { month: 'Dec', revenue: 195000, expenses: 105000 },
  { month: 'Jan', revenue: 155000, expenses: 85000 },
  { month: 'Feb', revenue: 188000, expenses: 92000 },
];

const formatHKD = (val: number) =>
  new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD', minimumFractionDigits: 0 }).format(Math.abs(val));

const INCOME_CATEGORIES = ['Income'];
const EXPENSE_CATEGORIES = ['Materials', 'Labour', 'Transport', 'Equipment', 'Other'];

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [form, setForm] = useState({
    type: 'income' as TrxType,
    desc: '',
    category: 'Income',
    amount: '',
  });
  const [error, setError] = useState('');

  // Derived totals
  const totalRevenue  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
  const netProfit     = totalRevenue - totalExpenses;
  const margin        = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

  // Expense breakdown from live transactions
  const expenseBreakdown = EXPENSE_CATEGORIES.map(name => ({
    name,
    value: transactions.filter(t => t.category === name).reduce((s, t) => s + Math.abs(t.amount), 0),
    color: EXPENSE_COLORS[name],
  })).filter(e => e.value > 0);

  function handleTypeChange(type: TrxType) {
    setForm(f => ({
      ...f,
      type,
      category: type === 'income' ? 'Income' : 'Materials',
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const amt = parseFloat(form.amount);
    if (!form.desc.trim()) return setError('Please enter a description.');
    if (isNaN(amt) || amt <= 0) return setError('Please enter a valid positive amount.');

    const newId = `TRX-${1093 + transactions.length}`;
    const now = new Date();
    const dateStr = `Today, ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;

    const newTrx: Transaction = {
      id: newId,
      date: dateStr,
      desc: form.desc.trim(),
      category: form.category,
      amount: form.type === 'income' ? amt : -amt,
      type: form.type,
    };

    setTransactions(prev => [newTrx, ...prev]);
    setForm({ type: 'income', desc: '', category: 'Income', amount: '' });
    setShowModal(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">New Transaction</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Type toggle */}
              <div>
                <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Type</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleTypeChange('income')}
                    className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                      form.type === 'income'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    + Income
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTypeChange('expense')}
                    className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                      form.type === 'expense'
                        ? 'bg-rose-50 border-rose-400 text-rose-700'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    - Expense
                  </button>
                </div>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="desc" className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Description</Label>
                <Input
                  id="desc"
                  placeholder="e.g. Happy Valley Painting Job"
                  value={form.desc}
                  onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
                  className="rounded-xl border-slate-200"
                />
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category" className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Category</Label>
                <select
                  id="category"
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {(form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Amount */}
              <div>
                <Label htmlFor="amount" className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Amount (HK$)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">HK$</span>
                  <Input
                    id="amount"
                    type="number"
                    min="1"
                    step="1"
                    placeholder="0"
                    value={form.amount}
                    onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                    className="pl-10 rounded-xl border-slate-200"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-rose-600 bg-rose-50 px-3 py-2 rounded-lg">{error}</p>}

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                >
                  Add Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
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
            <div className="w-px h-6 bg-slate-700 mx-2" />
            <Avatar className="w-8 h-8 border border-slate-700">
              <AvatarFallback className="bg-slate-800 text-slate-300 text-xs">BC</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main */}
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
            <Button
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => setShowModal(true)}
            >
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
              <div className="text-2xl font-bold text-slate-900">{formatHKD(totalRevenue)}</div>
              <p className="text-xs text-emerald-600 flex items-center mt-1 font-medium">
                <TrendingUp className="w-3 h-3 mr-1" /> This month
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Total Expenses</CardTitle>
              <DollarSign className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{formatHKD(totalExpenses)}</div>
              <p className="text-xs text-rose-500 flex items-center mt-1 font-medium">
                <TrendingUp className="w-3 h-3 mr-1" /> This month
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200 bg-slate-900 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Net Profit</CardTitle>
              <TrendingUp className="w-4 h-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${netProfit >= 0 ? 'text-white' : 'text-rose-400'}`}>
                {netProfit < 0 ? '-' : ''}{formatHKD(netProfit)}
              </div>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-emerald-400 font-medium">This month</p>
                <Badge variant="outline" className="border-slate-700 text-slate-300 text-[10px] px-1.5 py-0 h-4">
                  {margin}% MARGIN
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Transactions</CardTitle>
              <Briefcase className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{transactions.length}</div>
              <p className="text-xs text-slate-500 mt-1">
                {transactions.filter(t => t.type === 'income').length} income · {transactions.filter(t => t.type === 'expense').length} expense
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Bar Chart */}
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
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: number) => [formatHKD(value), undefined]}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                    <Bar dataKey="revenue" name="Revenue" fill="#0f172a" radius={[4, 4, 0, 0]} barSize={32} />
                    <Bar dataKey="expenses" name="Expenses" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Pie Chart */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-base text-slate-900">Expense Breakdown</CardTitle>
              <CardDescription>Current transactions</CardDescription>
            </CardHeader>
            <CardContent>
              {expenseBreakdown.length > 0 ? (
                <>
                  <div className="h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={expenseBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                          {expenseBreakdown.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => formatHKD(value)} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-2 space-y-2">
                    {expenseBreakdown.map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-slate-600">{item.name}</span>
                        </div>
                        <span className="font-medium text-slate-900">{formatHKD(item.value)}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="h-[220px] flex items-center justify-center text-slate-400 text-sm">
                  No expenses yet
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Transactions table */}
          <Card className="lg:col-span-2 shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base text-slate-900">Recent Transactions</CardTitle>
                <CardDescription>Latest income and expenses</CardDescription>
              </div>
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
                onClick={() => setShowModal(true)}
              >
                <Plus className="w-3 h-3 mr-1" /> Add
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 bg-slate-50 border-y border-slate-200 uppercase">
                    <tr>
                      <th className="px-4 py-3 font-medium">Description</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((trx) => (
                      <tr key={trx.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-medium text-slate-900">{trx.desc}</div>
                          <div className="text-xs text-slate-400">{trx.id}</div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal">
                            {trx.category}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-slate-500">{trx.date}</td>
                        <td className={`px-4 py-3 text-right font-semibold ${trx.type === 'income' ? 'text-emerald-600' : 'text-slate-700'}`}>
                          {trx.type === 'income' ? '+' : '-'}{formatHKD(trx.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Revenue by Service */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-base text-slate-900">Revenue by Service</CardTitle>
              <CardDescription>Where your money comes from</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: 'Renovation Contracts', count: '8 projects', amount: 95000, color: 'bg-blue-600', icon: <Building2 className="w-4 h-4" />, iconBg: 'bg-blue-50 text-blue-600', pct: '50%' },
                { label: 'Painting Jobs',         count: '5 projects', amount: 55000, color: 'bg-emerald-500', icon: <Wrench className="w-4 h-4" />, iconBg: 'bg-emerald-50 text-emerald-600', pct: '30%' },
                { label: 'Floor Polishing',       count: '4 projects', amount: 25000, color: 'bg-amber-500', icon: <Hammer className="w-4 h-4" />, iconBg: 'bg-amber-50 text-amber-600', pct: '13%' },
                { label: 'Repair Calls',          count: '7 jobs',     amount: 13000, color: 'bg-slate-400', icon: <Wrench className="w-4 h-4" />, iconBg: 'bg-slate-100 text-slate-600', pct: '7%' },
              ].map(s => (
                <div key={s.label}>
                  <div className="flex justify-between items-end mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded flex items-center justify-center ${s.iconBg}`}>{s.icon}</div>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{s.label}</div>
                        <div className="text-xs text-slate-500">{s.count}</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-slate-900">{formatHKD(s.amount)}</div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className={`${s.color} h-1.5 rounded-full`} style={{ width: s.pct }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
