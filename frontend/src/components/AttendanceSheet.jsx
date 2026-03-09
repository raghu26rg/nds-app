import React from 'react';
import { format } from 'date-fns';

export const AttendanceSheet = ({ totalDays, attendanceRecords }) => {
  // Sort the attendance records chronologically (oldest first)
  // This ensures the first day they attend maps to Sl.no 1, second day to Sl.no 2, etc.
  const sortedRecords = [...attendanceRecords].sort((a, b) => new Date(a.date) - new Date(b.date));

  // Renders a specific range of rows
  const renderTableRows = (startDay, endDay) => {
    const rows = [];
    for (let i = startDay; i <= endDay && i <= totalDays; i++) {
        const record = sortedRecords[i - 1]; // Day 1 maps to index 0

        rows.push(
            <tr key={`day-${i}`} className="border-b border-border hover:bg-bg-elevated hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-lg hover:z-10 relative transition-all duration-300 cursor-default">
                <td className="p-2 border-r border-border text-center font-bold text-text-primary bg-bg-surface w-16">
                    {i}
                </td>
                <td className="p-2 border-r border-border text-center font-medium text-text-secondary whitespace-nowrap">
                    {record ? format(new Date(record.date), 'dd/MMM/yyyy, hh:mm a') : <span className="text-white/20">-</span>}
                </td>
                <td className="p-2 text-center font-bold">
                    {record ? (
                       <span className={record.status === 'present' ? 'text-success' : 'text-error'}>
                          {record.status === 'present' ? 'SIGN' : 'ABSENT'}
                       </span>
                    ) : <span className="opacity-30">-</span>}
                </td>
            </tr>
        );
    }
    return rows;
  };

  // Divide the total days in exactly half to match the two-column paper layout
  const midpoint = Math.ceil(totalDays / 2);

  return (
    <div className="bg-bg-surface backdrop-blur-xl border border-border rounded-2xl shadow-2xl text-sm overflow-hidden">
      {/* Header */}
      <div className="bg-bg-elevated p-4 border-b border-border text-center tracking-[0.2em] text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-muted">
         OFFICIAL ATTENDANCE LEDGER ({totalDays}-DAY PLAN)
      </div>
      
      <div className="flex flex-col md:flex-row">
         {/* Left Side (First Half) */}
         <div className="flex-1 md:border-r border-border overflow-x-auto relative">
             <table className="w-full">
                <thead className="bg-bg-elevated border-b border-border sticky top-0 z-10 shadow-md">
                    <tr>
                        <th className="p-3 border-r border-border font-bold text-text-muted text-xs tracking-wider">SL.NO</th>
                        <th className="p-3 border-r border-border font-bold text-text-muted text-xs tracking-wider">DATE</th>
                        <th className="p-3 font-bold text-text-muted text-xs tracking-wider">SIGN</th>
                    </tr>
                </thead>
                <tbody>
                    {renderTableRows(1, midpoint)}
                </tbody>
             </table>
         </div>

         {/* Right Side (Second Half) */}
         <div className="flex-1 overflow-x-auto relative">
            {totalDays > midpoint && (
                <table className="w-full">
                    <thead className="bg-bg-elevated border-b border-border sticky top-0 z-10 shadow-md">
                        <tr>
                            <th className="p-3 border-r border-border font-bold text-text-muted text-xs tracking-wider">SL.NO</th>
                            <th className="p-3 border-r border-border font-bold text-text-muted text-xs tracking-wider">DATE</th>
                            <th className="p-3 font-bold text-text-muted text-xs tracking-wider">SIGN</th>
                        </tr>
                    </thead>
                    <tbody>
                        {renderTableRows(midpoint + 1, totalDays)}
                    </tbody>
                </table>
            )}
         </div>
      </div>
    </div>
  );
};
