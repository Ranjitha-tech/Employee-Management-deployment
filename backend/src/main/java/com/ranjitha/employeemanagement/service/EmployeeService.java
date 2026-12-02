
package com.ranjitha.employeemanagement.service;

import java.util.List;
import com.ranjitha.employeemanagement.exception.ResourceNotFoundException;

import org.springframework.stereotype.Service;

import com.ranjitha.employeemanagement.entity.Employee;
import com.ranjitha.employeemanagement.repository.EmployeeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    // Constructor Injection
    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // Add Employee
    public Employee saveEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    // Get All Employees
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }
 // Get Employees with Pagination and Sorting
    public Page<Employee> getEmployeesWithPaginationAndSorting(
            int pageNumber, int pageSize, String sortBy) {

        Pageable pageable = PageRequest.of(
                pageNumber,
                pageSize,
                Sort.by(sortBy).ascending()
        );

        return employeeRepository.findAll(pageable);
    }

    // Get Employee By ID

public Employee getEmployeeById(Long id) {
    return employeeRepository.findById(id)
               .orElseThrow(() -> 
                new ResourceNotFoundException(
                    "Employee not found with id: " + id
                )
            );
}

    // Update Employee
    public Employee updateEmployee(Long id, Employee updatedEmployee) {

        Employee existingEmployee = getEmployeeById(id);

        existingEmployee.setFirstName(updatedEmployee.getFirstName());
        existingEmployee.setLastName(updatedEmployee.getLastName());
        existingEmployee.setEmail(updatedEmployee.getEmail());
        existingEmployee.setPhoneNumber(updatedEmployee.getPhoneNumber());
        existingEmployee.setDepartment(updatedEmployee.getDepartment());
        existingEmployee.setDesignation(updatedEmployee.getDesignation());
        existingEmployee.setSalary(updatedEmployee.getSalary());

        return employeeRepository.save(existingEmployee);
    }

    // Delete Employee
    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }
}
