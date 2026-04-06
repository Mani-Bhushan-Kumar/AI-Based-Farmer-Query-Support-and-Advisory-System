package com.example.Main.controller;

import com.example.Main.entity.User;
import com.example.Main.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@CrossOrigin(origins="http://localhost:8081") // React frontend
@RestController
@RequestMapping("/") // Root mapping
public class AuthController {

    @Autowired
    private UserService userService;


    @GetMapping("/")
    public String home() {
        return "Welcome to the Auth Backend!";
    }

    @PostMapping("/signup")
    public User signup(@RequestBody Map<String, String> body) {
        String name = body.get("name");
        String email = body.get("email");
        String password = body.get("password");
        return userService.signup(name, email, password);
    }

    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");
        return userService.login(email, password);
    }
}
