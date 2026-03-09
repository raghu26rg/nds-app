import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { CheckCircle } from 'lucide-react';
import { AttendanceSheet } from '../components/AttendanceSheet';
import { Loader } from '../components/Loader';

export const StudentDashboard = () => {
  const { user, fetchUserData } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const { data } = await api.get('/attendance');
      setAttendance(data);
    } catch (error) {
      toast.error('Failed to load attendance records');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAttendance = async () => {
    setMarking(true);
    try {
      await api.post('/attendance', { status: 'present' });
      toast.success('Attendance marked successfully!');
      fetchAttendance(); // refresh ledger list
      if (fetchUserData) fetchUserData(); // refresh progress counter
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to mark attendance');
    } finally {
      setMarking(false);
    }
  };

  // Check if already marked today
  const hasMarkedToday = attendance.some((record) => {
    const recordDate = new Date(record.date).toDateString();
    const today = new Date().toDateString();
    return recordDate === today;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-accent to-[#FF4757] tracking-tight">
        Welcome, {user.name}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="hover:-translate-y-1 transition-transform duration-300">
          <CardContent className="flex flex-col justify-center items-center text-center h-full">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold">Training Progress</h3>
            <p className="text-4xl font-bold text-accent">
              {user.daysCompleted} <span className="text-xl text-text-secondary font-medium">/ {user.totalDays} Days</span>
            </p>
          </CardContent>
        </Card>

        <Card className="hover:-translate-y-1 transition-transform duration-300">
          <CardContent className="flex flex-col justify-center items-center text-center h-full">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold">Status</h3>
            <p className="text-2xl font-bold capitalize text-success tracking-wide">
              {user.status}
            </p>
          </CardContent>
        </Card>

        <Card className="hover:-translate-y-1 transition-transform duration-300">
          <CardContent className="flex flex-col justify-center items-center text-center h-full">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold">Assigned Instructor</h3>
            <p className="text-xl font-bold capitalize text-info tracking-wide">
              {user.instructorName || 'Pending'}
            </p>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-center items-center text-center h-full border-accent/40 shadow-[0_0_20px_rgba(255,107,107,0.15)] hover:shadow-[0_0_30px_rgba(255,107,107,0.3)] transition-all duration-300 transform hover:-translate-y-1">
          <h3 className="text-text-muted text-sm uppercase tracking-wider mb-4 font-semibold">Today's Attendance</h3>
          {hasMarkedToday ? (
            <div className="text-success font-bold flex items-center bg-success/10 px-4 py-2 rounded-full border border-success/20">
              <span className="w-2.5 h-2.5 rounded-full bg-success mr-2 animate-pulse"></span>
              Marked Present
            </div>
          ) : (
            <Button onClick={handleMarkAttendance} disabled={marking} className="w-full shadow-lg">
              {marking ? 'Processing...' : 'Mark Attendance'}
            </Button>
          )}
        </Card>
      </div>

      {/* Training Plan and Progress Display */}
      <div className="card mb-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between md:items-center space-y-4 md:space-y-0">
          <h2 className="text-xl font-bold flex items-center text-text-primary">
            <span className="bg-accent/10 p-2 rounded mr-3 text-accent transition-transform hover:scale-110">
              <CheckCircle className="w-5 h-5" />
            </span>
            Training Program
          </h2>
          <div className="bg-bg-elevated px-4 py-2 rounded-full border border-border shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-sm font-semibold text-text-primary tracking-wide">
              Enrolled in {user.totalDays}-Day Plan
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <Loader message="Loading Ledger..." />
        ) : (
          <AttendanceSheet totalDays={user.totalDays || 26} attendanceRecords={attendance} />
        )}
      </div>
    </div>
  );
};
