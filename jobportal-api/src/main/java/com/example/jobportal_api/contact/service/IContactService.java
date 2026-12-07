package com.example.jobportal_api.contact.service;

import com.example.jobportal_api.dto.ContactRequestDto;
import com.example.jobportal_api.dto.ContactResponseDto;

import java.util.List;

public interface IContactService {

    boolean saveContacts(ContactRequestDto contactRequestDto);

    List<ContactResponseDto> fetchNewContactMsgs();
}
