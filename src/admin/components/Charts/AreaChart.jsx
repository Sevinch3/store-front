import React from 'react';
import { AreaChart as RechartsAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AreaChart = ({ data, dataKey = "value", xAxisKey = "name", color = "#A855F7" }) => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <RechartsAreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey={xAxisKey} stroke="#B8B8C2" tick={{ fill: '#B8B8C2' }} />
          <YAxis stroke="#B8B8C2" tick={{ fill: '#B8B8C2' }} />
          <CartesianGrid strokeDasharray="3 3" stroke="#2E2E3A" vertical={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1A1A22', borderColor: '#2E2E3A', color: '#F5F5F5', borderRadius: '8px' }}
            itemStyle={{ color: color }}
          />
          <Area type="monotone" dataKey={dataKey} stroke={color} fillOpacity={1} fill={`url(#color${dataKey})`} />
        </RechartsAreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AreaChart;
