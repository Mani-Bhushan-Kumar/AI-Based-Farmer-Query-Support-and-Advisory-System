package com.example.Main.repository;

import com.example.Main.entity.ExpertContact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ExpertContactRepository extends JpaRepository<ExpertContact, Long> {
}
