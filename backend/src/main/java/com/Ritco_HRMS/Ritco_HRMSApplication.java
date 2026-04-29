package com.Ritco_HRMS;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.Ritco_HRMS.repository")
public class Ritco_HRMSApplication {
    public static void main(String[] args) {
        SpringApplication.run(Ritco_HRMSApplication.class, args);
    }
}