// ============================================================================
// SMARTHR - COMPLETE EMPLOYEE DASHBOARD + ALL PAGES + COMPONENTS
// ============================================================================

// ============================================================================
// File: employee-portal/src/pages/Dashboard/EmployeeDashboard.jsx
// COMPLETE EMPLOYEE DASHBOARD WITH ALL FEATURES
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmployeeDashboard.css';

const EmployeeDashboard = () => {
  const navigate = useNavigate();

  // State for dashboard data
  const [dashboardData, setDashboardData] = useState({
    name: 'John Employee',
    employeeId: 'EMP-001',
    email: 'employee@smarthr.com',
    attendance: 22,
    totalDays: 23,
    attendancePercent: 95.65,
    leaveBalance: 8,
    nextPayslip: 'Nov 30, 2025',
    payslipStatus: 'Available Soon',
    pendingTasks: 2,
    taskLabel: 'Awaiting Approval',
  });

  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [attendanceForm, setAttendanceForm] = useState({
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
    notes: '',
  });

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, activity: 'Attendance Marked', date: '2025-11-05', status: 'Present' },
    { id: 2, activity: 'Leave Request Submitted', date: '2025-11-04', status: 'Pending' },
    { id: 3, activity: 'Payslip Generated', date: '2025-10-31', status: 'Completed' },
    { id: 4, activity: 'Performance Review', date: '2025-10-28', status: 'Pending' },
    { id: 5, activity: 'Holiday Added', date: '2025-10-25', status: 'Completed' },
    { id: 6, activity: 'Attendance Marked', date: '2025-11-03', status: 'Present' },
    { id: 7, activity: 'Leave Approved', date: '2025-10-20', status: 'Completed' },
    { id: 8, activity: 'Task Assigned', date: '2025-10-15', status: 'Completed' },
  ]);

  // Handle attendance submission
  const handleMarkAttendance = (e) => {
    e.preventDefault();
    alert(`✅ Attendance marked as ${attendanceForm.status} for ${attendanceForm.date}`);
    setShowAttendanceModal(false);
    
    // Update attendance count
    if (attendanceForm.status === 'Present') {
      setDashboardData({
        ...dashboardData,
        attendance: dashboardData.attendance + 1,
        attendancePercent: Math.round((dashboardData.attendance + 1) / dashboardData.totalDays * 100),
      });
    }

    // Add to recent activity
    setRecentActivity([
      {
        id: recentActivity.length + 1,
        activity: 'Attendance Marked',
        date: attendanceForm.date,
        status: attendanceForm.status,
      },
      ...recentActivity,
    ]);
  };

  // Navigation handlers
  const handleRequestLeave = () => {
    navigate('/employee/leaves');
  };

  const handleViewPayslips = () => {
    navigate('/employee/payslips');
  };

  return (
    <div className="employee-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome, {dashboardData.name}</h1>
          <p className="subtitle">Employee ID: {dashboardData.employeeId}</p>
        </div>
        <div className="header-date">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="kpi-section">
        <h2>Your Metrics</h2>
        <div className="kpi-grid">
          {/* Attendance Card */}
          <div className="kpi-card attendance-card">
            <div className="kpi-header">
              <div className="kpi-icon">📅</div>
              <h3>Attendance</h3>
            </div>
            <div className="kpi-content">
              <p className="kpi-value">{dashboardData.attendance}/{dashboardData.totalDays}</p>
              <p className="kpi-percentage" style={{ color: '#22c55e' }}>
                {dashboardData.attendancePercent}% Present
              </p>
            </div>
          </div>

          {/* Leave Balance Card */}
          <div className="kpi-card leave-card">
            <div className="kpi-header">
              <div className="kpi-icon">🏖️</div>
              <h3>Leave Balance</h3>
            </div>
            <div className="kpi-content">
              <p className="kpi-value">{dashboardData.leaveBalance}</p>
              <p className="kpi-label">Annual Leave</p>
            </div>
          </div>

          {/* Payslip Card */}
          <div className="kpi-card payslip-card">
            <div className="kpi-header">
              <div className="kpi-icon">💰</div>
              <h3>Next Payslip</h3>
            </div>
            <div className="kpi-content">
              <p className="kpi-value">{dashboardData.nextPayslip}</p>
              <p className="kpi-label">{dashboardData.payslipStatus}</p>
            </div>
          </div>

          {/* Tasks Card */}
          <div className="kpi-card tasks-card">
            <div className="kpi-header">
              <div className="kpi-icon">⏳</div>
              <h3>Pending Tasks</h3>
            </div>
            <div className="kpi-content">
              <p className="kpi-value">{dashboardData.pendingTasks}</p>
              <p className="kpi-label">{dashboardData.taskLabel}</p>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions-section">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button
            className="action-btn mark-attendance-btn"
            onClick={() => setShowAttendanceModal(true)}
          >
            <span className="btn-icon">✅</span>
            <span className="btn-text">Mark Attendance</span>
          </button>
          <button
            className="action-btn request-leave-btn"
            onClick={handleRequestLeave}
          >
            <span className="btn-icon">📝</span>
            <span className="btn-text">Request Leave</span>
          </button>
          <button
            className="action-btn view-payslips-btn"
            onClick={handleViewPayslips}
          >
            <span className="btn-icon">📄</span>
            <span className="btn-text">View Payslips</span>
          </button>
        </div>
      </div>

      {/* RECENT ACTIVITY */}
      <div className="recent-activity-section">
        <h2>Recent Activity</h2>
        <div className="table-wrapper">
          <table className="activity-table">
            <thead>
              <tr>
                <th>Activity</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((item) => (
                <tr key={item.id}>
                  <td className="activity-name">{item.activity}</td>
                  <td className="activity-date">{item.date}</td>
                  <td className="activity-status">
                    <span className={`status-badge ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ATTENDANCE MODAL */}
      {showAttendanceModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Mark Attendance</h2>
              <button
                className="modal-close"
                onClick={() => setShowAttendanceModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleMarkAttendance}>
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={attendanceForm.date}
                    readOnly
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={attendanceForm.status}
                    onChange={(e) =>
                      setAttendanceForm({
                        ...attendanceForm,
                        status: e.target.value,
                      })
                    }
                    className="form-input"
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Work from Home">Work from Home</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Notes (Optional)</label>
                  <textarea
                    value={attendanceForm.notes}
                    onChange={(e) =>
                      setAttendanceForm({
                        ...attendanceForm,
                        notes: e.target.value,
                      })
                    }
                    className="form-input"
                    rows="3"
                    placeholder="Add any notes..."
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="btn-confirm">
                    ✓ Confirm
                  </button>
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => setShowAttendanceModal(false)}
                  >
                    ✕ Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;

// ============================================================================
// File: employee-portal/src/pages/Dashboard/EmployeeDashboard.css
// ============================================================================

.employee-dashboard {
  padding: 30px;
  background-color: #f5f7fa;
  min-height: 100vh;
  max-width: 1400px;
  margin: 0 auto;
}

/* HEADER */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 2px solid #e2e8f0;
}

.header-content h1 {
  margin: 0 0 5px 0;
  font-size: 32px;
  font-weight: 700;
  color: #1a202c;
}

.header-content .subtitle {
  margin: 0;
  color: #718096;
  font-size: 14px;
}

.header-date {
  font-size: 14px;
  color: #718096;
  font-weight: 500;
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
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.kpi-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-left: 5px solid #0066cc;
}

.kpi-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
}

.kpi-card.attendance-card {
  border-left-color: #22c55e;
}

.kpi-card.leave-card {
  border-left-color: #3b82f6;
}

.kpi-card.payslip-card {
  border-left-color: #f59e0b;
}

.kpi-card.tasks-card {
  border-left-color: #f97316;
}

.kpi-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.kpi-icon {
  font-size: 32px;
}

.kpi-card h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #718096;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.kpi-content {
  padding-top: 8px;
}

.kpi-value {
  margin: 0 0 8px 0;
  font-size: 36px;
  font-weight: 700;
  color: #1a202c;
}

.kpi-percentage,
.kpi-label {
  margin: 0;
  font-size: 13px;
  color: #718096;
  font-weight: 500;
}

/* QUICK ACTIONS */
.quick-actions-section {
  margin-bottom: 40px;
}

.quick-actions-section h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #1a202c;
}

.action-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 32px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 160px;
  color: white;
}

.mark-attendance-btn {
  background: linear-gradient(135deg, #0066cc, #0052a3);
}

.mark-attendance-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 102, 204, 0.3);
}

.request-leave-btn {
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.request-leave-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(34, 197, 94, 0.3);
}

.view-payslips-btn {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.view-payslips-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(245, 158, 11, 0.3);
}

.btn-icon {
  font-size: 28px;
}

.btn-text {
  font-size: 14px;
}

/* RECENT ACTIVITY */
.recent-activity-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.recent-activity-section h2 {
  margin: 0 0 20px 0;
  font-size: 20px;
  font-weight: 600;
  color: #1a202c;
}

.table-wrapper {
  overflow-x: auto;
}

.activity-table {
  width: 100%;
  border-collapse: collapse;
}

.activity-table thead {
  background-color: #f7fafc;
}

.activity-table th {
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;
  color: #2d3748;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 2px solid #e2e8f0;
}

.activity-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #e2e8f0;
  color: #2d3748;
}

.activity-table tbody tr:hover {
  background-color: #f7fafc;
}

.activity-name {
  font-weight: 500;
}

.activity-date {
  color: #718096;
  font-size: 14px;
}

.status-badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.status-badge.present {
  background-color: #dcfce7;
  color: #166534;
}

.status-badge.pending {
  background-color: #fef3c7;
  color: #92400e;
}

.status-badge.completed {
  background-color: #dcfce7;
  color: #166534;
}

/* MODAL */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-width: 500px;
  width: 90%;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid #e2e8f0;
}

.modal-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
}

.modal-close {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #718096;
}

.modal-body {
  padding: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #2d3748;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: #0066cc;
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
}

.modal-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.btn-confirm,
.btn-cancel {
  flex: 1;
  padding: 12px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-confirm {
  background-color: #22c55e;
  color: white;
}

.btn-confirm:hover {
  background-color: #16a34a;
}

.btn-cancel {
  background-color: #e2e8f0;
  color: #2d3748;
}

.btn-cancel:hover {
  background-color: #cbd5e0;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .employee-dashboard {
    padding: 16px;
  }

  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .kpi-grid {
    grid-template-columns: 1fr;
  }

  .action-buttons {
    flex-direction: column;
  }

  .action-btn {
    width: 100%;
    min-width: unset;
  }

  .activity-table th,
  .activity-table td {
    padding: 10px 12px;
    font-size: 12px;
  }
}

// ============================================================================
// File: employee-portal/src/components/EmployeeLayout/EmployeeLayout.jsx
// ============================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmployeeLayout.css';

const EmployeeLayout = ({ children, userName }) => {
  const navigate = useNavigate();
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/employee/login');
  };

  const navigationItems = [
    { label: 'Dashboard', icon: '📊', path: '/employee/dashboard' },
    { label: 'Profile', icon: '👤', path: '/employee/profile' },
    { label: 'Leaves', icon: '📋', path: '/employee/leaves' },
    { label: 'Payslips', icon: '💰', path: '/employee/payslips' },
  ];

  return (
    <div className="employee-layout">
      {/* TOP BAR */}
      <div className="employee-topbar">
        <div className="topbar-left">
          <div className="logo">SmartHR</div>
          <span className="role-badge">Employee</span>
        </div>

        <div className="topbar-right">
          <div className="user-menu">
            <button
              className="user-button"
              onClick={() => setShowUserDropdown(!showUserDropdown)}
            >
              <div className="user-avatar">JE</div>
              <span className="user-name">{userName || 'John Employee'}</span>
              <span className="dropdown-icon">▼</span>
            </button>

            {showUserDropdown && (
              <div className="user-dropdown">
                <a href="/employee/profile" className="dropdown-link">
                  👤 Profile
                </a>
                <a href="/employee/settings" className="dropdown-link">
                  ⚙️ Settings
                </a>
                <button className="dropdown-link logout" onClick={handleLogout}>
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="employee-main">
        <div className="employee-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default EmployeeLayout;

// ============================================================================
// File: employee-portal/src/components/EmployeeLayout/EmployeeLayout.css
// ============================================================================

.employee-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* TOPBAR */
.employee-topbar {
  background: white;
  padding: 16px 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  color: #0066cc;
}

.role-badge {
  background-color: #dbeafe;
  color: #0066cc;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* USER MENU */
.user-menu {
  position: relative;
}

.user-button {
  display: flex;
  align-items: center;
  gap: 12px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.user-button:hover {
  background-color: #f7fafc;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0066cc, #0052a3);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #2d3748;
}

.dropdown-icon {
  font-size: 12px;
  color: #718096;
}

.user-dropdown {
  position: absolute;
  top: 50px;
  right: 0;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 160px;
}

.dropdown-link {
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

.dropdown-link:hover {
  background-color: #f7fafc;
}

.dropdown-link.logout {
  color: #f56565;
}

/* MAIN CONTENT */
.employee-main {
  flex: 1;
  overflow-y: auto;
}

.employee-content {
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .employee-topbar {
    padding: 12px 16px;
  }

  .topbar-left {
    gap: 12px;
  }

  .user-name {
    display: none;
  }

  .user-button {
    padding: 6px 8px;
  }
}
