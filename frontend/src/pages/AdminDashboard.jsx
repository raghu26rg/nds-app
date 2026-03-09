import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Card, CardContent } from '../components/ui/Card';
import { Users, CheckCircle, Clock } from 'lucide-react';
import { Loader } from '../components/Loader';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/dashboard');
      setStats(data);
    } catch (error) {
      console.error('Dashboard Error:', error);
      toast.error(error.response?.data?.message || 'Failed to load dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Loader message="Loading dashboard..." />
    </div>
  );

  if (!stats) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-text-primary">Admin Overview</h1>
        <div className="bg-bg-surface p-6 rounded-card border border-error text-center text-text-muted">
          <p className="text-error mb-4">Error loading dashboard statistics.</p>
          <button onClick={fetchStats} className="btn-primary px-4 py-2">Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-accent to-[#FF4757] tracking-tight">Admin Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <MetricCard
          title="Total Students"
          value={stats.totalStudents}
          icon={<Users className="w-8 h-8 text-info drop-shadow-md" />}
          trend="Lifetime"
        />
        <MetricCard
          title="Active Trainees"
          value={stats.activeStudents}
          icon={<Clock className="w-8 h-8 text-warning drop-shadow-md" />}
          trend="Ongoing"
        />
        <MetricCard
          title="Completed Training"
          value={stats.completedStudents}
          icon={<CheckCircle className="w-8 h-8 text-success drop-shadow-md" />}
          trend="Graduates"
        />
        <MetricCard
          title="Today's Attendance"
          value={stats.todayAttendance}
          icon={<Users className="w-8 h-8 text-accent drop-shadow-md" />}
          trend="Target: 100%"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Placeholder for charts or recent activity logs in future */}
        <Card className="min-h-[300px] flex items-center justify-center border-dashed border-border bg-bg-surface backdrop-blur-none">
          <p className="text-text-muted font-medium tracking-wide">Recent Activity Feed (Coming Soon)</p>
        </Card>
        <Card className="min-h-[300px] flex items-center justify-center border-dashed border-border bg-bg-surface backdrop-blur-none">
          <p className="text-text-muted font-medium tracking-wide">Attendance Trends Chart (Coming Soon)</p>
        </Card>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, icon, trend }) => (
  <Card className="hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
    <CardContent className="flex items-start justify-between h-full">
      <div className="flex flex-col h-full justify-between">
        <p className="text-sm uppercase tracking-wider text-text-muted mb-2 font-semibold">{title}</p>
        <div>
          <h3 className="text-4xl font-extrabold text-text-primary mb-1 drop-shadow-md">{value}</h3>
          <p className="text-xs text-text-secondary font-medium tracking-wide">{trend}</p>
        </div>
      </div>
      <div className="p-4 rounded-xl bg-bg-elevated border border-border shadow-inner">
        {icon}
      </div>
    </CardContent>
  </Card>
);
