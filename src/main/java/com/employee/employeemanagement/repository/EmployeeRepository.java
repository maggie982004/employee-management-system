
package com.employee.employeemanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import com.employee.employeemanagement.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
	List<Employee> findByDepartment(String department);

}