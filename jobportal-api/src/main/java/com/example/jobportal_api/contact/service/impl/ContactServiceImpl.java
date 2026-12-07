package com.example.jobportal_api.contact.service.impl;

import com.example.jobportal_api.constant.ApplicationConstants;
import com.example.jobportal_api.contact.service.IContactService;
import com.example.jobportal_api.dto.ContactRequestDto;
import com.example.jobportal_api.dto.ContactResponseDto;
import com.example.jobportal_api.entity.Contact;
import com.example.jobportal_api.repository.ContactRepository;
import com.example.jobportal_api.util.ApplicationUtility;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ContactServiceImpl implements IContactService {

    private final ContactRepository contactRepository;

    @Override
    @Transactional
    public boolean saveContacts(ContactRequestDto contactRequestDto) {
       boolean result = false;
        Contact savedContact = contactRepository.save(transformToEntity(contactRequestDto));
        if(savedContact != null && savedContact.getId() != null){
            result =  true;
        }
        return result;
    }

    @Override
    public List<ContactResponseDto> fetchNewContactMsgs() {
        List<Contact> contactsByStatus = contactRepository.findContactsByStatusOrderByCreatedAtAsc(ApplicationConstants.NEW_STATUS);

        return contactsByStatus.stream()
                .map(this::transformToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ContactResponseDto> fetchNewContactMsgsWithSort(String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ?Sort.by(sortBy).descending()
                :Sort.by(sortBy).ascending();
        List<Contact> contacts = contactRepository.findContactsByStatus(ApplicationConstants.NEW_STATUS, sort);
        return contacts.stream()
                .map(this::transformToDto)
                .collect(Collectors.toList());
    }

    @Override
    public Page<ContactResponseDto> fetchNewContactMsgsWithPaginationAndSort(int pageNumber, int pageSize, String sortBy, String sortDir) {
        // Create Sort object based on sortBy and sortDir parameters
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        // Create Pageable object with page number, page size, and sorting
        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);
        // Fetch paginated and sorted contacts from repository
        Page<Contact> contactPages = contactRepository.findContactsByStatus(
                ApplicationConstants.NEW_STATUS, pageable);

        // Transform Contact entities to ContactResponseDto
        Page<ContactResponseDto> responseDtoPage = contactPages.map(this::transformToDto);
        return responseDtoPage;
    }

    @Override
    @Transactional
    public boolean closeContactMsg(Long id, String status) {
        int updatedRows = contactRepository.updateStatusById(status,id, ApplicationUtility.getLoggedInUser());
        return updatedRows> 0 ? true: false;
    }

    private Contact transformToEntity(ContactRequestDto contactRequestDto){
      Contact contact = new Contact();
        BeanUtils.copyProperties(contactRequestDto, contact);
        contact.setStatus(ApplicationConstants.NEW_STATUS);
        return contact;
    }

    private ContactResponseDto transformToDto(Contact contact) {
        ContactResponseDto contactResponseDto = new ContactResponseDto(contact.getId(),
                contact.getName(), contact.getEmail(), contact.getUserType(), contact.getSubject(),
                contact.getMessage(), contact.getStatus(), contact.getCreatedAt());
        return contactResponseDto;
    }

}
