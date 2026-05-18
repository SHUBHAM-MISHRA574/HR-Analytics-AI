import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Search, BrainCircuit, X } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const fetchEmployees = async (query = '') => {
    try {
      setLoading(true);
      const url = query 
        ? `http://localhost:5000/api/employees/search?department=${query}` 
        : `http://localhost:5000/api/employees`;
        
      const { data } = await axios.get(url, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [user]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEmployees(searchTerm);
  };

  const getAIRecommendation = async (employee) => {
    try {
      setAiLoading(true);
      setSelectedEmployee(employee);
      const { data } = await axios.post(
        'http://localhost:5000/api/ai/recommend',
        employee,
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );
      setRecommendation(data);
    } catch (error) {
      console.error('AI Error', error);
      alert('Failed to get AI recommendation');
    } finally {
      setAiLoading(false);
    }
  };

  const closeModal = () => {
    setRecommendation(null);
    setSelectedEmployee(null);
  };

  return (
    <div className="container animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 className="text-gradient">Employee Directory</h2>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="text" 
            className="glass-input" 
            placeholder="Search by Department..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '250px' }}
          />
          <button type="submit" className="glass-button">
            <Search size={18} />
          </button>
        </form>
      </div>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Loading employees...</div>
        ) : employees.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>No employees found.</div>
        ) : (
          <table className="glass-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Performance</th>
                <th>Experience</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td>
                    <div><strong>{emp.name}</strong></div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{emp.email}</div>
                  </td>
                  <td>{emp.department}</td>
                  <td>
                    <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: '4px', 
                      background: emp.performanceScore >= 80 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                      color: emp.performanceScore >= 80 ? 'var(--success)' : 'var(--warning)'
                    }}>
                      {emp.performanceScore}/100
                    </span>
                  </td>
                  <td>{emp.experience} Years</td>
                  <td>
                    <button 
                      onClick={() => getAIRecommendation(emp)} 
                      className="glass-button" 
                      style={{ padding: '6px 12px', fontSize: '12px', background: 'rgba(167, 139, 250, 0.2)', color: '#a78bfa', border: '1px solid rgba(167, 139, 250, 0.3)' }}
                      disabled={aiLoading && selectedEmployee?._id === emp._id}
                    >
                      {aiLoading && selectedEmployee?._id === emp._id ? 'Analyzing...' : <><BrainCircuit size={14} /> AI Analyze</>}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* AI Recommendation Modal */}
      {selectedEmployee && recommendation && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50
        }} onClick={closeModal}>
          <div className="glass-panel animate-fade-in" style={{ width: '600px', maxWidth: '90%', maxHeight: '90vh', overflowY: 'auto', padding: '32px', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <button onClick={closeModal} style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
              <X size={24} />
            </button>
            <h3 style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BrainCircuit color="#a78bfa" /> AI Analysis: {selectedEmployee.name}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Based on performance, skills, and experience</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--success)' }}>
                <h4 style={{ marginBottom: '8px' }}>Promotion Recommendation</h4>
                <p style={{ fontSize: '14px', lineHeight: 1.5 }}>{recommendation.promotion}</p>
              </div>
              
              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--accent-color)' }}>
                <h4 style={{ marginBottom: '8px' }}>Employee Ranking / Assessment</h4>
                <p style={{ fontSize: '14px', lineHeight: 1.5 }}>{recommendation.ranking}</p>
              </div>

              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--warning)' }}>
                <h4 style={{ marginBottom: '8px' }}>Training Suggestions</h4>
                <p style={{ fontSize: '14px', lineHeight: 1.5 }}>{recommendation.training}</p>
              </div>

              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid #a78bfa' }}>
                <h4 style={{ marginBottom: '8px' }}>General Feedback</h4>
                <p style={{ fontSize: '14px', lineHeight: 1.5 }}>{recommendation.feedback}</p>
              </div>
            </div>
            
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={closeModal} className="glass-button">Close Analysis</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
