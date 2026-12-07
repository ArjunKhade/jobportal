package com.example.jobportal_api.contact.service.impl;

import com.example.jobportal_api.constant.ApplicationConstants;
import com.example.jobportal_api.contact.service.IContactService;
import com.example.jobportal_api.dto.ContactRequestDto;
import com.example.jobportal_api.dto.ContactResponseDto;
import com.example.jobportal_api.entity.Contact;
import com.example.jobportal_api.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContactServiceImpl implements IContactService {

    private final ContactRepository contactRepository;

    @Override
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
        List<Contact> contactsByStatus = contactRepository.findContactsByStatus(ApplicationConstants.NEW_STATUS);

        return contactsByStatus.stream()
                .map(this::transformToDto)
                .collect(Collectors.toList());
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
