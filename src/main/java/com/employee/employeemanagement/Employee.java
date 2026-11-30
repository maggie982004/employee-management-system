package com.employee.employeemanagement;

import jakarta.persistence.Entity;

import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;

@Entity
@Table(name = "employee")
public class Employee {

    @Id
    @Column(name = "employeeId")
    private int employeeId;

    @Column(name = "name")
    @NotBlank(message = "Employee name cannot be empty")
    private String name;
   

    @Column(name = "department")
    private String department;

    @Column(name = "salary")
    @Min(value = 1, message = "Salary must be greater than zero")
    private int salary;

    @Column(name = "email")
    @Email(message = "Please enter a valid email address")
    private String email;

    @Column(name = "phno")
    private String phno;
    
    public Employee() {
    	
    }
    
    public Employee(int employeeId, String name,String department,int salary,String email,String phno) {
    	this.employeeId=employeeId;
    	this.name=name;
    	this.department=department;
    	this.salary=salary;
    	this.email=email;
    	this.phno=phno;
    	
    	}
    public int getEmployeeId() {
		return employeeId;
    }
    public void setEmployeeId(int employeeId) {
    	this.employeeId=employeeId;
    }
    public String getName() {
		return name;
    }
    public void setName(String name) {
    	this.name=name;
    }
    public String getDepartment() {
		return department;
    }
    public void setDepartment(String department) {
    	this.department=department;
    }
    public int getSalary() {
		return salary;
    }
    public void setSalary(int salary ) {
    	this.salary=salary;
    }
    public String getEmail() {
		return email;
    }
    public void setEmail(String email) {
    	this.email=email;
    }
    public String getPhno() {
		return phno;
    }
    public void setPhno(String phno) {
    	this.phno=phno;
    }
    @Override
    public String toString() {
        return "Employee{" +
                "employeeId=" + employeeId +
                ", name='" + name + '\'' +
                ", department='" + department + '\'' +
                ", salary=" + salary +
                ", email='" + email + '\'' +
                ", phno='" + phno + '\'' +
                '}';
    }
    
}