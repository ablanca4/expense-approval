import { StatusCard } from './features/status/StatusCard';

export function App() {
  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <h1 className="text-3xl font-semibold text-slate-900">Expense Approval</h1>
      <p className="mt-2 text-slate-600">Submit expenses, get them approved, get paid back.</p>
      <StatusCard />
    </main>
  );
}
