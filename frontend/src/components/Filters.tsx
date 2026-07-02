// import React from 'react';

// const PROJECTS = ['Vision QA', 'OCR Fixes', 'Chat Moderation', 'Audio Tagging'];

// export default function Filters(props: any) {
//   const { project, setProject, labelers, labelerId, setLabelerId, minAcc, setMinAcc, start, setStart, end, setEnd } = props;
//   return (
//     <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, border: '1px solid #eee', padding: 12, borderRadius: 12 }}>
//       <div>
//         <div style={{ fontSize: 12, color: '#777' }}>Project</div>
//         <select value={project} onChange={e => setProject(e.target.value)} style={{ width: '100%' }}>
//           <option value="">All</option>
//           {PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
//         </select>
//       </div>
//       <div>
//         <div style={{ fontSize: 12, color: '#777' }}>Labeler</div>
//         <select value={labelerId} onChange={e => setLabelerId(e.target.value)} style={{ width: '100%' }}>
//           <option value="">All</option>
//           {labelers.map((l: any) => <option key={l.labeler_id} value={l.labeler_id}>{l.labeler_name}</option>)}
//         </select>
//       </div>
//       <div>
//         <div style={{ fontSize: 12, color: '#777' }}>Min Accuracy</div>
//         <input type="number" step="0.01" min="0" max="1" value={minAcc ?? ''} onChange={(e) => setMinAcc(e.target.value === '' ? undefined : Number(e.target.value))} style={{ width: '100%' }} />
//       </div>
//       <div>
//         <div style={{ fontSize: 12, color: '#777' }}>Start</div>
//         <input type="date" value={start} onChange={e => setStart(e.target.value)} style={{ width: '100%' }} />
//       </div>
//       <div>
//         <div style={{ fontSize: 12, color: '#777' }}>End</div>
//         <input type="date" value={end} onChange={e => setEnd(e.target.value)} style={{ width: '100%' }} />
//       </div>
//       <div>
//         <div style={{ fontSize: 12, color: '#777' }}>Tips</div>
//         <div style={{ fontSize: 12, color: '#555' }}>Use filters to narrow down trends and find bottlenecks quickly.</div>
//       </div>
//     </div>
//   );
// }


















// import React from 'react';

// const PROJECTS = ['Vision QA', 'OCR Fixes', 'Chat Moderation', 'Audio Tagging'];

// export default function Filters(props: any) {
//   const { project, setProject, labelers, labelerId, setLabelerId, minAcc, setMinAcc, start, setStart, end, setEnd } = props;
//   return (
//     <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
//       <div>
//         <div className="label">Project</div>
//         <select value={project} onChange={e => setProject(e.target.value)}>
//           <option value="">All</option>
//           {PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
//         </select>
//       </div>
//       <div>
//         <div className="label">Labeler</div>
//         <select value={labelerId} onChange={e => setLabelerId(e.target.value)}>
//           <option value="">All</option>
//           {labelers.map((l: any) => <option key={l.labeler_id} value={l.labeler_id}>{l.labeler_name}</option>)}
//         </select>
//       </div>
//       <div>
//         <div className="label">Min Accuracy</div>
//         <input
//           type="number" step="0.01" min="0" max="1"
//           value={minAcc ?? ''} onChange={(e) => setMinAcc(e.target.value === '' ? undefined : Number(e.target.value))}
//         />
//       </div>
//       <div>
//         <div className="label">Start</div>
//         <input type="date" value={start} onChange={e => setStart(e.target.value)} />
//       </div>
//       <div>
//         <div className="label">End</div>
//         <input type="date" value={end} onChange={e => setEnd(e.target.value)} />
//       </div>
//       <div>
//         <div className="label">Tips</div>
//         <div style={{ fontSize: 12, color: 'var(--muted)' }}>
//           Use filters to narrow down trends and find bottlenecks quickly.
//         </div>
//       </div>
//     </div>
//   );
// }














import React from 'react';

const PROJECTS = ['Vision QA', 'OCR Fixes', 'Chat Moderation', 'Audio Tagging'];

type Props = {
  project: string;
  setProject: (v: string) => void;
  labelers: Array<{ labeler_id: string; labeler_name: string }>;
  labelerId: string;
  setLabelerId: (v: string) => void;
  minAccPct: number | '';
  setMinAccPct: (v: number | '') => void;
  start: string;
  setStart: (v: string) => void;
  end: string;
  setEnd: (v: string) => void;
};

export default function Filters(props: Props) {
  const {
    project, setProject,
    labelers, labelerId, setLabelerId,
    minAccPct, setMinAccPct,
    start, setStart,
    end, setEnd,
  } = props;

  return (
    <div className="filters-grid">
      <div>
        <div className="label">Project</div>
        <select value={project} onChange={e => setProject(e.target.value)}>
          <option value="">All</option>
          {PROJECTS.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div>
        <div className="label">Labeler</div>
        <select value={labelerId} onChange={e => setLabelerId(e.target.value)}>
          <option value="">All</option>
          {labelers.map(l => (
            <option key={l.labeler_id} value={l.labeler_id}>
              {l.labeler_name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="label">Min Accuracy (%)</div>
        <input
          type="number"
          step="0.1"
          min={0}
          max={100}
          placeholder="e.g., 95"
          value={minAccPct === '' ? '' : minAccPct}
          onChange={(e) => {
            const v = e.target.value;
            if (v === '') return setMinAccPct('');
            const n = Number(v);
            if (!Number.isNaN(n)) setMinAccPct(Math.max(0, Math.min(100, n)));
          }}
        />
      </div>

      <div>
        <div className="label">Start</div>
        <input type="date" value={start} onChange={e => setStart(e.target.value)} />
      </div>

      <div>
        <div className="label">End</div>
        <input type="date" value={end} onChange={e => setEnd(e.target.value)} />
      </div>

      <div className="span-2">
        <div className="label">Tips</div>
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>
          Use filters to narrow down trends and find bottlenecks quickly.
        </div>
      </div>
    </div>
  );
}
