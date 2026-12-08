package com.example.jobportal_api.repository;


import com.example.jobportal_api.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobRepository extends JpaRepository<Job, Long> {
}