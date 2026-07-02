// import React, { useEffect, useMemo, useState } from 'react';
// import { fetchLabelers, fetchMetrics, fetchBottlenecks } from './api';
// import Filters from './components/Filters';
// import AccuracyChart from './components/AccuracyChart';
// import ProductivityChart from './components/ProductivityChart';
// import Leaderboard from './components/Leaderboard';

// type Labeler = { labeler_id: string; labeler_name: string };

// export default function App() {
//   const [project, setProject] = useState<string>('');
//   const [labelerId, setLabelerId] = useState<string>('');
//   const [minAcc, setMinAcc] = useState<number | undefined>(undefined);
//   const [start, setStart] = useState<string>('2025-01-01');
//   const [end, setEnd] = useState<string>('2025-03-31');
//   const [labelers, setLabelers] = useState<Labeler[]>([]);
//   const [metrics, setMetrics] = useState<any>(null);
//   const [bottlenecks, setBottlenecks] = useState<any[]>([]);

//   useEffect(() => {
//     fetchLabelers(project || undefined).then(setLabelers);
//   }, [project]);

//   useEffect(() => {
//     const params: Record<string, any> = { start, end, project: project || undefined, labeler_id: labelerId || undefined, min_accuracy: minAcc };
//     fetchMetrics(params).then(setMetrics);
//     fetchBottlenecks({ start, end, top: 5 }).then(setBottlenecks);
//   }, [project, labelerId, minAcc, start, end]);

//   return (
//     <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui', padding: 16, maxWidth: 1200, margin: '0 auto' }}>
//       <h1 style={{ marginBottom: 8 }}>Labeler Performance Analytics</h1>
//       <p style={{ marginTop: 0, color: '#555' }}>Interactive React + Recharts dashboard (Jan–Mar 2025)</p>

//       <Filters
//         project={project} setProject={setProject}
//         labelerId={labelerId} setLabelerId={setLabelerId} labelers={labelers}
//         minAcc={minAcc} setMinAcc={setMinAcc}
//         start={start} setStart={setStart}
//         end={end} setEnd={setEnd}
//       />

//       {metrics && (
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
//           <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 12 }}>
//             <h3 style={{ margin: '4px 0 8px' }}>Accuracy Over Time</h3>
//             <AccuracyChart data={metrics.timeseries} />
//           </div>
//           <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 12 }}>
//             <h3 style={{ margin: '4px 0 8px' }}>Productivity (Tasks) Over Time</h3>
//             <ProductivityChart data={metrics.timeseries} />
//           </div>
//         </div>
//       )}

//       {metrics && (
//         <div style={{ marginTop: 16, padding: 12, border: '1px solid #eee', borderRadius: 12 }}>
//           <h3 style={{ margin: '4px 0 8px' }}>Totals</h3>
//           <div style={{ display: 'flex', gap: 24 }}>
//             <Stat label="Avg Accuracy" value={(metrics.totals.avg_accuracy * 100).toFixed(2) + '%'} />
//             <Stat label="Total Tasks" value={metrics.totals.tasks.toLocaleString()} />
//             <Stat label="Active Labelers" value={String(metrics.totals.labeler_count)} />
//           </div>
//         </div>
//       )}

//       <div style={{ marginTop: 16, padding: 12, border: '1px solid #eee', borderRadius: 12 }}>
//         <h3 style={{ margin: '4px 0 8px' }}>Potential Bottlenecks</h3>
//         <Leaderboard rows={bottlenecks} />
//       </div>
//     </div>
//   );
// }

// function Stat({ label, value }: { label: string; value: string }) {
//   return (
//     <div>
//       <div style={{ fontSize: 12, color: '#777' }}>{label}</div>
//       <div style={{ fontSize: 22, fontWeight: 600 }}>{value}</div>
//     </div>
//   );
// }







// import React, { useEffect, useState } from 'react';
// import { fetchLabelers, fetchMetrics, fetchBottlenecks } from './api';
// import Filters from './components/Filters';
// import AccuracyChart from './components/AccuracyChart';
// import ProductivityChart from './components/ProductivityChart';
// import Leaderboard from './components/Leaderboard';

// type Labeler = { labeler_id: string; labeler_name: string };

// export default function App() {
//   const [project, setProject] = useState<string>('');
//   const [labelerId, setLabelerId] = useState<string>('');
//   const [minAcc, setMinAcc] = useState<number | undefined>(undefined);
//   const [start, setStart] = useState<string>('2025-01-01');
//   const [end, setEnd] = useState<string>('2025-03-31');
//   const [labelers, setLabelers] = useState<Labeler[]>([]);
//   const [metrics, setMetrics] = useState<any>(null);
//   const [bottlenecks, setBottlenecks] = useState<any[]>([]);
//   const [theme, setTheme] = useState<'light' | 'dark'>(() =>
//     window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
//   );

//   useEffect(() => {
//     document.documentElement.setAttribute('data-theme', theme);
//   }, [theme]);

//   useEffect(() => {
//     fetchLabelers(project || undefined).then(setLabelers);
//   }, [project]);

//   useEffect(() => {
//     const params: Record<string, any> = {
//       start, end,
//       project: project || undefined,
//       labeler_id: labelerId || undefined,
//       min_accuracy: minAcc
//     };
//     fetchMetrics(params).then(setMetrics);
//     fetchBottlenecks({ start, end, top: 5 }).then(setBottlenecks);
//   }, [project, labelerId, minAcc, start, end]);

//   return (
//     <div className="container">
//       <div className="hstack" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
//         <div>
//           <h1>Labeler Performance Analytics</h1>
//           <div className="badge">Interactive React + Recharts dashboard (Jan–Mar 2025)</div>
//         </div>
//         <button className="button" onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
//           Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
//         </button>
//       </div>

//       <div className="card" style={{ marginBottom: 16 }}>
//         <Filters
//           project={project} setProject={setProject}
//           labelerId={labelerId} setLabelerId={setLabelerId} labelers={labelers}
//           minAcc={minAcc} setMinAcc={setMinAcc}
//           start={start} setStart={setStart}
//           end={end} setEnd={setEnd}
//         />
//       </div>

//       {metrics && (
//         <div className="grid-2">
//           <div className="card">
//             <h3>Accuracy Over Time</h3>
//             <AccuracyChart data={metrics.timeseries} />
//           </div>
//           <div className="card">
//             <h3>Productivity (Tasks) Over Time</h3>
//             <ProductivityChart data={metrics.timeseries} />
//           </div>
//         </div>
//       )}

//       {metrics && (
//         <div className="card" style={{ marginTop: 16 }}>
//           <h3>Totals</h3>
//           <div className="hstack" style={{ gap: 28 }}>
//             <Stat label="Avg Accuracy" value={(metrics.totals.avg_accuracy * 100).toFixed(2) + '%'} />
//             <Stat label="Total Tasks" value={metrics.totals.tasks.toLocaleString()} />
//             <Stat label="Active Labelers" value={String(metrics.totals.labeler_count)} />
//           </div>
//         </div>
//       )}

//       <div className="card" style={{ marginTop: 16 }}>
//         <h3>Potential Bottlenecks</h3>
//         <Leaderboard rows={bottlenecks} />
//       </div>
//     </div>
//   );
// }

// function Stat({ label, value }: { label: string; value: string }) {
//   return (
//     <div>
//       <div className="stat-label">{label}</div>
//       <div className="stat-value">{value}</div>
//     </div>
//   );
// }

















import React, { useEffect, useState } from 'react';
import { fetchLabelers, fetchMetrics, fetchBottlenecks } from './api';
import Filters from './components/Filters';
import AccuracyChart from './components/AccuracyChart';
import ProductivityChart from './components/ProductivityChart';
import Leaderboard from './components/Leaderboard';

type Labeler = { labeler_id: string; labeler_name: string };

export default function App() {
  const [project, setProject] = useState<string>('');
  const [labelerId, setLabelerId] = useState<string>('');
  const [minAccPct, setMinAccPct] = useState<number | ''>(95);
  const [start, setStart] = useState<string>('2025-01-01');
  const [end, setEnd] = useState<string>('2025-03-31');

  const [labelers, setLabelers] = useState<Labeler[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [bottlenecks, setBottlenecks] = useState<any[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    fetchLabelers(project || undefined).then(setLabelers);
  }, [project]);

  useEffect(() => {
    const minAccuracy =
      minAccPct === '' ? undefined : Math.max(0, Math.min(100, Number(minAccPct))) / 100;

    const params: Record<string, any> = {
      start,
      end,
      project: project || undefined,
      labeler_id: labelerId || undefined,
      min_accuracy: minAccuracy,
    };

    fetchMetrics(params).then(setMetrics);
    fetchBottlenecks({ start, end, top: 5 }).then(setBottlenecks);
  }, [project, labelerId, minAccPct, start, end]);

  return (
    <div className="container">
      <div className="hstack" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
        <h1>Labeler Performance Analytics</h1>
        <button className="button" onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
          Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <Filters
          project={project}
          setProject={setProject}
          labelerId={labelerId}
          setLabelerId={setLabelerId}
          labelers={labelers}
          minAccPct={minAccPct}
          setMinAccPct={setMinAccPct}
          start={start}
          setStart={setStart}
          end={end}
          setEnd={setEnd}
        />
      </div>

      {metrics && (
        <div className="grid-2">
          <div className="card">
            <h3>Accuracy Over Time</h3>
            <AccuracyChart data={metrics.timeseries} />
          </div>
          <div className="card">
            <h3>Productivity (Tasks) Over Time</h3>
            <ProductivityChart data={metrics.timeseries} />
          </div>
        </div>
      )}

      {metrics && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Totals</h3>
          <div className="hstack" style={{ gap: 28 }}>
            <Stat label="Avg Accuracy" value={(metrics.totals.avg_accuracy * 100).toFixed(2) + '%'} />
            <Stat label="Total Tasks" value={metrics.totals.tasks.toLocaleString()} />
            <Stat label="Active Labelers" value={String(metrics.totals.labeler_count)} />
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: 16 }}>
        <h3>Potential Bottlenecks</h3>
        <Leaderboard rows={bottlenecks} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}
