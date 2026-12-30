import { useSystemStatus } from './use-system-status';

export function StatusCard() {
  const { data, isPending, isError } = useSystemStatus();

  return (
    <section
      aria-labelledby="status-heading"
      className="mt-8 rounded-lg border border-slate-200 p-6"
    >
      <h2 id="status-heading" className="text-lg font-medium text-slate-900">
        System status
      </h2>
      <div className="mt-2 text-slate-700">
        {isPending && <p>Checking…</p>}
        {isError && <p role="alert">Could not reach the API.</p>}
        {data && <p>Database: {data.database}</p>}
      </div>
    </section>
  );
}
