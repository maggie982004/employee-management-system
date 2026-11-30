
import axios from 'axios';

const API_URL = 'http://localhost:8080/employees';

// Get all employees
export const getAllEmployees = () => {
    return axios.get(API_URL);
};

// Add employee
export const addEmployee = (employee) => {
    return axios.post(API_URL, employee);
};

// Update employee
export const updateEmployee = (id, employee) => {
    return axios.put(`${API_URL}/${id}`, employee);
};

// Delete employee
export const deleteEmployee = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

// Get employee by ID
export const getEmployeeById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};
export const sortEmployeesByName = () =>
  axios.get(`${API_URL}/sort/name`);

export const sortEmployeesBySalary = (direction) =>
  axios.get(`${API_URL}/sort/salary?direction=${direction}`);