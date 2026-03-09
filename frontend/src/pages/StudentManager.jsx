import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { format } from 'date-fns';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { AttendanceSheet } from '../components/AttendanceSheet';
import { Loader } from '../components/Loader';

export const StudentManager = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  
  // Profile View State
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileStudent, setProfileStudent] = useState(null);
  const [profileAttendance, setProfileAttendance] = useState([]);
  const [profileLoading, setProfileLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicleAssigned: '',
    instructorName: '',
    status: 'active',
    totalDays: 26
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const { data } = await api.get('/students');
      setStudents(data);
    } catch (error) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        const { data: updatedStudent } = await api.put(`/students/${editingStudent._id}`, formData);
        toast.success('Student updated');
        // Instantly sync the profile view if it's currently open for this user
        if (profileStudent && profileStudent._id === updatedStudent._id) {
            setProfileStudent(updatedStudent);
        }
      } else {
        await api.post('/students', formData);
        toast.success('Student created');
      }
      setIsModalOpen(false);
      fetchStudents();
    } catch (error) {
       toast.error(error.response?.data?.message || 'Action failed');
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to remove this student?')) {
       try {
         await api.delete(`/students/${id}`);
         toast.success('Student removed');
         fetchStudents();
       } catch (error) {
         toast.error('Failed to remove student');
       }
    }
  };

  const viewProfile = async (student) => {
    setProfileStudent(student);
    setProfileLoading(true);
    setIsProfileModalOpen(true);
    try {
      const { data } = await api.get(`/attendance/student/${student._id}`);
      setProfileAttendance(data);
    } catch (error) {
      toast.error('Failed to load student profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const openModal = (student = null) => {
    if (student) {
      setEditingStudent(student);
      setFormData({
        name: student.name,
        phone: student.phone,
        vehicleAssigned: student.vehicleAssigned || '',
        instructorName: student.instructorName || '',
        status: student.status,
        totalDays: student.totalDays || 26
      });
    } else {
      setEditingStudent(null);
      setFormData({ name: '', phone: '', vehicleAssigned: '', instructorName: '', status: 'active', totalDays: 26 });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
        <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-accent to-[#FF4757] tracking-tight">Manage Students</h1>
        <Button onClick={() => openModal()} className="flex items-center shadow-[0_4px_14px_0_rgba(255,107,107,0.39)] hover:shadow-[0_6px_20px_rgba(255,107,107,0.5)] transition-all">
          <Plus className="w-4 h-4 mr-2" /> Add Student
        </Button>
      </div>

      <div className="bg-bg-surface rounded-card border border-border overflow-x-auto shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-bg-elevated border-b border-border text-sm uppercase tracking-wider">
            <tr>
              <th className="p-4 font-medium text-text-muted">Name</th>
              <th className="p-4 font-medium text-text-muted">Phone</th>
              <th className="p-4 font-medium text-text-muted">Instructor</th>
              <th className="p-4 font-medium text-text-muted">Plan</th>
              <th className="p-4 font-medium text-text-muted">Progress</th>
              <th className="p-4 font-medium text-text-muted">Status</th>
              <th className="p-4 font-medium text-text-muted">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" className="p-8"><Loader message="Loading students..." /></td></tr>
            ) : students.length === 0 ? (
              <tr><td colSpan="7" className="p-4 text-center text-text-muted">No students found.</td></tr>
            ) : (
              students.map((st) => (
                <tr key={st._id} className="border-b border-border last:border-0 hover:bg-bg-elevated hover:scale-[1.02] hover:shadow-lg transition-all duration-300 relative z-0 hover:z-10 cursor-pointer">
                  <td className="p-4 font-medium text-text-primary">{st.name}</td>
                  <td className="p-4 text-text-secondary tracking-wide">{st.phone}</td>
                  <td className="p-4 text-text-secondary">
                     {st.instructorName ? (
                         <span className="flex items-center gap-1">
                             <div className="w-1.5 h-1.5 rounded-full bg-info animate-pulse"></div>
                             {st.instructorName}
                         </span>
                     ) : (
                         <span className="text-text-muted italic text-xs">Unassigned</span>
                     )}
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-bg-surface border border-border text-xs rounded-full font-semibold shadow-inner">
                      {st.totalDays}-Day Plan
                    </span>
                  </td>
                  <td className="p-4">
                     <span className="text-sm font-medium tracking-wide">
                       {st.daysCompleted} / {st.totalDays} Days
                     </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 text-xs rounded-full uppercase font-bold tracking-wider shadow-sm
                      ${st.status === 'active' ? 'bg-info/20 text-info border border-info/30' : 
                        st.status === 'completed' ? 'bg-success/20 text-success border border-success/30' : 'bg-error/20 text-error border border-error/30'}
                    `}>
                      {st.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => viewProfile(st)} className="text-text-muted hover:text-info transition-colors" title="View Profile">
                      <Eye className="w-5 h-5" />
                    </button>
                    <button onClick={() => openModal(st)} className="text-text-muted hover:text-accent transition-colors" title="Edit">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(st._id)} className="text-text-muted hover:text-error transition-colors" title="Delete">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* CRUD Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingStudent ? "Edit Student" : "New Student"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Full Name" 
            required 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
          />
          <Input 
            label="Phone Number" 
            type="tel" 
            required 
            value={formData.phone} 
            onChange={(e) => setFormData({...formData, phone: e.target.value})} 
          />
          <Input 
            label="Vehicle Assigned (Optional)" 
            value={formData.vehicleAssigned} 
            onChange={(e) => setFormData({...formData, vehicleAssigned: e.target.value})} 
          />
          <Input 
            label="Instructor Name (Optional)" 
            value={formData.instructorName} 
            onChange={(e) => setFormData({...formData, instructorName: e.target.value})} 
          />
          <div className="flex flex-col mb-4">
             <label className="mb-2 text-sm font-medium text-text-secondary">Training Plan (Duration)</label>
             <select 
               className="input-field"
               value={formData.totalDays}
               onChange={(e) => setFormData({...formData, totalDays: Number(e.target.value)})}
             >
               <option value={13}>13 Days Plan</option>
               <option value={26}>26 Days Plan</option>
             </select>
          </div>

          {editingStudent && (
             <div className="flex flex-col mb-4">
               <label className="mb-2 text-sm font-medium text-text-secondary">Status</label>
               <select 
                 className="input-field"
                 value={formData.status}
                 onChange={(e) => setFormData({...formData, status: e.target.value})}
               >
                 <option value="active">Active</option>
                 <option value="completed">Completed</option>
                 <option value="dropped">Dropped</option>
               </select>
             </div>
          )}
          <div className="flex justify-end pt-4 border-t border-border mt-6">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)} className="mr-3">Cancel</Button>
            <Button type="submit">{editingStudent ? 'Save Changes' : 'Create Student'}</Button>
          </div>
        </form>
      </Modal>
      {/* Student Profile Modal */}
      <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title="Student Profile" maxWidth="max-w-3xl">
        {profileLoading ? (
          <Loader message="Loading student profile..." />
        ) : profileStudent ? (
          <div className="space-y-6">
            <div className="bg-bg-surface p-5 rounded-xl border border-border grid grid-cols-2 gap-6 text-sm shadow-inner">
              <div>
                <p className="text-text-muted">Full Name</p>
                <p className="font-semibold">{profileStudent.name}</p>
              </div>
              <div>
                <p className="text-text-muted">Phone Number</p>
                <p className="font-semibold">{profileStudent.phone}</p>
              </div>
              <div>
                <p className="text-text-muted">Training Plan</p>
                <p className="font-semibold">{profileStudent.totalDays}-Day Plan</p>
              </div>
              <div>
                <p className="text-text-muted">Assigned Vehicle</p>
                <p className="font-semibold">{profileStudent.vehicleAssigned || 'None'}</p>
              </div>
              <div>
                <p className="text-text-muted">Instructor</p>
                <p className="font-semibold">{profileStudent.instructorName || 'Unassigned'}</p>
              </div>
              <div className="col-span-2 mt-4 pt-4 border-t border-border flex justify-between items-center">
                <span className="text-text-muted uppercase tracking-wider font-semibold text-xs">Overall Progress</span>
                <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#FF4757] drop-shadow-sm">{profileStudent.daysCompleted} / {profileStudent.totalDays} Days Completed</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-text-primary border-b border-border pb-2">Attendance History</h3>
              {profileAttendance.length === 0 ? (
                <p className="text-text-muted text-sm text-center py-4 bg-bg-surface rounded border border-border">No attendance recorded yet.</p>
              ) : (
                <div className="overflow-x-auto w-full">
                  <AttendanceSheet totalDays={profileStudent.totalDays || 26} attendanceRecords={profileAttendance} />
                </div>
              )}
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={() => setIsProfileModalOpen(false)} variant="secondary">Close</Button>
            </div>
          </div>
        ) : null}
      </Modal>

    </div>
  );
};
