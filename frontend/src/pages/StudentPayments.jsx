import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent } from '../components/ui/Card';
import { CheckCircle, AlertCircle } from 'lucide-react';

export const StudentPayments = () => {
  const { user, fetchUserData } = useAuth();

  useEffect(() => {
    if (fetchUserData) fetchUserData();
  }, []);

  const total = user.totalFee || 0;
  const paid = user.paidAmount || 0;
  const due = total - paid;
  const isFullyPaid = paid >= total && total > 0;
  const hasPending = due > 0;
  const isUnpaid = paid === 0 && total > 0;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-accent to-[#FF4757] tracking-tight">
          My Payments
        </h1>
        {total > 0 && (
          <div className="px-4 py-2 bg-bg-elevated border border-border rounded-full shadow-sm flex items-center gap-2">
            <span className="text-sm font-semibold text-text-muted">Payment Mode:</span>
            <span className="text-sm font-bold text-accent capitalize">{user.paymentMethod === 'cash_upi' ? 'Cash / UPI Both' : (user.paymentMethod || 'Pending')}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card className="hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-bg-elevated to-bg-surface z-0"></div>
          <CardContent className="flex flex-col justify-center items-center text-center h-full pt-8 relative z-10">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold group-hover:text-text-primary transition-colors">Total Course Fee</h3>
            <p className="text-4xl font-bold text-text-primary">
              ₹{total.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card className="hover:-translate-y-1 transition-transform duration-300 border-success/30 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-bg-surface z-0"></div>
          <CardContent className="flex flex-col justify-center items-center text-center h-full pt-8 relative z-10">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold group-hover:text-success transition-colors">Amount Paid</h3>
            <p className="text-4xl font-bold text-success">
              ₹{paid.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card className={`hover:-translate-y-1 transition-transform duration-300 ${hasPending ? 'border-error/40 shadow-[0_0_20px_rgba(255,71,87,0.15)]' : 'border-border'} relative overflow-hidden group`}>
          <div className={`absolute inset-0 bg-gradient-to-br ${hasPending ? 'from-error/5' : 'from-bg-elevated'} to-bg-surface z-0`}></div>
          <CardContent className="flex flex-col justify-center items-center text-center h-full pt-8 relative z-10">
            <h3 className={`text-sm uppercase tracking-wider mb-2 font-semibold transition-colors ${hasPending ? 'text-error' : 'text-text-muted'}`}>Balance Due</h3>
            <p className={`text-4xl font-bold ${hasPending ? 'text-error' : 'text-text-primary'}`}>
              ₹{due > 0 ? due.toLocaleString() : '0'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-2xl bg-bg-surface rounded-card border border-border shadow-2xl p-8 text-center mx-auto">
        {isFullyPaid ? (
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mb-6 border border-success/40 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
              <CheckCircle className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-success mb-2">You're All Set!</h2>
            <p className="text-text-secondary">Your training fees are fully paid. Thank you!</p>
          </div>
        ) : hasPending ? (
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-warning/10 flex items-center justify-center mb-6 border border-warning/30">
              <AlertCircle className="w-10 h-10 text-warning" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Payment Pending</h2>
            <p className="text-text-secondary mb-6">
              You have an outstanding balance of <span className="font-bold text-warning">₹{due.toLocaleString()}</span>.
              Please clear this amount at the driving school office.
            </p>
            <div className="text-sm bg-bg-elevated p-4 rounded-lg border border-border w-full text-left">
              <p className="font-semibold text-text-primary mb-2">Note to students:</p>
              <ul className="list-disc pl-5 text-text-muted space-y-1">
                <li>Payments can be made via Cash, UPI at our reception desk.</li>
                <li>Ensure dues are cleared before your final driving assessment.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-bg-elevated flex items-center justify-center mb-6 border border-border">
              <AlertCircle className="w-10 h-10 text-text-muted" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">No Fee Structure Assigned</h2>
            <p className="text-text-secondary">The administration has not yet assigned a training fee structure to your account.</p>
          </div>
        )}
      </div>

    </div>
  );
};
