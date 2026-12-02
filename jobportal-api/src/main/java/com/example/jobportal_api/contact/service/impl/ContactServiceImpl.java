package com.example.jobportal_api.contact.service.impl;

import com.example.jobportal_api.contact.service.IContactService;
import com.example.jobportal_api.dto.ContactRequestDto;
import com.example.jobportal_api.entity.Contact;
import com.example.jobportal_api.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.time.Instant;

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

    private Contact transformToEntity(ContactRequestDto contactRequestDto){
      Contact contact = new Contact();
        BeanUtils.copyProperties(contactRequestDto, contact);
//        contact.setCreatedAt(Instant.now());
//        contact.setCreatedBy("System");
        contact.setStatus("NEW");
        return contact;
    }




}
