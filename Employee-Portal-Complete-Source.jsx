// ============================================================================
// SMARTHR - EMPLOYEE PORTAL - COMPLETE SOURCE CODE
// ============================================================================
// File: employee-portal/src/config/supabase.js

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL;
const SUPABASE_KEY = process.env.REACT_APP_SUPABASE_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ============================================================================
// File: employee-portal/src/config/auth.js

import { supabase } from './supabase';

export const authService = {
  // Sign in employee
  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // Get current user
  async getCurrentUser() {
    const { data } = await supabase.auth.getUser();
    return data?.user;
  },

  // Get session
  async getSession() {
    const { data } = await supabase.auth.getSession();
    return data?.session;
  },

  // Forgot password
  async resetPassword(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    return { error };
  },
};

// ============================================================================
// File: employee-portal/src/context/AuthContext.jsx

import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../config/supabase';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    checkUser();

    // Listen for auth changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setUser(session.user);
          setRole('employee');
        } else {
          setUser(null);
          setRole(null);
        }
        setLoading(false);
      }
    );

    return () => listener?.subscription?.unsubscribe();
  }, []);

  const checkUser = async () => {
    const { data } = await supabase.auth.getUser();
    if (data?.user) {
      setUser(data.user);
      setRole('employee');
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (!error) {
      setUser(data.user);
      setRole('employee');
    }
    return { error };
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      setUser(null);
      setRole(null);
    }
    return { error };
  };

  const value = { user, loading, role, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// ============================================================================
// File: employee-portal/src/pages/Login/Login.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../config/supabase';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('employee@smarthr.com');
  const [password, setPassword] = useState('Employee@123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email || !password) {
        setError('Please fill all fields');
        setLoading(false);
        return;
      }

      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message || 'Invalid credentials');
      } else {
        // Redirect to dashboard
        navigate('/employee/dashboard');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>SmartHR</h1>
          <p>Employee Portal</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="test-credentials">
          Test: employee@smarthr.com / Employee@123
        </p>
      </div>
    </div>
  );
};

export default Login;

// ============================================================================
// File: employee-portal/src/pages/Dashboard/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [attendance, setAttendance] = useState(22);
  const [leaveBalance, setLeaveBalance] = useState(8);
  const [payslipDate, setPayslipDate] = useState('Nov 30, 2025');
  const [tasks, setTasks] = useState(2);

  return (
    <div className="dashboard">
      <h1>Employee Dashboard</h1>
      
      <div className="kpi-grid">
        <div className="kpi-card attendance">
          <div className="kpi-icon">📅</div>
          <h3>Attendance</h3>
          <p className="kpi-value">22/23</p>
          <p className="kpi-label">95% Present</p>
        </div>

        <div className="kpi-card leave">
          <div className="kpi-icon">🏖️</div>
          <h3>Leave Balance</h3>
          <p className="kpi-value">{leaveBalance}</p>
          <p className="kpi-label">Annual Leave</p>
        </div>

        <div className="kpi-card payslip">
          <div className="kpi-icon">💰</div>
          <h3>Next Payslip</h3>
          <p className="kpi-value">{payslipDate}</p>
          <p className="kpi-label">Available Soon</p>
        </div>

        <div className="kpi-card tasks">
          <div className="kpi-icon">⏳</div>
          <h3>Pending Tasks</h3>
          <p className="kpi-value">{tasks}</p>
          <p className="kpi-label">Awaiting Approval</p>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="action-btn mark-attendance">
            ✅ Mark Attendance
          </button>
          <button className="action-btn request-leave">
            📝 Request Leave
          </button>
          <button className="action-btn view-payslips">
            📄 View Payslips
          </button>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <table>
          <thead>
            <tr>
              <th>Activity</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Attendance Marked</td>
              <td>2025-11-05</td>
              <td><span className="status present">Present</span></td>
            </tr>
            <tr>
              <td>Leave Request Submitted</td>
              <td>2025-11-04</td>
              <td><span className="status pending">Pending</span></td>
            </tr>
            <tr>
              <td>Payslip Generated</td>
              <td>2025-10-31</td>
              <td><span className="status completed">Completed</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;

// ============================================================================
// File: employee-portal/src/pages/Profile/Profile.jsx

import React, { useState } from 'react';
import './Profile.css';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Employee',
    email: 'employee@smarthr.com',
    phone: '+91 9876543210',
    address: '123 Street Name',
    city: 'Hyderabad',
    state: 'Telangana',
    zipCode: '500001',
    employeeId: 'EMP-001',
    department: 'Engineering',
    designation: 'Software Developer',
    joinDate: 'January 15, 2023',
    manager: 'Sarah Manager',
  });

  const [editData, setEditData] = useState({ ...profile });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...profile });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleDownloadPDF = () => {
    // PDF download logic would go here
    alert('PDF download feature coming soon!');
  };

  return (
    <div className="profile">
      <div className="profile-header">
        <h1>Employee Profile</h1>
        <div className="profile-actions">
          {!isEditing && (
            <>
              <button onClick={handleEdit} className="btn-primary">
                ✏️ Edit Profile
              </button>
              <button onClick={handleDownloadPDF} className="btn-orange">
                📥 Download Profile (PDF)
              </button>
            </>
          )}
        </div>
      </div>

      {!isEditing ? (
        <div className="profile-view">
          <div className="profile-card">
            <div className="profile-avatar">JE</div>
            <div className="profile-info">
              <h2>{profile.name}</h2>
              <p>{profile.designation}</p>
              <p className="department">{profile.department}</p>
            </div>
            <div className="profile-details">
              <div className="detail-row">
                <span className="label">Employee ID:</span>
                <span>{profile.employeeId}</span>
              </div>
              <div className="detail-row">
                <span className="label">Email:</span>
                <span>{profile.email}</span>
              </div>
              <div className="detail-row">
                <span className="label">Phone:</span>
                <span>{profile.phone}</span>
              </div>
              <div className="detail-row">
                <span className="label">Location:</span>
                <span>{profile.city}, {profile.state}</span>
              </div>
              <div className="detail-row">
                <span className="label">Manager:</span>
                <span>{profile.manager}</span>
              </div>
            </div>
          </div>

          <div className="personal-info-section">
            <h3>Personal Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Address:</strong> {profile.address}
              </div>
              <div className="info-item">
                <strong>City:</strong> {profile.city}
              </div>
              <div className="info-item">
                <strong>State:</strong> {profile.state}
              </div>
              <div className="info-item">
                <strong>Zip Code:</strong> {profile.zipCode}
              </div>
            </div>
          </div>

          <div className="job-info-section">
            <h3>Job Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Designation:</strong> {profile.designation}
              </div>
              <div className="info-item">
                <strong>Department:</strong> {profile.department}
              </div>
              <div className="info-item">
                <strong>Join Date:</strong> {profile.joinDate}
              </div>
              <div className="info-item">
                <strong>Reporting To:</strong> {profile.manager}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="profile-edit">
          <form>
            <div className="form-section">
              <h3>Personal Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={editData.name.split(' ')[0]}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={editData.name.split(' ')[1] || ''}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={editData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={editData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={editData.city}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={editData.state}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Job Information (Read-Only)</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Employee ID</label>
                  <input
                    type="text"
                    value={editData.employeeId}
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    value={editData.department}
                    disabled
                  />
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" onClick={handleSave} className="btn-save">
                Save Changes
              </button>
              <button type="button" onClick={handleCancel} className="btn-cancel">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Profile;

// ============================================================================
// File: employee-portal/src/components/ProtectedRoute/ProtectedRoute.jsx

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/employee/login" />;
  }

  return children;
};

export default ProtectedRoute;

// ============================================================================
// File: employee-portal/src/hooks/useAuth.js

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// ============================================================================
// File: employee-portal/src/App.jsx

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Profile from './pages/Profile/Profile';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/employee/login" element={<Login />} />
          <Route
            path="/employee/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/employee/login" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

// ============================================================================
// File: employee-portal/src/App.css

.dashboard {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.dashboard h1 {
  font-size: 28px;
  margin-bottom: 20px;
  color: #333;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.kpi-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #0066cc;
}

.kpi-card.attendance {
  border-left-color: #22c55e;
}

.kpi-card.leave {
  border-left-color: #3b82f6;
}

.kpi-card.payslip {
  border-left-color: #f59e0b;
}

.kpi-card.tasks {
  border-left-color: #f97316;
}

.kpi-icon {
  font-size: 24px;
  margin-bottom: 10px;
}

.kpi-card h3 {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
}

.kpi-value {
  margin: 0 0 5px 0;
  font-size: 32px;
  font-weight: bold;
  color: #333;
}

.kpi-label {
  margin: 0;
  font-size: 12px;
  color: #999;
}

.quick-actions {
  margin-bottom: 30px;
}

.quick-actions h2 {
  font-size: 18px;
  margin-bottom: 15px;
}

.action-buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.action-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn.mark-attendance {
  background-color: #0066cc;
  color: white;
}

.action-btn.request-leave {
  background-color: #22c55e;
  color: white;
}

.action-btn.view-payslips {
  background-color: #f59e0b;
  color: white;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.recent-activity {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.recent-activity h2 {
  font-size: 18px;
  margin-bottom: 15px;
}

.recent-activity table {
  width: 100%;
  border-collapse: collapse;
}

.recent-activity thead {
  background-color: #f5f5f5;
}

.recent-activity th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #666;
  border-bottom: 2px solid #e5e5e5;
}

.recent-activity td {
  padding: 12px;
  border-bottom: 1px solid #e5e5e5;
}

.status {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.status.present {
  background-color: #dcfce7;
  color: #166534;
}

.status.pending {
  background-color: #fef3c7;
  color: #92400e;
}

.status.completed {
  background-color: #dcfce7;
  color: #166534;
}

// ============================================================================
// File: employee-portal/src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// ============================================================================
// File: employee-portal/src/index.css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f5f5f5;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}
