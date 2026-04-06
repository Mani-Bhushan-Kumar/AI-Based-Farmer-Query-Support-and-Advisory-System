package com.example.Main.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Main.entity.ExpertContact;
import com.example.Main.repository.ExpertContactRepository;

@Service
public class ExpertContactService {

    private final ExpertContactRepository repository;

    public ExpertContactService(ExpertContactRepository repository) {
        this.repository = repository;
    }

    public ExpertContact save(ExpertContact contact) {
        return repository.save(contact);
    }

    public List<ExpertContact> getAll() {
        return repository.findAll();
    }
}
