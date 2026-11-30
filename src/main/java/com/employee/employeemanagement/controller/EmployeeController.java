package com.employee.employeemanagement.controller;

import org.springframework.web.bind.annotation.RestController;



import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.employee.employeemanagement.Employee;
import com.employee.employeemanagement.service.EmployeeService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.data.domain.Page;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @PostMapping("/employees")
    public Employee addEmployee(@Valid @RequestBody Employee employee) {
        return service.saveEmployee(employee);
    }
    @GetMapping("/employees")
    public List<Employee> getAllEmployees() {
        return service.getAllEmployees();
    }
    @GetMapping("/employees/{id}")
    public Employee getEmployeeById(@PathVariable int id) {
        return service.getEmployeeById(id);
    }
    @PutMapping("/employees/{id}")
    public Employee updateEmployee(
            @PathVariable int id,
            @RequestBody Employee employee) {

        return service.updateEmployee(id, employee);
    }
    @DeleteMapping("/employees/{id}")
    public String deleteEmployee(@PathVariable int id) {
        service.deleteEmployee(id);
        return "Employee deleted successfully!";
    }
    @GetMapping("/employees/department/{department}")
    public List<Employee> getEmployeesByDepartment(
            @PathVariable String department) {

        return service.getEmployeesByDepartment(department);
    }
    @GetMapping("/employees/sort/salary")
    public List<Employee> sortEmployeesBySalary(@RequestParam String direction) {
        return service.getEmployeesSortedBySalary(direction);
    }
    @GetMapping("/employees/sort/name")
    public List<Employee> sortEmployeesByName() {
        return service.getEmployeesSortedByName();
    }
    @GetMapping("/employees/page")
    public Page<Employee> getEmployeesWithPagination(
            @RequestParam int page,
            @RequestParam int size) {

        return service.getAllEmployeesWithPagination(page, size);
    }
}