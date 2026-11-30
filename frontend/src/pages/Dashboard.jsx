import { useState, useEffect } from 'react';

import Sidebar from '../components/Sidebar';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

import {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  sortEmployeesByName,
  sortEmployeesBySalary
} from '../employeeService';

function Dashboard() {

  // Employee states
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Search and form states
  const [search, setSearch] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 5;
  
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  // Empty employee form
  const emptyForm = {
    employeeId: '',
    name: '',
    department: '',
    salary: '',
    email: '',
    phno: ''
  };

  const [newEmployee, setNewEmployee] = useState(emptyForm);

  // Fetch employees from MySQL through Spring Boot
  async function fetchEmployees() {
    try {
      setLoading(true);

      const response = await getAllEmployees();

      setEmployees(response.data);
      setError('');

    } catch (err) {
      console.error(err);
      setError('Unable to load employees.');

    } finally {
      setLoading(false);
    }
  }
  // Handle employee sorting
  const handleSort = async (sortOption) => {
    try {
      let response;

      if (sortOption === 'name') {
        response = await sortEmployeesByName();
      } else if (sortOption === 'salaryAsc') {
        response = await sortEmployeesBySalary('asc');
      } else if (sortOption === 'salaryDesc') {
        response = await sortEmployeesBySalary('desc');
      } else {
        await fetchEmployees();
        return;
      }

      setEmployees(response.data);
      setError('');
    } catch (error) {
      console.error(error);
      setError('Unable to sort employees.');
    }
  };

  // Fetch employees when dashboard loads
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Get unique department names
  const departments = [
    ...new Set(
      employees
        .map((emp) => emp.department)
        .filter(Boolean)
    )
  ];

  // Filter employees by search and department
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      (emp.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (emp.department || '').toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      selectedDepartment === 'All' ||
      emp.department === selectedDepartment;

    return matchesSearch && matchesDepartment;
  });
  // Pagination calculations
  const totalPages = Math.ceil(
    filteredEmployees.length / employeesPerPage
  );

  const startIndex = (currentPage - 1) * employeesPerPage;

  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + employeesPerPage
  );
  
  // Calculate total departments
  const departmentCount = new Set(
    employees.map((emp) => emp.department).filter(Boolean)
  ).size;

  // Prepare department-wise chart data
  const departmentData = Object.values(
    employees.reduce((result, emp) => {

      const department = emp.department || 'Unassigned';

      if (!result[department]) {
        result[department] = {
          name: department,
          employees: 0
        };
      }

      result[department].employees++;

      return result;

    }, {})
  );

  // Calculate average salary
  const averageSalary =
    employees.length > 0
      ? employees.reduce(
          (total, emp) => total + Number(emp.salary || 0), 0
        ) / employees.length
      : 0;

  // Calculate highest salary
  const highestSalary =
    employees.length > 0
      ? Math.max(
          ...employees.map((emp) => Number(emp.salary || 0))
        )
      : 0;
	  
	  // Calculate average salary for each department
	  const salaryData = Object.values(
	    employees.reduce((result, emp) => {
	      const department = emp.department || 'Unassigned';
	      const salary = Number(emp.salary || 0);

	      if (!result[department]) {
	        result[department] = {
	          department: department,
	          totalSalary: 0,
	          employeeCount: 0
	        };
	      }

	      result[department].totalSalary += salary;
	      result[department].employeeCount++;

	      return result;
	    }, {})
	  ).map((item) => ({
	    department: item.department,
	    averageSalary: Math.round(
	      item.totalSalary / item.employeeCount
	    )
	  }));

  // Add or update employee in database
  async function handleSubmit(e) {
    e.preventDefault();

    const employeeData = {
      employeeId: Number(newEmployee.employeeId),
      name: newEmployee.name.trim(),
      department: newEmployee.department.trim(),
      salary: Number(newEmployee.salary),
      email: newEmployee.email.trim() || null,
      phno: newEmployee.phno.trim() || null
    };
	
	// Form validation
	if (!employeeData.name) {
	  setError('Employee name is required.');
	  return;
	}

	if (!Number.isFinite(employeeData.salary) || employeeData.salary <= 0) {
	  setError('Salary must be greater than zero.');
	  return;
	}

	if (
	  employeeData.email &&
	  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employeeData.email)
	) {
	  setError('Please enter a valid email address.');
	  return;
	}

	setError('');
	setSuccess('');

		setSuccess('');
    try {

		if (editId !== null) {
		  await updateEmployee(editId, employeeData);
		  setSuccess('Employee updated successfully!');
		} else {
		  await addEmployee(employeeData);
		  setSuccess('Employee added successfully!');
		}
		
      setNewEmployee(emptyForm);
      setEditId(null);
      setShowForm(false);
      setError('');

      await fetchEmployees();

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        'Unable to save employee. Check the employee ID and details.'
      );
    }
  }

  // Load employee details into form
  function handleEdit(emp) {
    setNewEmployee({
      employeeId: String(emp.employeeId),
      name: emp.name || '',
      department: emp.department || '',
      salary: String(emp.salary ?? ''),
      email: emp.email || '',
      phno: emp.phno || ''
    });

    setEditId(emp.employeeId);
    setShowForm(true);
  }

  // Delete employee from database
  async function handleDelete(id) {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (!confirmDelete) return;

		setSuccess('');
    try {
		await deleteEmployee(id);

		await fetchEmployees();

		setError('');
		setSuccess('Employee deleted successfully!');

    } catch (err) {
      console.error(err);
      setError('Unable to delete employee.');
    }
  }

  // Reset form
  function handleCancel() {
    setNewEmployee(emptyForm);
    setEditId(null);
    setShowForm(false);
  }
  // Export employees to CSV
  function handleExport() {
    if (employees.length === 0) {
      setError('No employee records available to export.');
      return;
    }

    const headers = [
      'Employee ID',
      'Name',
      'Department',
      'Salary',
      'Email',
      'Phone Number'
    ];

    const rows = employees.map((emp) => [
      emp.employeeId,
      emp.name,
      emp.department,
      emp.salary,
      emp.email,
      emp.phno
    ]);

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? '').replace(/"/g, '""')}"`
          )
          .join(',')
      )
      .join('\n');

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'employees.csv';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    setSuccess('Employee records exported successfully!');
    setError('');
  }
  // Chart colors
  const chartColors = [
    '#2563eb',
    '#10b981',
    '#f59e0b',
    '#8b5cf6',
    '#ec4899',
    '#06b6d4'
  ];

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <Sidebar />

      <main className="main-content" id="dashboard">

        {/* Dashboard Header */}
        <header className="top-header">
          <h1>Dashboard</h1>
          <p>Welcome to Employee Management System</p>
        </header>

        {/* Summary Cards */}
        <section className="stats-container">

          <div className="stat-card">
            <h3>Total Employees</h3>
            <h2>{employees.length}</h2>
            <p>Currently registered employees</p>
          </div>

          <div className="stat-card">
            <h3>Total Departments</h3>
            <h2>{departmentCount}</h2>
            <p>Departments in the organization</p>
          </div>

          <div className="stat-card">
            <h3>Average Salary</h3>
            <h2>
              ₹{Math.round(averageSalary).toLocaleString('en-IN')}
            </h2>
            <p>Average employee salary</p>
          </div>

          <div className="stat-card">
            <h3>Highest Salary</h3>
            <h2>
              ₹{highestSalary.toLocaleString('en-IN')}
            </h2>
            <p>Highest employee salary</p>
          </div>

        </section>

        {/* Department Distribution Chart */}
        <section className="chart-section" id="departments">

          <div className="chart-heading">
            <h2>Department Distribution</h2>
            <p>Employees across different departments</p>
          </div>

          <div className="chart-container">

            {loading ? (

              <p>Loading department data...</p>

            ) : departmentData.length > 0 ? (

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>

                  <Pie
                    data={departmentData}
                    dataKey="employees"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >

                    {departmentData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={chartColors[index % chartColors.length]}
                      />
                    ))}

                  </Pie>

                  <Tooltip />
                  <Legend />

                </PieChart>
              </ResponsiveContainer>

            ) : (

              <p>No department data available.</p>

            )}

          </div>

        </section>
		
		{/* Salary Overview Chart */}
		<section className="chart-section">

		  <div className="chart-heading">
		    <h2>Salary Overview</h2>
		    <p>Average salary by department</p>
		  </div>

		  <div className="chart-container">

		    {loading ? (
		      <p>Loading salary data...</p>
		    ) : salaryData.length > 0 ? (

		      <ResponsiveContainer width="100%" height={350}>
		        <BarChart
		          data={salaryData}
		          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
		        >

		          <CartesianGrid strokeDasharray="3 3" />

		          <XAxis dataKey="department" />

		          <YAxis
		            tickFormatter={(value) =>
		              `₹${value.toLocaleString('en-IN')}`
		            }
		          />

		          <Tooltip
		            formatter={(value) => [
		              `₹${Number(value).toLocaleString('en-IN')}`,
		              'Average Salary'
		            ]}
		          />

		          <Legend />

		          <Bar
		            dataKey="averageSalary"
		            name="Average Salary"
		            fill="#2563eb"
		            radius={[6, 6, 0, 0]}
		          />

		        </BarChart>
		      </ResponsiveContainer>

		    ) : (
		      <p>No salary data available.</p>
		    )}

		  </div>
		</section>

        {/* Employee Section */}
        <section className="employee-section" id="employees">

          {/* Employee Heading */}
          <div className="employee-heading">

            <div>
              <h2>Employee Details</h2>
              <p>Manage your employee records</p>
            </div>

			<div className="employee-actions">

			  {/* Export Employees Button */}
			  <button
			    className="export-btn"
			    onClick={handleExport}
			  >
			    Export CSV
			  </button>

			  {/* Add Employee Button */}
			  <button
			    className="add-btn"
			    onClick={() => {
			      handleCancel();
			      setShowForm(true);
			    }}
			  >
			    + Add Employee
			  </button>

			</div>

          </div>

          {/* Add / Edit Form */}
          {showForm && (

            <form
              className="employee-form"
              onSubmit={handleSubmit}
            >

              <input
                type="number"
                placeholder="Employee ID"
                value={newEmployee.employeeId}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    employeeId: e.target.value
                  })
                }
                required
                disabled={editId !== null}
                min="1"
              />

              <input
                type="text"
                placeholder="Employee Name"
                value={newEmployee.name}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    name: e.target.value
                  })
                }
                required
              />

              <input
                type="text"
                placeholder="Department"
                value={newEmployee.department}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    department: e.target.value
                  })
                }
              />

              <input
                type="number"
                placeholder="Salary"
                value={newEmployee.salary}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    salary: e.target.value
                  })
                }
                min="1"
                required
              />

              <input
                type="email"
                placeholder="Email"
                value={newEmployee.email}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    email: e.target.value
                  })
                }
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={newEmployee.phno}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    phno: e.target.value
                  })
                }
              />

              <button type="submit" className="add-btn">
                {editId !== null
                  ? 'Update Employee'
                  : 'Save Employee'}
              </button>

              <button
                type="button"
                className="delete-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

            </form>

          )}

          {/* Error Message */}
          {error && (
            <p style={{ color: 'red', marginBottom: '15px' }}>
              {error}
            </p>
          )}
		  {success && (
		    <p style={{ color: 'green', marginBottom: '15px' }}>
		      {success}
		    </p>
		  )}

          {/* Search */}
          <input
            className="search-input"
            type="text"
            placeholder="Search employees..."
            value={search}
			onChange={(e) => {
			  setSearch(e.target.value);
			  setCurrentPage(1);
			}}
          />
		  <select
		    className="search-input"
		    value={selectedDepartment}
			onChange={(e) => {
			  setSelectedDepartment(e.target.value);
			  setCurrentPage(1);
			}}
		  >
		    <option value="All">All Departments</option>

		    {departments.map((department) => (
		      <option key={department} value={department}>
		        {department}
		      </option>
		    ))}
		  </select>
		  
		  {/* Employee Sorting Dropdown */}
		  <select
		    className="search-input"
		    defaultValue="default"
		    onChange={(e) => handleSort(e.target.value)}
		  >
		    <option value="default">Sort Employees</option>
		    <option value="name">Name (A-Z)</option>
		    <option value="salaryAsc">Salary (Low to High)</option>
		    <option value="salaryDesc">Salary (High to Low)</option>
		  </select>

          {/* Employee Table */}
          <table className="employee-table">

            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan="5">Loading employees...</td>
                </tr>

              ) : filteredEmployees.length > 0 ? (

                paginatedEmployees.map((emp)  => (

                  <tr key={emp.employeeId}>
                    <td>{emp.employeeId}</td>
                    <td>{emp.name}</td>
                    <td>{emp.department}</td>
                    <td>
                      ₹{Number(emp.salary || 0).toLocaleString('en-IN')}
                    </td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(emp)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(emp.employeeId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="5">No employees found.</td>
                </tr>

              )}

            </tbody>

          </table>
		  {/* Pagination Controls */}
		  <div className="pagination">

		    <button
		      onClick={() => setCurrentPage((prev) => prev - 1)}
		      disabled={currentPage === 1}
		    >
		      Previous
		    </button>

		    <span>
		      Page {currentPage} of {totalPages || 1}
		    </span>

		    <button
		      onClick={() => setCurrentPage((prev) => prev + 1)}
		      disabled={currentPage === totalPages || totalPages === 0}
		    >
		      Next
		    </button>

		  </div>

        </section>
		
		{/* Settings Section */}
		<section className="chart-section" id="settings">

		  <div className="chart-heading">
		    <h2>Settings</h2>
		    <p>Employee Management System settings</p>
		  </div>

		  <div>
		    <p>System: Employee Management System</p>
		    <p>Frontend: React.js</p>
		    <p>Backend: Spring Boot</p>
		    <p>Database: MySQL</p>
		  </div>

		</section>

      </main>

    </div>
  );
}

export default Dashboard;
