// import React from 'react';

// type Row = {
//   labeler_id: string;
//   labeler_name: string;
//   avg_accuracy: number;
//   avg_tasks: number;
//   rework_rate: number;
// };

// export default function Leaderboard({ rows }: { rows: Row[] }) {
//   return (
//     <div style={{ overflowX: 'auto' }}>
//       <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//         <thead>
//           <tr>
//             <th style={th}>Labeler</th>
//             <th style={th}>Avg Accuracy</th>
//             <th style={th}>Avg Tasks</th>
//             <th style={th}>Rework Rate</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((r) => (
//             <tr key={r.labeler_id}>
//               <td style={td}>{r.labeler_name}</td>
//               <td style={td}>{(r.avg_accuracy * 100).toFixed(2)}%</td>
//               <td style={td}>{r.avg_tasks.toFixed(1)}</td>
//               <td style={td}>{(r.rework_rate * 100).toFixed(2)}%</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// const th: React.CSSProperties = { textAlign: 'left', borderBottom: '1px solid #eee', padding: '8px' };
// const td: React.CSSProperties = { borderBottom: '1px solid #f5f5f5', padding: '8px' };










// import React from 'react';

// type Row = {
//   labeler_id: string;
//   labeler_name: string;
//   avg_accuracy: number;
//   avg_tasks: number;
//   rework_rate: number;
// };

// export default function Leaderboard({ rows }: { rows: Row[] }) {
//   return (
//     <div style={{ overflowX: 'auto' }}>
//       <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
//         <thead>
//           <tr>
//             <th>Labeler</th>
//             <th>Avg Accuracy</th>
//             <th>Avg Tasks</th>
//             <th>Rework Rate</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((r) => (
//             <tr key={r.labeler_id}>
//               <td>{r.labeler_name}</td>
//               <td>{(r.avg_accuracy * 100).toFixed(2)}%</td>
//               <td>{r.avg_tasks.toFixed(1)}</td>
//               <td>{(r.rework_rate * 100).toFixed(2)}%</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }














import React from 'react';

type Row = {
  labeler_id: string;
  labeler_name: string;
  avg_accuracy: number;
  avg_tasks: number;
  rework_rate: number;
};

export default function Leaderboard({ rows }: { rows: Row[] }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Labeler</th>
            <th>Avg Accuracy</th>
            <th>Avg Tasks</th>
            <th>Rework Rate</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.labeler_id}>
              <td>{r.labeler_name}</td>
              <td>{(r.avg_accuracy * 100).toFixed(2)}%</td>
              <td>{r.avg_tasks.toFixed(1)}</td>
              <td>{(r.rework_rate * 100).toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
