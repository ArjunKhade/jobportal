package com.example.jobportal_api.repository;

import com.example.jobportal_api.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository //optional
public interface CompanyRespository extends JpaRepository<Company, Long> {


}
