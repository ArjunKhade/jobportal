package com.example.jobportal_api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing(auditorAwareRef = "auditorAwareImpl")
public class JobportalApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(JobportalApiApplication.class, args);
	}

}
