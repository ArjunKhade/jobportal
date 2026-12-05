package com.example.jobportal_api.contact.controller;
import com.example.jobportal_api.contact.service.IContactService;
import com.example.jobportal_api.dto.ContactRequestDto;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/contacts")
@RequiredArgsConstructor
public class ContactController {

    private final IContactService contactService;

    @PostMapping(path = "/public", version = "1.0")
    public ResponseEntity<String> saveContactMessage(@RequestBody @Valid ContactRequestDto contactRequestDto ){
    boolean isSaved = contactService.saveContacts(contactRequestDto);

    if(isSaved){
        return ResponseEntity.status(HttpStatus.CREATED).body("Contact Saved!");
    } else {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Request processing failed!");
    }

    }

    @GetMapping
    public ResponseEntity<String> getCantact(@RequestParam
         @Validated @NotBlank(message = "Status should not be blank")
          @Size(min = 4, message = "Status length must be greater than 4") String status){
        return ResponseEntity.ok("Get response"+ status );
    }

}
