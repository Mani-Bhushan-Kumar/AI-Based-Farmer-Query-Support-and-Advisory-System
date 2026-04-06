package com.example.Main.controller;

import com.example.Main.entity.ExpertContact;
import com.example.Main.repository.ExpertContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/expert-contact")
@CrossOrigin(origins = "http://localhost:8081")  // ✅ allow frontend app
public class ExpertContactController {

    @Autowired
    private ExpertContactRepository repository;

    @PostMapping("/submit")
    public String submitExpertContact(@RequestBody ExpertContact contact) {
        try {
            contact.setTimestamp(LocalDateTime.now());
            contact.setStatus("Pending");
            repository.save(contact);
            return "Query submitted successfully!";
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }
}
