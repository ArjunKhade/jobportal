package com.example.jobportal_api.company.service.impl;

import com.example.jobportal_api.dto.CompanyDto;
import com.example.jobportal_api.entity.Company;
import com.example.jobportal_api.repository.CompanyRespository;
import com.example.jobportal_api.company.service.ICompanyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements ICompanyService {

    private final CompanyRespository companyRespository;

    @Override
    public List<CompanyDto> getAllComapanies() {
        List<Company> companyList = this.companyRespository.findAll();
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
                .build();
    }
}
