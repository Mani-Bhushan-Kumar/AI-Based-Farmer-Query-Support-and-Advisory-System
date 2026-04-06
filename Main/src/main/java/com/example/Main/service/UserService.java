package com.example.Main.service;

import com.example.Main.entity.User;
import com.example.Main.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public User signup(String name, String email, String password) {
        if(userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        return userRepository.save(user);
    }

    public User login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String storedPassword = user.getPassword();

        // ✅ Handle both encoded and plain-text passwords
        if (storedPassword.startsWith("$2a$")) {
            // Already BCrypt encoded
            if (!passwordEncoder.matches(password, storedPassword)) {
                throw new RuntimeException("Invalid password");
            }
        } else {
            // Legacy plain-text password
            if (!storedPassword.equals(password)) {
                throw new RuntimeException("Invalid password");
            }
            // Auto-migrate: encode and save
            user.setPassword(passwordEncoder.encode(password));
            userRepository.save(user);
        }

        return user;
    }
}
