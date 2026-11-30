package com.employee.employeemanagement.service;

import org.springframework.stereotype.Service;



import com.employee.employeemanagement.repository.EmployeeRepository;
import com.employee.employeemanagement.Employee;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import com.employee.employeemanagement.exception.EmployeeNotFoundException;


@Service
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }
    public Employee saveEmployee(Employee employee) {
        return repository.save(employee);
    }
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }
    public Employee getEmployeeById(int id) {
        return repository.findById(id)
                .orElseThrow(() -> new EmployeeNotFoundException(
                        "Employee not found with ID: " + id));
    }
    public Employee updateEmployee(int id, Employee employee) {

        Employee existingEmployee = repository.findById(id).orElse(null);

        if (existingEmployee != null) {

            existingEmployee.setName(employee.getName());
            existingEmployee.setDepartment(employee.getDepartment());
            existingEmployee.setSalary(employee.getSalary());
            existingEmployee.setEmail(employee.getEmail());
            existingEmployee.setPhno(employee.getPhno());

            return repository.save(existingEmployee);
        }

        return null;
    }
    public void deleteEmployee(int id) {
        repository.deleteById(id);
    }
    public List<Employee> getEmployeesByDepartment(String department) {
        return repository.findByDepartment(department);
    }
    public List<Employee> getEmployeesSortedBySalary(String direction) {

        Sort sort;

        if (direction.equalsIgnoreCase("desc")) {
            sort = Sort.by("salary").descending();
        } else {
            sort = Sort.by("salary").ascending();
        }

        return repository.findAll(sort);
    }
    public List<Employee> getEmployeesSortedByName() {
        Sort sort = Sort.by("name").ascending();
        return repository.findAll(sort);
    }
    public Page<Employee> getAllEmployeesWithPagination(int page, int size) {

        Pageable pageable = PageRequest.of(page, size);

        return repository.findAll(pageable);
    }
    
}

