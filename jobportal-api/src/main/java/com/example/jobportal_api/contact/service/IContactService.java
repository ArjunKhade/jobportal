package com.example.jobportal_api.contact.service;

import com.example.jobportal_api.dto.ContactRequestDto;

public interface IContactService {

    boolean saveContacts(ContactRequestDto contactRequestDto);


}
