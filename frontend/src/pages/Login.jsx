import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { toast } from 'react-toastify';

export const Login = () => {
  const [activeTab, setActiveTab] = useState('student'); // 'student' or 'admin'
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const { adminLogin, requestOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!phone || !password) return toast.error('Please fill all fields');
    
    const result = await adminLogin(phone, password);
    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      toast.error(result.message);
    }
  };

  const handleStudentOtpRequest = async (e) => {
    e.preventDefault();
    if (!phone) return toast.error('Please enter phone number');

    const result = await requestOtp(phone);
    if (result.success) {
      setOtpSent(true);
      toast.info(`OTP sent! (Mock OTP: ${result.data.mockOtp})`); // Dev only
    } else {
      toast.error(result.message);
    }
  };

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    if (!otp) return toast.error('Please enter OTP');

    const result = await verifyOtp(phone, otp);
    if (result.success) {
      navigate('/student/dashboard');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center border-none">
          <CardTitle className="text-2xl text-accent">NDS Login</CardTitle>
          <p className="text-sm text-text-muted mt-2">Welcome to Neha Motor Driving School</p>
        </CardHeader>
        <CardContent>
          <div className="flex mb-6 border-b border-border">
            <button
              className={`flex-1 pb-2 text-center font-medium transition-colors ${
                activeTab === 'student' ? 'text-accent border-b-2 border-accent' : 'text-text-secondary hover:text-text-primary'
              }`}
              onClick={() => setActiveTab('student')}
            >
              Student
            </button>
            <button
              className={`flex-1 pb-2 text-center font-medium transition-colors ${
                activeTab === 'admin' ? 'text-accent border-b-2 border-accent' : 'text-text-secondary hover:text-text-primary'
              }`}
              onClick={() => setActiveTab('admin')}
            >
              Admin
            </button>
          </div>

          {activeTab === 'admin' ? (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <Input
                label="Phone Number"
                type="tel"
                placeholder="Enter admin phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="submit" className="w-full mt-2">Login as Admin</Button>
            </form>
          ) : (
             <form onSubmit={otpSent ? handleStudentLogin : handleStudentOtpRequest} className="space-y-4">
              <Input
                label="Phone Number"
                type="tel"
                placeholder="Enter registered phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={otpSent}
              />
              {otpSent && (
                <Input
                  label="OTP"
                  type="text"
                  placeholder="Enter OTP (use 1234)"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              )}
              <Button type="submit" className="w-full mt-2">
                {otpSent ? 'Verify & Login' : 'Send OTP'}
              </Button>
              {otpSent && (
                <button 
                  type="button" 
                  onClick={() => setOtpSent(false)} 
                  className="w-full text-center text-sm text-text-muted hover:text-text-primary mt-2"
                >
                  Change Phone Number
                </button>
              )}
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
