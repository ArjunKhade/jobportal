package com.example.jobportal_api.company.service;
import com.example.jobportal_api.dto.CompanyDto;
import org.springframework.stereotype.Service;

import java.util.List;


public interface ICompanyService {

    List<CompanyDto> getAllComapanies();

    List<CompanyDto> getAllCompaniesForAdmin();

    void deleteCompanyById(Long id);

    boolean updateCompanyDetails(Long id, CompanyDto companyDto);

    boolean createCompany(CompanyDto companyDto);
}
