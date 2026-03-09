import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { CreditCard, Edit, Search } from 'lucide-react';
import { Loader } from '../components/Loader';

export const AdminPayments = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Payment Edit Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({ totalFee: 0, paidAmount: 0, paymentMethod: 'pending' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const { data } = await api.get('/students');
      
      // Filter strictly active/completed students who have a fee balance setup
      const feeStudents = data.filter(st => st.status !== 'dropped');
      setStudents(feeStudents);
    } catch (error) {
      toast.error('Failed to fetch payment records');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenEdit = (student) => {
    setEditingStudent(student);
    setFormData({ 
       totalFee: student.totalFee || 0, 
       paidAmount: student.paidAmount || 0,
       paymentMethod: student.paymentMethod || 'pending'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        // We PUT the new fee details up to the existing Student DB endpoint
        await api.put(`/students/${editingStudent._id}`, formData);
        toast.success('Payment details updated');
        setIsModalOpen(false);
        fetchStudents();
      }
    } catch (error) {
       toast.error(error.response?.data?.message || 'Failed to update payments');
    }
  };

  // Derived metrics
  const pendingStudents = students.filter(st => (st.totalFee || 0) - (st.paidAmount || 0) > 0);
  const totalRevenue = students.reduce((sum, st) => sum + (st.paidAmount || 0), 0);
  const totalExpected = students.reduce((sum, st) => sum + (st.totalFee || 0), 0);
  
  const filteredStudents = students.filter(st => {
    const matchesSearch = st.name.toLowerCase().includes(searchTerm.toLowerCase()) || st.phone.includes(searchTerm);
    if (!matchesSearch) return false;
    
    if (filterStatus === 'paid') return st.paymentStatus === 'paid';
    if (filterStatus === 'due') return st.paymentStatus === 'partial' || st.paymentStatus === 'unpaid';
    return true;
  });

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
        <div>
           <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-accent to-[#FF4757] tracking-tight">Fee Management</h1>
           <p className="text-sm text-text-muted mt-1">Track student payments, dues, and school revenue.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="hover:-translate-y-1 transition-transform duration-300 border-success/30">
          <CardContent className="flex flex-col justify-center items-center text-center h-full pt-6">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold">Total Revenue Collected</h3>
            <p className="text-3xl font-bold text-success">
               ₹{totalRevenue.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:-translate-y-1 transition-transform duration-300 border-warning/30">
          <CardContent className="flex flex-col justify-center items-center text-center h-full pt-6">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold">Pending Balances</h3>
            <p className="text-3xl font-bold text-warning">
               ₹{(totalExpected - totalRevenue).toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card className="hover:-translate-y-1 transition-transform duration-300">
          <CardContent className="flex flex-col justify-center items-center text-center h-full pt-6">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2 font-semibold">Students with Dues</h3>
            <p className="text-3xl font-bold text-accent">
               {pendingStudents.length} Students
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-bg-surface rounded-card border border-border shadow-2xl p-6">
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-muted">
                 <Search className="w-5 h-5" />
              </div>
              <input 
                type="text"
                className="input-field pl-10"
                placeholder="Search students by name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select 
              className="input-field w-full sm:w-auto bg-bg-surface border-border focus:border-accent shadow-sm"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Filter: All Students</option>
              <option value="due">Filter: Pending Dues</option>
              <option value="paid">Filter: Fully Paid</option>
            </select>
         </div>

        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-bg-elevated border-b border-border text-xs uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-medium text-text-muted">Student Name</th>
                  <th className="p-4 font-medium text-text-muted">Phone</th>
                  <th className="p-4 font-medium text-text-muted">Total Fee</th>
                  <th className="p-4 font-medium text-text-muted">Paid Amount</th>
                  <th className="p-4 font-medium text-text-muted">Balance Due</th>
                  <th className="p-4 font-medium text-text-muted">Method</th>
                  <th className="p-4 font-medium text-text-muted">Status</th>
                  <th className="p-4 font-medium text-text-muted text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7" className="p-8"><Loader message="Loading payments..." /></td></tr>
                ) : filteredStudents.length === 0 ? (
                  <tr><td colSpan="7" className="p-4 text-center text-text-muted">No students found.</td></tr>
                ) : (
                  filteredStudents.map((st) => {
                     const total = st.totalFee || 0;
                     const paid = st.paidAmount || 0;
                     const balance = total - paid;
                     
                     return (
                        <tr key={st._id} className="border-b border-border last:border-0 hover:bg-bg-elevated transition-colors duration-200">
                           <td className="p-4 font-medium text-text-primary">{st.name}</td>
                           <td className="p-4 text-text-secondary">{st.phone}</td>
                           <td className="p-4 font-semibold">₹{total}</td>
                           <td className="p-4 font-semibold text-success">₹{paid}</td>
                           <td className={`p-4 font-bold ${balance > 0 ? 'text-error' : 'text-text-muted'}`}>
                              {balance > 0 ? `₹${balance}` : '0'}
                           </td>
                           <td className="p-4">
                               <span className="text-xs font-semibold capitalize text-text-secondary bg-bg-surface px-2 py-1 rounded border border-border tracking-wide shadow-sm">
                                 {st.paymentMethod === 'cash_upi' ? 'Cash / UPI Both' : st.paymentMethod || 'Pending'}
                               </span>
                           </td>
                           <td className="p-4">
                              <span className={`px-3 py-1 text-[10px] rounded-full uppercase font-bold tracking-wider shadow-sm
                                 ${st.paymentStatus === 'paid' ? 'bg-success/20 text-success border border-success/30' : 
                                   st.paymentStatus === 'partial' ? 'bg-warning/20 text-warning border border-warning/30' : 
                                   'bg-error/20 text-error border border-error/30'}
                              `}>
                                 {st.paymentStatus === 'partial' ? 'DUE' : st.paymentStatus}
                              </span>
                           </td>
                           <td className="p-4 text-right">
                              <Button variant="secondary" onClick={() => handleOpenEdit(st)} className="px-3 py-1 text-sm bg-transparent border border-border hover:border-accent hover:text-accent">
                                 <Edit className="w-4 h-4 mr-1 inline" /> Edit
                              </Button>
                           </td>
                        </tr>
                     )
                  })
                )}
              </tbody>
            </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Update Payment: ${editingStudent?.name}`}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-bg-elevated p-4 rounded-lg mb-6 flex justify-between border border-border">
             <span className="text-sm text-text-muted">Current Balance Due:</span>
             <span className="font-bold text-accent text-lg">
                ₹{(formData.totalFee - formData.paidAmount) > 0 ? (formData.totalFee - formData.paidAmount) : 0}
             </span>
          </div>

          <Input 
             label="Total Expected Fee (₹)" 
             type="number" 
             required 
             min="0"
             value={formData.totalFee} 
             onChange={(e) => setFormData({...formData, totalFee: Number(e.target.value)})} 
          />
          <Input 
             label="Amount Collected (₹)" 
             type="number"
             required 
             min="0"
             value={formData.paidAmount} 
             onChange={(e) => setFormData({...formData, paidAmount: Number(e.target.value)})} 
          />
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-primary">Payment Method</label>
            <select 
               className="input-field bg-bg-surface border-border focus:border-accent"
               value={formData.paymentMethod || 'pending'}
               onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
            >
               <option value="pending">Pending / Unknown</option>
               <option value="cash">Cash</option>
               <option value="upi">UPI</option>
               <option value="cash_upi">Cash / UPI Both</option>
               <option value="card">Card / Bank Transfer</option>
            </select>
          </div>

          <div className="flex justify-end pt-4 border-t border-border mt-6">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="mr-3">Cancel</Button>
            <Button type="submit">Update Ledger</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
