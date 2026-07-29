import React, { useState, useEffect } from 'react';
import {
  Wallet, TrendingUp, PackageX, NotebookText,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import StatCard from '../../components/StatCard/StatCard';
import { dashboardAPI } from '../../services/adminApi';
import { formatPrice } from '../../../utils/format';
import './Dashboard.css';

const PIE_COLORS = ['#A855F7', '#22D3EE', '#FF4D9D', '#F59E0B', '#10B981', '#6366F1'];

const chartTooltipStyle = { backgroundColor: '#1A1A22', borderColor: '#333', color: '#fff', borderRadius: 8 };

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [salesChart, setSalesChart] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [categorySales, setCategorySales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const [statsRes, chartRes, topRes, catRes] = await Promise.all([
          dashboardAPI.getStats(),
          dashboardAPI.getSalesChart('daily'),
          dashboardAPI.getTopProducts(),
          dashboardAPI.getCategorySales(),
        ]);
        if (cancelled) return;
        setStats(statsRes.data);
        setSalesChart(chartRes.data?.data || []);
        setTopProducts(topRes.data || []);
        setCategorySales(catRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Boshqaruv Paneli</h1>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Bugungi savdo"
          value={loading ? '...' : formatPrice(stats?.today_sales || 0)}
          icon={<Wallet size={26} />}
        />
        <StatCard
          title="Oylik foyda"
          value={loading ? '...' : formatPrice(stats?.profit || 0)}
          icon={<TrendingUp size={26} />}
        />
        <StatCard
          title="Kam qolgan mahsulotlar"
          value={loading ? '...' : stats?.low_stock_count ?? 0}
          icon={<PackageX size={26} />}
        />
        <StatCard
          title="Muddati o'tgan qarzlar"
          value={loading ? '...' : stats?.overdue_debts ?? 0}
          icon={<NotebookText size={26} />}
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card glass-panel">
          <h3>So'nggi 14 kunlik savdo</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesChart}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A855F7" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="label" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatPrice(v)} />
                <Area type="monotone" dataKey="total" stroke="#A855F7" fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass-panel">
          <h3>Eng ko'p sotilgan mahsulotlar</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#888" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={50} />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="quantity_sold" name="Sotilgan dona" fill="#22D3EE" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass-panel">
          <h3>Kategoriya bo'yicha savdo</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categorySales}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="revenue"
                  nameKey="name"
                >
                  {categorySales.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatPrice(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
