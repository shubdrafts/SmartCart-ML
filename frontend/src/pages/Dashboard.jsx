import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const MetricCard = ({ title, value, icon, trend }) => (
  <div className="bg-surface rounded-2xl p-6 flex flex-col justify-between border border-secondary-100 shadow-soft hover:shadow-hover transition-shadow duration-300 group">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-bold text-secondary-500 uppercase tracking-wider mb-2">{title}</p>
        <h3 className="text-4xl font-extrabold text-secondary-900 tracking-tight">{value}</h3>
      </div>
      <div className="p-3 bg-secondary-50 text-primary-600 rounded-xl flex items-center justify-center group-hover:bg-primary-50 transition-colors">
        <span className="material-symbols-outlined text-[28px]">{icon}</span>
      </div>
    </div>
    {trend && (
      <div className="mt-6 flex items-center text-sm font-bold text-emerald-600 bg-emerald-50 w-max px-3 py-1 rounded-lg">
        <span className="material-symbols-outlined text-[18px] mr-1">trending_up</span>
        {trend}
      </div>
    )}
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/analytics');
        if (!response.ok) {
          throw new Error('Failed to fetch analytics data');
        }
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="text-secondary-500 font-medium mt-4">Loading metrics...</p>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-background">
         <span className="material-symbols-outlined text-[48px] text-accent mb-4">error</span>
         <p className="text-xl text-secondary-600 font-medium">Unable to load dashboard data.</p>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen py-10 font-sans">
      <div className="max-w-[1500px] mx-auto px-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-secondary-900 tracking-tight">Overview Dashboard</h1>
            <p className="text-sm font-medium text-secondary-500 mt-2">Real-time mock analytics & sales tracking.</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl font-bold text-sm border border-emerald-100 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span>Live Metrics</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <MetricCard title="Total Visitors" value={stats.totalVisitors.toLocaleString()} icon="group" trend="+12% this week" />
          <MetricCard title="Conversion Rate" value={`${stats.conversionRate}%`} icon="trending_up" trend="+0.8% today" />
          <MetricCard title="Total Sales" value={`$${stats.totalSales.toLocaleString()}`} icon="payments" trend="+24% this month" />
          <MetricCard title="Active Carts" value={stats.activeCarts} icon="shopping_bag" trend="-3% today" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Top Categories */}
          <div className="bg-surface rounded-2xl p-8 lg:col-span-1 border border-secondary-100 shadow-soft">
            <h2 className="text-xl font-extrabold text-secondary-900 tracking-tight mb-6">Trending Niches</h2>
            <ul className="space-y-4">
              {stats.topCategories.map((cat, idx) => (
                <li key={idx} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-secondary-50 text-secondary-500 flex items-center justify-center font-bold text-sm group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                      {idx + 1}
                    </div>
                    <span className="font-bold text-secondary-900">{cat}</span>
                  </div>
                  <span className="material-symbols-outlined text-secondary-300 group-hover:text-primary-500 transition-colors text-[20px]">chevron_right</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Views */}
          <div className="bg-surface rounded-2xl p-8 lg:col-span-2 border border-secondary-100 shadow-soft">
            <h2 className="text-xl font-extrabold text-secondary-900 tracking-tight mb-6">Most Viewed Products</h2>
            <div className="space-y-2">
              {stats.recentViews.map((item, idx) => (
                <Link to={`/product/${item.id}`} key={idx} className="flex items-center justify-between p-4 rounded-xl hover:bg-secondary-50 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="font-bold text-secondary-400 w-6 text-right group-hover:text-primary-600 transition-colors">{idx + 1}.</div>
                    <span className="text-base font-bold text-secondary-900 group-hover:text-primary-600 transition-colors">
                      {item.name}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-secondary-500 bg-white px-3 py-1 rounded-lg shadow-sm border border-secondary-100">
                    {item.views.toLocaleString()} views
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
