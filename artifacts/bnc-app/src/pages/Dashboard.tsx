import React, { useState, useRef } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  TrendingUp, DollarSign, Briefcase,
  Wrench, Hammer, Plus, Download,
  Calendar, Building2, ChevronDown, X, Trash2
} from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import {
  useListTransactions,
  useCreateTransaction,
  useDeleteTransaction,
  getListTransactionsQueryKey,
} from '@workspace/api-client-react';

type TrxType = 'income' | 'expense';

const EXPENSE_COLORS: Record<string, string> = {
  Materials: '#0f172a',
  Labour:    '#334155',
  Transport: '#64748b',
  Equipment: '#94a3b8',
  Other:     '#cbd5e1',
};

const INCOME_CATEGORY_COLORS: Record<string, string> = {
  Renovation:        '#2563eb',
  Painting:          '#10b981',
  'Floor Polishing': '#f59e0b',
  Repair:            '#94a3b8',
  Other:             '#6366f1',
};

const INCOME_CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Renovation:        <Building2 className="w-4 h-4" />,
  Painting:          <Wrench className="w-4 h-4" />,
  'Floor Polishing': <Hammer className="w-4 h-4" />,
  Repair:            <Wrench className="w-4 h-4" />,
  Other:             <Wrench className="w-4 h-4" />,
};

const INCOME_CATEGORY_ICON_BG: Record<string, string> = {
  Renovation:        'bg-blue-50 text-blue-600',
  Painting:          'bg-emerald-50 text-emerald-600',
  'Floor Polishing': 'bg-amber-50 text-amber-600',
  Repair:            'bg-slate-100 text-slate-600',
  Other:             'bg-indigo-50 text-indigo-600',
};

const INCOME_CATEGORY_BAR: Record<string, string> = {
  Renovation:        'bg-blue-600',
  Painting:          'bg-emerald-500',
  'Floor Polishing': 'bg-amber-500',
  Repair:            'bg-slate-400',
  Other:             'bg-indigo-400',
};

const formatHKD = (val: number) =>
  new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD', minimumFractionDigits: 0 }).format(Math.abs(val));

const INCOME_CATEGORIES = ['Renovation', 'Painting', 'Floor Polishing', 'Repair', 'Other'];
const EXPENSE_CATEGORIES = ['Materials', 'Labour', 'Transport', 'Equipment', 'Other'];

function generateId(): string {
  return `TRX-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
}

function getMonthOptions(): { label: string; year: number; month: number }[] {
  const now = new Date();
  const options = [];
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    options.push({
      label: d.toLocaleString('default', { month: 'short', year: 'numeric' }),
      year: d.getFullYear(),
      month: d.getMonth(),
    });
  }
  return options;
}

function getLast6MonthsData(transactions: { type: string; amount: number; date: string }[]) {
  const months: Record<string, { month: string; revenue: number; expenses: number }> = {};
  const labels: string[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const label = d.toLocaleString('default', { month: 'short' });
    labels.push(key);
    months[key] = { month: label, revenue: 0, expenses: 0 };
  }
  for (const t of transactions) {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (!months[key]) continue;
    if (t.type === 'income') months[key].revenue += t.amount;
    else months[key].expenses += Math.abs(t.amount);
  }
  return labels.map(k => months[k]);
}

export default function Dashboard() {
  const queryClient = useQueryClient();
  const { data: transactions = [], isLoading } = useListTransactions({
    query: { queryKey: getListTransactionsQueryKey(), refetchInterval: 15000 },
  });
  const createMutation = useCreateTransaction({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListTransactionsQueryKey() });
      },
    },
  });
  const deleteMutation = useDeleteTransaction({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListTransactionsQueryKey() });
      },
    },
  });

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ type: 'income' as TrxType, clientName: '', desc: '', category: 'Renovation', amount: '' });
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const monthOptions = getMonthOptions();
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);
  const monthDropdownRef = useRef<HTMLDivElement>(null);

  const selectedMonth = monthOptions[selectedMonthIdx];

  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (monthDropdownRef.current && !monthDropdownRef.current.contains(e.target as Node)) {
        setShowMonthDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filteredTransactions = transactions.filter(trx => {
    const d = new Date(trx.date);
    const matchMonth = d.getFullYear() === selectedMonth.year && d.getMonth() === selectedMonth.month;
    if (!matchMonth) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return trx.description.toLowerCase().includes(q) || trx.category.toLowerCase().includes(q) || (trx.clientName ?? '').toLowerCase().includes(q);
  });

  const totalRevenue  = filteredTransactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = filteredTransactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
  const netProfit     = totalRevenue - totalExpenses;
  const margin        = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

  const expenseBreakdown = EXPENSE_CATEGORIES.map(name => ({
    name,
    value: filteredTransactions.filter(t => t.category === name).reduce((s, t) => s + Math.abs(t.amount), 0),
    color: EXPENSE_COLORS[name],
  })).filter(e => e.value > 0);

  const incomeByCategory = INCOME_CATEGORIES.map(cat => ({
    cat,
    total: filteredTransactions.filter(t => t.type === 'income' && t.category === cat).reduce((s, t) => s + t.amount, 0),
    count: filteredTransactions.filter(t => t.type === 'income' && t.category === cat).length,
  })).filter(c => c.total > 0);

  const maxIncome = incomeByCategory.reduce((m, c) => Math.max(m, c.total), 0);
  const revenueTrend = getLast6MonthsData(transactions);

  // Per-client balance — net total grouped by clientName (falls back to description)
  const clientTotals = new Map<string, number>();
  for (const trx of filteredTransactions) {
    const key = trx.clientName?.trim() || trx.description;
    const contrib = trx.type === 'income' ? trx.amount : -Math.abs(trx.amount);
    clientTotals.set(key, (clientTotals.get(key) ?? 0) + contrib);
  }
  const balanceMap = new Map<string, number>();
  for (const trx of filteredTransactions) {
    const key = trx.clientName?.trim() || trx.description;
    balanceMap.set(trx.id, clientTotals.get(key) ?? 0);
  }

  function handleTypeChange(type: TrxType) {
    setForm(f => ({ ...f, type, category: type === 'income' ? 'Renovation' : 'Materials' }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const amt = parseFloat(form.amount);
    if (!form.desc.trim()) return setError('Please enter a description.');
    if (isNaN(amt) || amt <= 0) return setError('Please enter a valid positive amount.');

    createMutation.mutate({
      data: {
        id: generateId(),
        type: form.type,
        amount: amt,
        clientName: form.clientName.trim() || undefined,
        description: form.desc.trim(),
        category: form.category,
        date: new Date().toISOString(),
      },
    }, {
      onSuccess: () => {
        setForm({ type: 'income', clientName: '', desc: '', category: 'Renovation', amount: '' });
        setShowModal(false);
      },
      onError: () => {
        setError('Failed to save transaction. Please try again.');
      },
    });
  }

  function handleDelete(id: string) {
    deleteMutation.mutate({ id });
  }

  function handleExport() {
    const header = ['ID', 'Date', 'Description', 'Category', 'Amount', 'Type'];
    const rows = transactions.map(t => [
      t.id,
      t.date,
      `"${t.description.replace(/"/g, '""')}"`,
      t.category,
      t.amount,
      t.type,
    ]);
    const csv = [header, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'bnc_transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">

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
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => handleTypeChange('income')}
                    className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${form.type === 'income' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'}`}>
                    + Income
                  </button>
                  <button type="button" onClick={() => handleTypeChange('expense')}
                    className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${form.type === 'expense' ? 'bg-rose-50 border-rose-400 text-rose-700' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'}`}>
                    - Expense
                  </button>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Client Name</label>
                <input
                  placeholder="e.g. Mr. Chan / ABC Co."
                  value={form.clientName}
                  onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Description</label>
                <input
                  placeholder="e.g. Happy Valley Painting Job"
                  value={form.desc}
                  onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Category</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {(form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">Amount (HK$)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">HK$</span>
                  <input type="number" min="1" step="1" placeholder="0"
                    value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                    className="w-full pl-10 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              {error && <p className="text-sm text-rose-600 bg-rose-50 px-3 py-2 rounded-lg">{error}</p>}
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={createMutation.isPending}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors disabled:opacity-60">
                  {createMutation.isPending ? 'Saving…' : 'Add Transaction'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <header className="bg-slate-900 text-white sticky top-0 z-10 shadow-md">
        <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-sm shadow-inner">B&C</div>
            <div>
              <h1 className="font-bold text-sm tracking-wide">B&C HANDYMAN</h1>
              <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Business Portal</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="../" className="text-slate-400 hover:text-white text-xs flex items-center gap-1 transition-colors">← Website</a>
            <div className="w-px h-6 bg-slate-700 mx-1" />
            <div className="relative" ref={monthDropdownRef}>
              <button onClick={() => setShowMonthDropdown(v => !v)}
                className="text-slate-300 text-sm flex items-center gap-2 hover:text-white transition-colors">
                <Calendar className="w-4 h-4" />
                {selectedMonth.label}
                <ChevronDown className={`w-3 h-3 transition-transform ${showMonthDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showMonthDropdown && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 min-w-[140px]">
                  {monthOptions.map((opt, idx) => (
                    <button key={opt.label} onClick={() => { setSelectedMonthIdx(idx); setShowMonthDropdown(false); }}
                      className={`block w-full text-left px-4 py-2 text-sm transition-colors ${idx === selectedMonthIdx ? 'bg-blue-600 text-white font-semibold' : 'text-slate-700 hover:bg-slate-50'}`}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 text-xs font-bold">BC</div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 lg:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Financial Overview</h2>
            <p className="text-slate-500 text-sm mt-1">Track your revenue, expenses, and profitability.</p>
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search transactions…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
            />
            <button onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
            <button onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
              <Plus className="w-4 h-4" /> New Transaction
            </button>
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12 text-slate-500">Loading transactions…</div>
        )}

        {!isLoading && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Total Revenue',  value: formatHKD(totalRevenue),  sub: selectedMonth.label, subColor: 'text-emerald-600', icon: <DollarSign className="w-4 h-4 text-slate-400" /> },
                { label: 'Total Expenses', value: formatHKD(totalExpenses), sub: selectedMonth.label, subColor: 'text-rose-500',    icon: <DollarSign className="w-4 h-4 text-slate-400" /> },
              ].map(card => (
                <div key={card.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-500">{card.label}</span>
                    {card.icon}
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{card.value}</div>
                  <p className={`text-xs mt-1 font-medium flex items-center gap-1 ${card.subColor}`}>
                    <TrendingUp className="w-3 h-3" />{card.sub}
                  </p>
                </div>
              ))}

              <div className="bg-slate-900 text-white rounded-xl border border-slate-800 shadow-sm p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-400">Net Profit</span>
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                </div>
                <div className={`text-2xl font-bold ${netProfit >= 0 ? 'text-white' : 'text-rose-400'}`}>
                  {netProfit < 0 ? '-' : ''}{formatHKD(netProfit)}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-emerald-400 font-medium">{selectedMonth.label}</p>
                  <span className="text-[10px] border border-slate-700 text-slate-300 px-1.5 py-0.5 rounded">{margin}% MARGIN</span>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-500">Transactions</span>
                  <Briefcase className="w-4 h-4 text-slate-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{filteredTransactions.length}</div>
                <p className="text-xs text-slate-500 mt-1">
                  {filteredTransactions.filter(t => t.type === 'income').length} income · {filteredTransactions.filter(t => t.type === 'expense').length} expense
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <div className="mb-1 font-semibold text-slate-900">Revenue vs Expenses</div>
                <div className="text-xs text-slate-400 mb-4">6-month trailing performance (HKD)</div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                      <Tooltip cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: number) => [formatHKD(value), undefined]} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                      <Bar dataKey="revenue" name="Revenue" fill="#0f172a" radius={[4, 4, 0, 0]} barSize={32} />
                      <Bar dataKey="expenses" name="Expenses" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={32} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <div className="mb-1 font-semibold text-slate-900">Expense Breakdown</div>
                <div className="text-xs text-slate-400 mb-4">Current transactions</div>
                {expenseBreakdown.length > 0 ? (
                  <>
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={expenseBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={2} dataKey="value">
                            {expenseBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                          </Pie>
                          <Tooltip formatter={(v: number) => formatHKD(v)} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-3 space-y-2">
                      {expenseBreakdown.map(item => (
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
                  <div className="h-[200px] flex items-center justify-center text-slate-400 text-sm">No expenses yet</div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <div>
                    <div className="font-semibold text-slate-900">Recent Transactions</div>
                    <div className="text-xs text-slate-400">Latest income and expenses</div>
                  </div>
                  <button onClick={() => setShowModal(true)}
                    className="flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">
                    <Plus className="w-3 h-3" /> Add
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 bg-slate-50 border-b border-slate-200 uppercase">
                      <tr>
                        <th className="px-6 py-3 font-medium">Description</th>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium text-right">Amount</th>
                        <th className="px-4 py-3 font-medium text-right">Client Total</th>
                        <th className="px-4 py-3 font-medium"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredTransactions.length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-6 py-8 text-center text-slate-400">No transactions for {selectedMonth.label}</td>
                        </tr>
                      )}
                      {filteredTransactions.map(trx => {
                        const bal = balanceMap.get(trx.id) ?? 0;
                        const balPositive = bal >= 0;
                        return (
                          <tr key={trx.id} className="group hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-3">
                              {trx.clientName && (
                                <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-wide mb-0.5">{trx.clientName}</div>
                              )}
                              <div className="font-medium text-slate-900">{trx.description}</div>
                              <div className="text-[11px] text-slate-400">{trx.id}</div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                                {trx.category}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                              {new Date(trx.date).toLocaleDateString('en-HK', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </td>
                            <td className={`px-4 py-3 text-right font-semibold ${trx.type === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
                              {trx.type === 'income' ? '+' : '-'}{formatHKD(trx.amount)}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${balPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}`}>
                                {balPositive ? '' : '−'}{formatHKD(Math.abs(bal))}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                onClick={() => handleDelete(trx.id)}
                                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-500 transition-all"
                                title="Delete transaction"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <div className="mb-1 font-semibold text-slate-900">Revenue by Service</div>
                <div className="text-xs text-slate-400 mb-6">Where your money comes from</div>
                {incomeByCategory.length === 0 ? (
                  <div className="flex items-center justify-center h-40 text-slate-400 text-sm">No income for {selectedMonth.label}</div>
                ) : (
                  <div className="space-y-6">
                    {incomeByCategory.map(({ cat, total, count }) => (
                      <div key={cat}>
                        <div className="flex justify-between items-end mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded flex items-center justify-center ${INCOME_CATEGORY_ICON_BG[cat] ?? 'bg-slate-100 text-slate-600'}`}>
                              {INCOME_CATEGORY_ICONS[cat]}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-slate-900">{cat}</div>
                              <div className="text-xs text-slate-500">{count} {count === 1 ? 'transaction' : 'transactions'}</div>
                            </div>
                          </div>
                          <div className="text-sm font-bold text-slate-900">{formatHKD(total)}</div>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5">
                          <div
                            className={`${INCOME_CATEGORY_BAR[cat] ?? 'bg-slate-400'} h-1.5 rounded-full transition-all`}
                            style={{ width: maxIncome > 0 ? `${Math.round((total / maxIncome) * 100)}%` : '0%' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
