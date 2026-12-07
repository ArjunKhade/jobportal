package com.example.jobportal_api.company.service.impl;

import com.example.jobportal_api.constant.ApplicationConstants;
import com.example.jobportal_api.dto.CompanyDto;
import com.example.jobportal_api.dto.JobDto;
import com.example.jobportal_api.entity.Company;
import com.example.jobportal_api.entity.Job;
import com.example.jobportal_api.repository.CompanyRespository;
import com.example.jobportal_api.company.service.ICompanyService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CompanyServiceImpl implements ICompanyService {

    private final CompanyRespository companyRespository;

    @Override
    public List<CompanyDto> getAllComapanies() {
        List<Company> companyList = this.companyRespository.findAllCompaniesWithJobsStatusActive(ApplicationConstants.ACTIVE_STATUS);
        List<CompanyDto> companyDtos = companyList.stream()
                .map(this::tranformToCompanyDto)
                .collect(Collectors.toList());
        return companyDtos;
    }

    private CompanyDto tranformToCompanyDto(Company company){
        if (company == null) {
            return null;
        }
        return CompanyDto.builder()
                .id(company.getId())
                .name(company.getName())
                .logo(company.getLogo())
                .industry(company.getIndustry())
                .size(company.getSize())
                .rating(company.getRating())
                .locations(company.getLocations())
                .founded(company.getFounded())
                .description(company.getDescription())
                .employees(company.getEmployees())
                .website(company.getWebsite())
                .createdAt(company.getCreatedAt())
                .jobs(company.getJobs().stream()
                        .map(this::transformJobToDto)
                        .collect(Collectors.toList()))
                .build();
    }

    private JobDto transformJobToDto(Job job) {
        return new JobDto(
                job.getId(),
                job.getTitle(),
                job.getCompany().getId(),
                job.getCompany().getName(),
                job.getCompany().getLogo(),
                job.getLocation(),
                job.getWorkType(),
                job.getJobType(),
                job.getCategory(),
                job.getExperienceLevel(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getSalaryCurrency(),
                job.getSalaryPeriod(),
                job.getDescription(),
                job.getRequirements(),
                job.getBenefits(),
                job.getPostedDate(),
                job.getApplicationDeadline(),
                job.getApplicationsCount(),
                job.getFeatured(),
                job.getUrgent(),
                job.getRemote(),
                job.getStatus()
        );
    }
}
