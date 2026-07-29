import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const BarChart = ({ data, dataKey = "value", xAxisKey = "name", color = "#22D3EE", layout = "vertical" }) => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <RechartsBarChart data={data} layout={layout} margin={{ top: 10, right: 30, left: layout === 'vertical' ? 40 : 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2E2E3A" horizontal={layout === 'vertical'} vertical={layout === 'horizontal'} />
          <XAxis type={layout === 'vertical' ? 'number' : 'category'} dataKey={layout === 'horizontal' ? xAxisKey : undefined} stroke="#B8B8C2" tick={{ fill: '#B8B8C2' }} />
          <YAxis type={layout === 'vertical' ? 'category' : 'number'} dataKey={layout === 'vertical' ? xAxisKey : undefined} stroke="#B8B8C2" tick={{ fill: '#B8B8C2' }} />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            contentStyle={{ backgroundColor: '#1A1A22', borderColor: '#2E2E3A', color: '#F5F5F5', borderRadius: '8px' }}
            itemStyle={{ color: color }}
          />
          <Bar dataKey={dataKey} fill={color} radius={[0, 4, 4, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChart;
