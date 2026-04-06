package com.example.Main.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // Disable CSRF for APIs

                .authorizeHttpRequests(auth -> auth
                        
                        // ✅ Public pages + your submit endpoint
                        .requestMatchers(
                                "/",
                                "/signup",
                                "/login",
                                "/expert-contact/submit",  // <-- your form submit API
                                "/api/queries",
                                "/api/another-data" ,
                                "api/users/**"
                        ).permitAll()

                        // ✅ All /api/** after login require authentication
                        .requestMatchers("/api/**").authenticated()

                        // ✅ Everything else also requires login
                        .anyRequest().authenticated()
                )

                // ✅ OAuth2 login (Google)
                .oauth2Login(oauth2 -> oauth2
                        .defaultSuccessUrl("http://localhost:8081/dashboard", true)
                )

                // ✅ Disable Spring’s default login page (we’re using React + Google)
                .formLogin(form -> form.disable())

                // ✅ Logout configuration
                .logout(logout -> logout
                        .logoutSuccessUrl("http://localhost:5173/login")
                        .invalidateHttpSession(true)
                        .deleteCookies("JSESSIONID")
                );

        return http.build();
    }
}
