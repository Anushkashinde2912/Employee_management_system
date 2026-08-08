package com.example.ems.service;

import com.example.ems.entity.Employee;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    public Page<Employee> list(String search, Pageable pageable) {
        if (search == null || search.isBlank()) return repo.findAll(pageable);
        return repo.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(search, search, pageable);
    }

    public Optional<Employee> get(Long id) { return repo.findById(id); }

    public Employee create(Employee e) { return repo.save(e); }

    public Employee update(Long id, Employee payload) {
        Employee e = repo.findById(id).orElseThrow();
        e.setFirstName(payload.getFirstName());
        e.setLastName(payload.getLastName());
        e.setEmail(payload.getEmail());
        e.setPhone(payload.getPhone());
        e.setDesignation(payload.getDesignation());
        e.setDateOfJoining(payload.getDateOfJoining());
        return repo.save(e);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
