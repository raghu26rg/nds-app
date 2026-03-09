import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Plus, Edit, Trash2, Calendar as CalendarIcon, Clock, Users } from 'lucide-react';
import { format } from 'date-fns';
import { Loader } from '../components/Loader';

export const AdminSchedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);

  const defaultFormData = {
    className: '',
    instructor: '',
    startTime: '',
    endTime: '',
    days: [],
    startDate: '',
    endDate: '',
    active: true
  };

  const [formData, setFormData] = useState(defaultFormData);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const { data } = await api.get('/schedules');
      setSchedules(data);
    } catch (error) {
      toast.error('Failed to fetch schedules');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSchedule) {
        await api.put(`/schedules/${editingSchedule._id}`, formData);
        toast.success('Schedule updated');
      } else {
        await api.post('/schedules', formData);
        toast.success('Schedule created');
      }
      setIsModalOpen(false);
      fetchSchedules();
    } catch (error) {
       toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to remove this schedule?')) {
       try {
         await api.delete(`/schedules/${id}`);
         toast.success('Schedule removed');
         fetchSchedules();
       } catch (error) {
         toast.error('Failed to remove schedule');
       }
    }
  };

  const openModal = (schedule = null) => {
    if (schedule) {
      setEditingSchedule(schedule);
      setFormData({
        className: schedule.className,
        instructor: schedule.instructor,
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        days: schedule.days || [],
        startDate: schedule.startDate ? new Date(schedule.startDate).toISOString().split('T')[0] : '',
        endDate: schedule.endDate ? new Date(schedule.endDate).toISOString().split('T')[0] : '',
        active: schedule.active
      });
    } else {
      setEditingSchedule(null);
      setFormData(defaultFormData);
    }
    setIsModalOpen(true);
  };

  const handleDayToggle = (day) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day) ? prev.days.filter(d => d !== day) : [...prev.days, day]
    }));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8 border-b border-border pb-4">
        <div>
           <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-accent to-[#FF4757] tracking-tight">Class Schedules</h1>
           <p className="text-sm text-text-muted mt-1">Manage training batches, assign instructors, and allocate time slots.</p>
        </div>
        <Button onClick={() => openModal()} className="flex items-center shadow-[0_4px_14px_0_rgba(255,107,107,0.39)] hover:shadow-[0_6px_20px_rgba(255,107,107,0.5)] transition-all">
          <Plus className="w-4 h-4 mr-2" /> New Batch
        </Button>
      </div>

      <div className="bg-bg-surface rounded-card border border-border overflow-x-auto shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-bg-elevated border-b border-border text-sm uppercase tracking-wider">
            <tr>
              <th className="p-4 font-medium text-text-muted">Batch Name</th>
              <th className="p-4 font-medium text-text-muted">Instructor</th>
              <th className="p-4 font-medium text-text-muted">Timing</th>
              <th className="p-4 font-medium text-text-muted">Days Active</th>
              <th className="p-4 font-medium text-text-muted">Status</th>
              <th className="p-4 font-medium text-text-muted">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="p-8"><Loader message="Loading schedules..." /></td></tr>
            ) : schedules.length === 0 ? (
              <tr><td colSpan="6" className="p-4 text-center text-text-muted">No schedules found. Create your first batch!</td></tr>
            ) : (
              schedules.map((schedule) => (
                <tr key={schedule._id} className="border-b border-border last:border-0 hover:bg-bg-elevated hover:scale-[1.01] hover:shadow-lg transition-all duration-300">
                  <td className="p-4">
                     <div className="font-semibold text-text-primary flex items-center gap-2">
                        <Users className="w-4 h-4 text-accent" />
                        {schedule.className}
                     </div>
                     <div className="text-xs text-text-muted mt-1">
                        Starts: {format(new Date(schedule.startDate), 'MMM dd, yyyy')}
                     </div>
                  </td>
                  <td className="p-4 font-medium text-info capitalize tracking-wide">{schedule.instructor}</td>
                  <td className="p-4">
                     <span className="flex items-center text-sm font-medium text-text-secondary bg-bg-surface px-3 py-1 rounded-md border border-border shadow-inner w-max">
                        <Clock className="w-3.5 h-3.5 mr-2 text-text-muted" />
                        {schedule.startTime} - {schedule.endTime}
                     </span>
                  </td>
                  <td className="p-4">
                     <div className="flex flex-wrap gap-1">
                        {schedule.days.map(day => (
                           <span key={day} className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-bg-elevated text-text-muted border border-border">
                              {day.slice(0,3)}
                           </span>
                        ))}
                     </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 text-xs rounded-full uppercase font-bold tracking-wider shadow-sm
                      ${schedule.active ? 'bg-success/20 text-success border border-success/30' : 'bg-text-muted/20 text-text-muted border border-border'}
                    `}>
                      {schedule.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => openModal(schedule)} className="text-text-muted hover:text-accent transition-colors" title="Edit">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(schedule._id)} className="text-text-muted hover:text-error transition-colors" title="Delete">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingSchedule ? "Edit Batch Schedule" : "Create New Batch"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
             label="Batch Name" 
             required 
             placeholder="e.g., Morning Express A"
             value={formData.className} 
             onChange={(e) => setFormData({...formData, className: e.target.value})} 
          />
          <Input 
             label="Instructor Name" 
             required 
             placeholder="e.g., Raj Kumar"
             value={formData.instructor} 
             onChange={(e) => setFormData({...formData, instructor: e.target.value})} 
          />
          
          <div className="grid grid-cols-2 gap-4">
             <Input 
               label="Start Time" 
               type="time"
               required 
               value={formData.startTime} 
               onChange={(e) => setFormData({...formData, startTime: e.target.value})} 
             />
             <Input 
               label="End Time" 
               type="time"
               required 
               value={formData.endTime} 
               onChange={(e) => setFormData({...formData, endTime: e.target.value})} 
             />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <Input 
               label="Start Date" 
               type="date"
               required 
               value={formData.startDate} 
               onChange={(e) => setFormData({...formData, startDate: e.target.value})} 
             />
             <Input 
               label="End Date (Optional)" 
               type="date"
               value={formData.endDate} 
               onChange={(e) => setFormData({...formData, endDate: e.target.value})} 
             />
          </div>

          <div className="flex flex-col mb-4">
             <label className="mb-2 text-sm font-medium text-text-secondary">Days Active</label>
             <div className="flex flex-wrap gap-2">
                {daysOfWeek.map(day => (
                   <button
                     key={day}
                     type="button"
                     onClick={() => handleDayToggle(day)}
                     className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all duration-200 ${formData.days.includes(day) ? 'bg-accent/20 border-accent text-accent shadow-[0_0_10px_rgba(255,107,107,0.2)]' : 'bg-bg-surface border-border text-text-muted hover:border-text-secondary'}`}
                   >
                      {day}
                   </button>
                ))}
             </div>
          </div>

          {editingSchedule && (
             <div className="flex items-center mt-4">
               <input 
                 type="checkbox" 
                 id="activeStatus"
                 className="w-4 h-4 text-accent bg-bg-surface border-border rounded focus:ring-accent"
                 checked={formData.active}
                 onChange={(e) => setFormData({...formData, active: e.target.checked})}
               />
               <label htmlFor="activeStatus" className="ml-2 text-sm font-medium text-text-primary">
                 Batch is currently active
               </label>
             </div>
          )}

          <div className="flex justify-end pt-4 border-t border-border mt-6">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="mr-3">Cancel</Button>
            <Button type="submit">{editingSchedule ? 'Update Batch' : 'Create Batch'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
