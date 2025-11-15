import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/EmployeeTable.css";
import { employeeService } from "../Services/employeeService";

const EmployeeTable = () => {
  const [theme, setTheme] = useState("light");
  const [searchBy, setSearchBy] = useState("empNo");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const fetchedEmployees = await employeeService.getEmployees();
        console.log("fetched employees", fetchedEmployees);
        setEmployees(fetchedEmployees);
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    };
    fetchEmployees();
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleSearch = async () => {
    if (searchBy === "dep") {
      try {
        const depEmp = await employeeService.getEmpByDept(searchText);
        setEmployees(depEmp);
      } catch (error) {
        console.error("Department search failed:", error);
      }
    }

    if (searchBy === "empNo") {
      try {
        const emp = await employeeService.getEmpById(searchText);
        setEmployees([emp]);
      } catch (error) {
        console.error("Employee No search failed:", error);
      }
    }
  };
  const handleAddEmployeebtn = () => {
    navigate("/addEmp");
  };
  const handleRefresh = async () => {
    try {
      setSearchText("");
      const fetchedEmployees = await employeeService.getEmployees();
      setEmployees(fetchedEmployees);

      console.log("Refreshed employee list");
    } catch (error) {
      console.error("Error refreshing employees:", error);
    }
  };

  return (
    <div className={`app-layout ${theme}`} data-theme={theme}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <span className="sidebar-icon">💼</span>
          <h2>DART-PAYROLL</h2>
        </div>
        <ul className="sidebar-menu">
          <li className="menu-item">
            <span className="menu-item-icon">🏠</span>
            <span>DASHBOARD</span>
          </li>
          <li className="menu-item">
            <span className="menu-item-icon">📝</span>
            <span>REGISTRATIONS</span>
          </li>
          <li className="menu-section">
            <div className="menu-item active">
              <span className="menu-item-icon">👥</span>
              <span>EMPLOYEE MANAGEMENT</span>
            </div>
            <ul className="submenu">
              <li className="menu-item active">
                <span>→ EMPLOYEE</span>
              </li>
              <li className="menu-item">
                <span>→ SALARY MASTER</span>
              </li>
              <li className="menu-item">
                <span>→ MANAGE TEAMS</span>
              </li>
            </ul>
          </li>
          <li className="menu-item">
            <span className="menu-item-icon">📅</span>
            <span>ATTENDANCE MANAGEMENT</span>
          </li>
          <li className="menu-item">
            <span className="menu-item-icon">📄</span>
            <span>LEAVE MANAGEMENT</span>
          </li>
          <li className="menu-item">
            <span className="menu-item-icon">💰</span>
            <span>SALARY MANAGEMENT</span>
          </li>
          <li className="menu-item">
            <span className="menu-item-icon">⚙️</span>
            <span>SYSTEM SETTINGS</span>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ☰
            </button>
            <span>FRIDAY 7 NOVEMBER 2025</span>
          </div>
          <div className="header-right">
            <button className="theme-toggle-header" onClick={toggleTheme}>
              🌓
            </button>
            <div className="header-icon">
              <span>🔔</span>
              <span className="badge">3</span>
            </div>
            <div className="header-icon">
              <span>💬</span>
              <span className="badge">5</span>
            </div>
            <div className="user-profile">
              <div className="user-avatar">SA</div>
              <div className="user-info">
                <div className="user-name">0771154849</div>
                <div className="user-role">SUPER_ADMIN</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="content-area">
          {/* Page Header */}
          <div className="page-header">
            <h1 className="page-title">
              <span className="page-title-icon">👥</span>
              EMPLOYEES
            </h1>
            <button className="add-employee-btn" onClick={handleAddEmployeebtn}>
              <span>+</span> Add Employees
            </button>
          </div>

          {/* Search Section */}
          <div className="search-section">
            <div className="search-header">🔍 SEARCH :-</div>
            <select
              className="search-input"
              value={searchBy}
              onChange={(e) => setSearchBy(e.target.value)}
            >
              <option value="empNo">Employee No</option>
              <option value="dep">Department</option>
            </select>
            <input
              type="text"
              className="search-input"
              placeholder={`Search by ${searchBy}`}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            {/* Search button */}
            <button
              type="button"
              className="search-button"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>

          {/* Table Section */}
          <div className="table-section">
            <div className="table-header">
              <h2 className="table-title">EMP LIST</h2>
              <div className="table-actions">
                <button className="table-btn">Settings</button>
                <button onClick={handleRefresh} className="table-btn">
                  Refresh
                </button>
                <button className="table-btn">Reset</button>
                <button className="table-btn">Excel</button>
                <select
                  className="entries-select"
                  value={entriesPerPage}
                  onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>EMPLOYEE NO</th>
                    <th>EPF NO</th>
                    <th>DISPLAY NAME</th>
                    <th>FIRST NAME</th>
                    <th>MIDDLE NAME</th>
                    <th>LAST NAME</th>
                    <th>NIC</th>
                    <th>MOBILE</th>
                    <th>MOBILE 2</th>
                    <th>ADDRESS</th>
                    <th>DESIGNATION</th>
                    <th>DEPARTMENT</th>
                    <th>BASIC SALARY</th>
                    <th>DAILY SALARY</th>
                    <th>BUDGET ALLOWANCE</th>
                    <th>SPECIAL INCENTIVE</th>
                    <th>GRAND INCENTIVE</th>
                    <th>TRANSPORT FEE</th>
                    <th>ATTENDANCE BONUS</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.emp_no}>
                      <td>{employee.emp_no}</td>
                      <td>{employee.epf_no}</td>
                      <td>{employee.displayName}</td>
                      <td>{employee.f_name}</td>
                      <td>{employee.m_name}</td>
                      <td>{employee.l_name}</td>
                      <td>{employee.nic}</td>
                      <td>{employee.mobile}</td>
                      <td>{employee.mobile2}</td>
                      <td>{employee.address}</td>
                      <td>{employee.designation}</td>
                      <td>{employee.department}</td>
                      <td>{employee.basic_salary}</td>
                      <td>{employee.daily_salary}</td>
                      <td>{employee.budget_allowance}</td>
                      <td>{employee.special_incentive}</td>
                      <td>{employee.grand_incentive}</td>
                      <td>{employee.transport_fee}</td>
                      <td>{employee.attendance_bonus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination">
              <div className="pagination-info">
                Showing 1 to {employees.length} of {employees.length} entries
              </div>
              <div className="pagination-controls">
                <button
                  className="pagination-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>
                <button className="pagination-btn active">1</button>
                <button className="pagination-btn">2</button>
                <button className="pagination-btn">...</button>
                <button className="pagination-btn">2</button>
                <button
                  className="pagination-btn"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          COPYRIGHT © 2025, ALL RIGHT RESERVED.
        </footer>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default EmployeeTable;
