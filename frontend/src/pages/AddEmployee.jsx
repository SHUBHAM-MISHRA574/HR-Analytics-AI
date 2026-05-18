import { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AddEmployee = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(s => s);
      
      const payload = {
        ...formData,
        skills: skillsArray,
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };

      await axios.post('http://localhost:5000/api/employees', payload, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '600px' }}>
      <div className="glass-panel" style={{ padding: '40px' }}>
        <h2 className="text-gradient" style={{ marginBottom: '24px' }}>Add New Employee</h2>
        
        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" className="glass-input" value={formData.name} onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" className="glass-input" value={formData.email} onChange={handleChange} required />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Department</label>
              <input type="text" name="department" className="glass-input" value={formData.department} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <input type="number" name="experience" className="glass-input" min="0" value={formData.experience} onChange={handleChange} required />
            </div>
          </div>
          
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input type="text" name="skills" className="glass-input" placeholder="e.g. React, Node.js, MongoDB" value={formData.skills} onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Performance Score (0-100)</label>
            <input type="number" name="performanceScore" className="glass-input" min="0" max="100" value={formData.performanceScore} onChange={handleChange} required />
          </div>
          
          <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
            <button type="button" className="glass-button" style={{ background: 'transparent', border: '1px solid var(--text-secondary)' }} onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="glass-button" style={{ flex: 1 }} disabled={loading}>
              {loading ? 'Adding...' : 'Save Employee Data'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
