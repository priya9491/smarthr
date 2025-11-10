// ============================================================================
// SMARTHR - COMPLETE ADMIN DASHBOARD + ALL PAGES + COMPONENTS
// ============================================================================

// ============================================================================
// File: admin-portal/src/pages/Dashboard/Dashboard.jsx
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalEmployees: 156,
    presentToday: 142,
    pendingLeaves: 23,
    payrollPending: 12,
    departments: 8,
    activeUsers: 45,
  });

  const [employees, setEmployees] = useState([
    { id: 1, name: 'John Employee', email: 'john@smarthr.com', dept: 'Engineering', role: 'Developer' },
    { id: 2, name: 'Jane Manager', email: 'jane@smarthr.com', dept: 'HR', role: 'Manager' },
    { id: 3, name: 'Mike Developer', email: 'mike@smarthr.com', dept: 'Engineering', role: 'Developer' },
    { id: 4, name: 'Sarah Designer', email: 'sarah@smarthr.com', dept: 'Design', role: 'Designer' },
    { id: 5, name: 'Tom Analyst', email: 'tom@smarthr.com', dept: 'Analytics', role: 'Analyst' },
  ]);

  const [leaves, setLeaves] = useState([
    { id: 1, employee: 'John Employee', type: 'Vacation', from: '2025-11-15', to: '2025-11-20', status: 'Pending' },
    { id: 2, employee: 'Jane Manager', type: 'Sick', from: '2025-11-10', to: '2025-11-10', status: 'Approved' },
    { id: 3, employee: 'Mike Developer', type: 'Casual', from: '2025-11-12', to: '2025-11-13', status: 'Pending' },
  ]);

  const [attendance, setAttendance] = useState([
    { id: 1, employee: 'John Employee', date: '2025-11-06', status: 'Present', time: '09:00 AM' },
    { id: 2, employee: 'Jane Manager', date: '2025-11-06', status: 'Present', time: '08:45 AM' },
    { id: 3, employee: 'Mike Developer', date: '2025-11-06', status: 'Absent', time: '-' },
    { id: 4, employee: 'Sarah Designer', date: '2025-11-06', status: 'Present', time: '09:15 AM' },
  ]);

  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dept: '',
    role: '',
  });

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setEmployees([
        ...employees,
        { id: employees.length + 1, ...formData }
      ]);
      setFormData({ name: '', email: '', dept: '', role: '' });
      setShowAddEmployee(false);
      alert('Employee added successfully!');
    }
  };

  const handleDeleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
    alert('Employee deleted!');
  };

  const handleApproveLeave = (id) => {
    setLeaves(leaves.map(leave =>
      leave.id === id ? { ...leave, status: 'Approved' } : leave
    ));
    alert('Leave approved!');
  };

  const handleRejectLeave = (id) => {
    setLeaves(leaves.filter(leave => leave.id !== id));
    alert('Leave rejected!');
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p className="subtitle">SmartHR Administration Panel</p>
      </div>

      {/* KPI CARDS */}
      <div className="kpi-section">
        <h2>Key Metrics</h2>
        <div className="kpi-grid">
          <div className="kpi-card total-employees">
            <div className="kpi-icon">👥</div>
            <h3>Total Employees</h3>
            <p className="kpi-value">{stats.totalEmployees}</p>
            <p className="kpi-change">↑ 5 this month</p>
          </div>

          <div className="kpi-card present-today">
            <div className="kpi-icon">✅</div>
            <h3>Present Today</h3>
            <p className="kpi-value">{stats.presentToday}</p>
            <p className="kpi-change">{Math.round((stats.presentToday / stats.totalEmployees) * 100)}% Attendance</p>
          </div>

          <div className="kpi-card pending-leaves">
            <div className="kpi-icon">📋</div>
            <h3>Pending Leaves</h3>
            <p className="kpi-value">{stats.pendingLeaves}</p>
            <p className="kpi-change">Need approval</p>
          </div>

          <div className="kpi-card payroll-pending">
            <div className="kpi-icon">💰</div>
            <h3>Payroll Pending</h3>
            <p className="kpi-value">{stats.payrollPending}</p>
            <p className="kpi-change">Process before month end</p>
          </div>
        </div>
      </div>

      {/* ATTENDANCE TODAY */}
      <div className="section">
        <div className="section-header">
          <h2>Today's Attendance</h2>
          <button className="btn-secondary">View Report</button>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Status</th>
                <th>Check-In Time</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map(record => (
                <tr key={record.id}>
                  <td>{record.employee}</td>
                  <td>{record.date}</td>
                  <td>
                    <span className={`status ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>
                  <td>{record.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PENDING LEAVES */}
      <div className="section">
        <div className="section-header">
          <h2>Pending Leave Requests</h2>
          <button className="btn-secondary">View All</button>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map(leave => (
                <tr key={leave.id}>
                  <td>{leave.employee}</td>
                  <td>{leave.type}</td>
                  <td>{leave.from}</td>
                  <td>{leave.to}</td>
                  <td>
                    <span className={`status ${leave.status.toLowerCase()}`}>
                      {leave.status}
                    </span>
                  </td>
                  <td>
                    {leave.status === 'Pending' && (
                      <>
                        <button
                          className="btn-small btn-approve"
                          onClick={() => handleApproveLeave(leave.id)}
                        >
                          Approve
                        </button>
                        <button
                          className="btn-small btn-reject"
                          onClick={() => handleRejectLeave(leave.id)}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* EMPLOYEES MANAGEMENT */}
      <div className="section">
        <div className="section-header">
          <h2>Employee Directory</h2>
          <button
            className="btn-primary"
            onClick={() => setShowAddEmployee(!showAddEmployee)}
          >
            + Add Employee
          </button>
        </div>

        {showAddEmployee && (
          <div className="add-employee-form">
            <h3>Add New Employee</h3>
            <form onSubmit={handleAddEmployee}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    value={formData.dept}
                    onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Add Employee</button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowAddEmployee(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.dept}</td>
                  <td>{employee.role}</td>
                  <td>
                    <button className="btn-small btn-edit">Edit</button>
                    <button
                      className="btn-small btn-delete"
                      onClick={() => handleDeleteEmployee(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

// ============================================================================
// File: admin-portal/src/pages/Dashboard/Dashboard.css
// ============================================================================

.admin-dashboard {
  padding: 30px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.dashboard-header {
  margin-bottom: 40px;
}

.dashboard-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: #1a202c;
  margin-bottom: 5px;
}

.dashboard-header .subtitle {
  color: #718096;
  font-size: 14px;
}

/* KPI SECTION */
.kpi-section h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #1a202c;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.kpi-card {
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #3182ce;
  transition: all 0.3s ease;
}

.kpi-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.kpi-card.total-employees {
  border-left-color: #667eea;
}

.kpi-card.present-today {
  border-left-color: #48bb78;
}

.kpi-card.pending-leaves {
  border-left-color: #ed8936;
}

.kpi-card.payroll-pending {
  border-left-color: #ed64a6;
}

.kpi-icon {
  font-size: 28px;
  margin-bottom: 10px;
}

.kpi-card h3 {
  margin: 0 0 15px 0;
  color: #718096;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.kpi-value {
  margin: 0 0 8px 0;
  font-size: 36px;
  font-weight: 700;
  color: #1a202c;
}

.kpi-change {
  margin: 0;
  color: #48bb78;
  font-size: 12px;
  font-weight: 500;
}

/* SECTIONS */
.section {
  background: white;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 30px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #1a202c;
  margin: 0;
}

/* BUTTONS */
.btn-primary,
.btn-secondary,
.btn-small {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: #3182ce;
  color: white;
}

.btn-primary:hover {
  background-color: #2c5aa0;
}

.btn-secondary {
  background-color: #e2e8f0;
  color: #2d3748;
}

.btn-secondary:hover {
  background-color: #cbd5e0;
}

.btn-small {
  padding: 6px 12px;
  font-size: 12px;
  margin-right: 5px;
}

.btn-approve {
  background-color: #48bb78;
  color: white;
}

.btn-approve:hover {
  background-color: #38a169;
}

.btn-reject,
.btn-delete {
  background-color: #f56565;
  color: white;
}

.btn-reject:hover,
.btn-delete:hover {
  background-color: #e53e3e;
}

.btn-edit {
  background-color: #4299e1;
  color: white;
}

.btn-edit:hover {
  background-color: #3182ce;
}

/* TABLES */
.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table thead {
  background-color: #f7fafc;
}

.data-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #2d3748;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 2px solid #e2e8f0;
}

.data-table td {
  padding: 12px;
  border-bottom: 1px solid #e2e8f0;
  color: #2d3748;
}

.data-table tbody tr:hover {
  background-color: #f7fafc;
}

.status {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.status.present {
  background-color: #c6f6d5;
  color: #22543d;
}

.status.absent {
  background-color: #fed7d7;
  color: #742a2a;
}

.status.pending {
  background-color: #feebc8;
  color: #7c2d12;
}

.status.approved {
  background-color: #c6f6d5;
  color: #22543d;
}

/* ADD EMPLOYEE FORM */
.add-employee-form {
  background-color: #f7fafc;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.add-employee-form h3 {
  margin: 0 0 15px 0;
  color: #1a202c;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 5px;
  font-size: 14px;
  font-weight: 500;
  color: #2d3748;
}

.form-group input {
  padding: 10px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  font-size: 14px;
}

.form-group input:focus {
  outline: none;
  border-color: #3182ce;
  box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1);
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

@media (max-width: 768px) {
  .admin-dashboard {
    padding: 15px;
  }

  .kpi-grid {
    grid-template-columns: 1fr;
  }

  .kpi-card {
    padding: 15px;
  }

  .kpi-value {
    font-size: 28px;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .btn-primary {
    margin-top: 10px;
    width: 100%;
  }
}

// ============================================================================
// File: admin-portal/src/components/Sidebar/Sidebar.jsx
// ============================================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ onLogout }) => {
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', icon: '📊', path: '/admin/dashboard' },
    { label: 'Team', icon: '👥', path: '/admin/team' },
    { label: 'Attendance', icon: '✅', path: '/admin/attendance' },
    { label: 'Leaves', icon: '📋', path: '/admin/leaves' },
    { label: 'Payroll', icon: '💰', path: '/admin/payroll' },
    { label: 'Reports', icon: '📈', path: '/admin/reports' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">SmartHR</div>
        <p className="admin-label">Admin</p>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={onLogout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

// ============================================================================
// File: admin-portal/src/components/Sidebar/Sidebar.css
// ============================================================================

.sidebar {
  width: 260px;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  position: fixed;
  left: 0;
  top: 0;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
}

.sidebar-header {
  margin-bottom: 30px;
  text-align: center;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 5px;
}

.admin-label {
  margin: 0;
  font-size: 12px;
  opacity: 0.9;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.sidebar-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  border-radius: 8px;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.8);
  transition: all 0.3s ease;
  font-weight: 500;
}

.menu-item:hover,
.menu-item.active {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
}

.menu-icon {
  font-size: 18px;
}

.menu-label {
  flex: 1;
}

.sidebar-footer {
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.logout-btn {
  width: 100%;
  padding: 10px;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background-color: rgba(255, 255, 255, 0.3);
}

// ============================================================================
// File: admin-portal/src/components/TopBar/TopBar.jsx
// ============================================================================

import React, { useState } from 'react';
import './TopBar.css';

const TopBar = ({ userName, onLogout, onThemeToggle }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h1 className="page-title">SmartHR Admin Portal</h1>
      </div>

      <div className="topbar-right">
        <button className="theme-toggle" onClick={onThemeToggle}>
          🌙 Dark Mode
        </button>

        <div className="user-section">
          <div className="avatar">A</div>
          <div className="user-info">
            <p className="user-name">{userName || 'Admin'}</p>
            <p className="user-role">Administrator</p>
          </div>

          <button
            className="dropdown-toggle"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            ▼
          </button>

          {showDropdown && (
            <div className="dropdown-menu">
              <a href="#profile" className="dropdown-item">
                👤 Profile
              </a>
              <a href="#settings" className="dropdown-item">
                ⚙️ Settings
              </a>
              <button className="dropdown-item logout" onClick={onLogout}>
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopBar;

// ============================================================================
// File: admin-portal/src/components/TopBar/TopBar.css
// ============================================================================

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 15px 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  right: 0;
  left: 260px;
  z-index: 100;
}

.topbar-left {
  flex: 1;
}

.page-title {
  margin: 0;
  font-size: 20px;
  color: #1a202c;
  font-weight: 600;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.theme-toggle {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.theme-toggle:hover {
  background-color: #f0f0f0;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-info p {
  margin: 0;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #1a202c;
}

.user-role {
  font-size: 12px;
  color: #718096;
}

.dropdown-toggle {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 12px;
  color: #718096;
  padding: 5px;
}

.dropdown-menu {
  position: absolute;
  top: 50px;
  right: 0;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 150px;
  z-index: 1000;
}

.dropdown-item {
  display: block;
  width: 100%;
  padding: 12px 16px;
  text-align: left;
  border: none;
  background: none;
  cursor: pointer;
  color: #2d3748;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.dropdown-item:hover {
  background-color: #f7fafc;
}

.dropdown-item.logout {
  color: #f56565;
}

@media (max-width: 768px) {
  .topbar {
    left: 0;
    flex-direction: column;
    gap: 10px;
  }

  .user-info {
    display: none;
  }
}
