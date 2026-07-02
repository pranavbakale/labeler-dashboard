// import React from 'react';
// import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

// export default function AccuracyChart({ data }: { data: any[] }) {
//   return (
//     <div style={{ height: 300 }}>
//       <ResponsiveContainer>
//         <LineChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="date" tick={{ fontSize: 12 }} />
//           <YAxis domain={[0.85, 1]} tickFormatter={(v) => (v * 100).toFixed(0) + '%'} />
//           <Tooltip formatter={(v: any, n: any) => n === 'accuracy' ? [(v * 100).toFixed(2) + '%', 'Accuracy'] : [v, n]} />
//           <Line type="monotone" dataKey="accuracy" dot={false} />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }











// import React from 'react';
// import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Area, AreaChart } from 'recharts';

// export default function AccuracyChart({ data }: { data: any[] }) {
//   return (
//     <div style={{ height: 320 }}>
//       <ResponsiveContainer>
//         <AreaChart data={data}>
//           <defs>
//             <linearGradient id="accGradient" x1="0" y1="0" x2="0" y2="1">
//               <stop offset="0%" stopColor="var(--chart-line)" stopOpacity={0.35} />
//               <stop offset="100%" stopColor="var(--chart-line)" stopOpacity={0.05} />
//             </linearGradient>
//           </defs>
//           <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
//           <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted)' }} />
//           <YAxis domain={[0.85, 1]} tickFormatter={(v) => (v * 100).toFixed(0) + '%'} tick={{ fill: 'var(--muted)' }} />
//           <Tooltip formatter={(v: any, n: any) => n === 'accuracy' ? [(v * 100).toFixed(2) + '%', 'Accuracy'] : [v, n]} />
//           <Area type="monotone" dataKey="accuracy" stroke="var(--chart-line)" fill="url(#accGradient)" />
//         </AreaChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }
















import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Area, AreaChart } from 'recharts';

export default function AccuracyChart({ data }: { data: any[] }) {
  return (
    <div style={{ height: 320 }}>
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="accGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-line)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--chart-line)" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted)' }} />
          <YAxis domain={[0.85, 1]} tickFormatter={(v) => (v * 100).toFixed(0) + '%'} tick={{ fill: 'var(--muted)' }} />
          <Tooltip formatter={(v: any, n: any) => n === 'accuracy' ? [(v * 100).toFixed(2) + '%', 'Accuracy'] : [v, n]} />
          <Area type="monotone" dataKey="accuracy" stroke="var(--chart-line)" fill="url(#accGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
