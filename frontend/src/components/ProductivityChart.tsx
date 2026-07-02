// import React from 'react';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

// export default function ProductivityChart({ data }: { data: any[] }) {
//   return (
//     <div style={{ height: 300 }}>
//       <ResponsiveContainer>
//         <BarChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="date" tick={{ fontSize: 12 }} />
//           <YAxis />
//           <Tooltip />
//           <Bar dataKey="tasks" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }











// import React from 'react';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

// export default function ProductivityChart({ data }: { data: any[] }) {
//   return (
//     <div style={{ height: 320 }}>
//       <ResponsiveContainer>
//         <BarChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
//           <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted)' }} />
//           <YAxis tick={{ fill: 'var(--muted)' }} />
//           <Tooltip />
//           <Bar dataKey="tasks" fill="var(--bar-fill)" radius={[8, 8, 0, 0]} />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }












import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

export default function ProductivityChart({ data }: { data: any[] }) {
  return (
    <div style={{ height: 320 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted)' }} />
          <YAxis tick={{ fill: 'var(--muted)' }} />
          <Tooltip />
          <Bar dataKey="tasks" fill="var(--bar-fill)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
