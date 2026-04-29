

// // // package com.Ritco_HRMS.config;

// // // import org.springframework.context.annotation.Bean;
// // // import org.springframework.context.annotation.Configuration;
// // // import org.springframework.http.HttpMethod;
// // // import org.springframework.security.authentication.AuthenticationManager;
// // // import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
// // // import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// // // import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// // // import org.springframework.security.config.http.SessionCreationPolicy;
// // // import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// // // import org.springframework.security.crypto.password.PasswordEncoder;
// // // import org.springframework.security.web.SecurityFilterChain;
// // // import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// // // import org.springframework.web.cors.CorsConfiguration;
// // // import org.springframework.web.cors.CorsConfigurationSource;
// // // import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// // // import com.Ritco_HRMS.security.CustomUserDetailsService;
// // // import com.Ritco_HRMS.security.JwtAuthenticationFilter;
// // // import com.Ritco_HRMS.security.JwtTokenProvider;

// // // import java.util.Arrays;
// // // import java.util.List;

// // // @Configuration
// // // @EnableWebSecurity
// // // public class SecurityConfig {

// // //     private final JwtTokenProvider jwtTokenProvider;
// // //     private final CustomUserDetailsService customUserDetailsService;

// // //     public SecurityConfig(JwtTokenProvider jwtTokenProvider, CustomUserDetailsService customUserDetailsService) {
// // //         this.jwtTokenProvider = jwtTokenProvider;
// // //         this.customUserDetailsService = customUserDetailsService;
// // //     }

// // //     @Bean
// // //     public PasswordEncoder passwordEncoder() {
// // //         return new BCryptPasswordEncoder();
// // //     }

// // //     @Bean
// // //     public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
// // //         return authenticationConfiguration.getAuthenticationManager();
// // //     }

// // //     @Bean
// // //     public JwtAuthenticationFilter jwtAuthenticationFilter() {
// // //         return new JwtAuthenticationFilter(jwtTokenProvider, customUserDetailsService);
// // //     }

// // //     @Bean
// // //     public CorsConfigurationSource corsConfigurationSource() {
// // //         CorsConfiguration configuration = new CorsConfiguration();
        
// // //         // Combined allowed origins from both configurations
// // //         configuration.setAllowedOrigins(Arrays.asList(
// // //             "http://localhost:5173",
// // //             "http://localhost:5174",
// // //             "http://localhost:8081",
// // //             "http://localhost:3000"
// // //         ));
        
// // //         // Allow frontend connections with wildcard patterns (from first config)
// // //         configuration.setAllowedOriginPatterns(Arrays.asList(
// // //                 "http://localhost:*",
// // //                 "https://localhost:*",
// // //                 "http://127.0.0.1:*",
// // //                 "https://127.0.0.1:*",
// // //                 "http://[::1]:*",
// // //                 "https://[::1]:*"
// // //         ));
        
// // //         configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
// // //         configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept", "X-Requested-With", "Origin"));
// // //         configuration.setExposedHeaders(Arrays.asList("Authorization", "Content-Type", "Location"));
// // //         configuration.setAllowCredentials(true);
// // //         configuration.setMaxAge(3600L);

// // //         UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
// // //         source.registerCorsConfiguration("/**", configuration);
// // //         return source;
// // //     }

// // //     @Bean
// // //     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
// // //         http
// // //             .cors(cors -> cors.configurationSource(corsConfigurationSource()))
// // //             .csrf(csrf -> csrf.disable())
// // //             .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
// // //             .authorizeHttpRequests(auth -> auth
// // //                 // Auth endpoints - always public
// // //                 .requestMatchers("/api/auth/**").permitAll()

// // //                 // Email endpoints - must be permitted so frontend can reach them
// // //                 .requestMatchers("/api/email/**").permitAll()

// // //                 // Attendance - employees need to mark their own attendance
// // //                 .requestMatchers(HttpMethod.POST, "/api/attendance/**").permitAll()
// // //                 .requestMatchers(HttpMethod.GET, "/api/attendance/**").permitAll()
// // //                 .requestMatchers(HttpMethod.PUT, "/api/attendance/**").permitAll()

// // //                 // Leaves
// // //                 .requestMatchers("/api/leaves/**").permitAll()

// // //                 // Announcements
// // //                 .requestMatchers(HttpMethod.GET, "/api/announcements/**").permitAll()
// // //                 .requestMatchers(HttpMethod.POST, "/api/announcements/**").permitAll()

// // //                 // Employees - read access
// // //                 .requestMatchers(HttpMethod.GET, "/api/employees/**").permitAll()

// // //                 // Everything else requires authentication
// // //                 .anyRequest().authenticated()
// // //             )
// // //             // Add JWT filter BEFORE UsernamePasswordAuthenticationFilter
// // //             .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

// // //         return http.build();
// // //     }
// // // }


// // // package com.Ritco_HRMS.config;

// // // import org.springframework.context.annotation.Bean;
// // // import org.springframework.context.annotation.Configuration;
// // // import org.springframework.http.HttpMethod;
// // // import org.springframework.security.authentication.AuthenticationManager;
// // // import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
// // // import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// // // import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// // // import org.springframework.security.config.http.SessionCreationPolicy;
// // // import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// // // import org.springframework.security.crypto.password.PasswordEncoder;
// // // import org.springframework.security.web.SecurityFilterChain;
// // // import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// // // import org.springframework.web.cors.CorsConfiguration;
// // // import org.springframework.web.cors.CorsConfigurationSource;
// // // import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// // // import com.Ritco_HRMS.security.CustomUserDetailsService;
// // // import com.Ritco_HRMS.security.JwtAuthenticationFilter;
// // // import com.Ritco_HRMS.security.JwtTokenProvider;

// // // import java.util.Arrays;

// // // @Configuration
// // // @EnableWebSecurity
// // // public class SecurityConfig {

// // //     private final JwtTokenProvider jwtTokenProvider;
// // //     private final CustomUserDetailsService customUserDetailsService;

// // //     public SecurityConfig(JwtTokenProvider jwtTokenProvider, CustomUserDetailsService customUserDetailsService) {
// // //         this.jwtTokenProvider = jwtTokenProvider;
// // //         this.customUserDetailsService = customUserDetailsService;
// // //     }

// // //     @Bean
// // //     public PasswordEncoder passwordEncoder() {
// // //         return new BCryptPasswordEncoder();
// // //     }

// // //     @Bean
// // //     public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
// // //         return authenticationConfiguration.getAuthenticationManager();
// // //     }

// // //     @Bean
// // //     public JwtAuthenticationFilter jwtAuthenticationFilter() {
// // //         return new JwtAuthenticationFilter(jwtTokenProvider, customUserDetailsService);
// // //     }

// // //     @Bean
// // //     public CorsConfigurationSource corsConfigurationSource() {
// // //         CorsConfiguration configuration = new CorsConfiguration();

// // //         configuration.setAllowedOrigins(Arrays.asList(
// // //             "http://localhost:5173",
// // //             "http://localhost:5174",
// // //             "http://localhost:8081",
// // //             "http://localhost:3000"
// // //         ));

// // //         configuration.setAllowedOriginPatterns(Arrays.asList(
// // //             "http://localhost:*",
// // //             "https://localhost:*",
// // //             "http://127.0.0.1:*",
// // //             "https://127.0.0.1:*",
// // //             "http://[::1]:*",
// // //             "https://[::1]:*"
// // //         ));

// // //         configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
// // //         configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept", "X-Requested-With", "Origin"));
// // //         configuration.setExposedHeaders(Arrays.asList("Authorization", "Content-Type", "Location"));
// // //         configuration.setAllowCredentials(true);
// // //         configuration.setMaxAge(3600L);

// // //         UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
// // //         source.registerCorsConfiguration("/**", configuration);
// // //         return source;
// // //     }

// // //     @Bean
// // //     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
// // //         http
// // //             .cors(cors -> cors.configurationSource(corsConfigurationSource()))
// // //             .csrf(csrf -> csrf.disable())
// // //             .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
// // //             .authorizeHttpRequests(auth -> auth

// // //                 // Auth endpoints - always public
// // //                 .requestMatchers("/api/auth/**").permitAll()

// // //                 // Email endpoints
// // //                 .requestMatchers("/api/email/**").permitAll()

// // //                 // Attendance
// // //                 .requestMatchers(HttpMethod.GET,  "/api/attendance/**").permitAll()
// // //                 .requestMatchers(HttpMethod.POST, "/api/attendance/**").permitAll()
// // //                 .requestMatchers(HttpMethod.PUT,  "/api/attendance/**").permitAll()

// // //                 // Leaves
// // //                 .requestMatchers("/api/leaves/**").permitAll()

// // //                 // Announcements
// // //                 .requestMatchers(HttpMethod.GET,  "/api/announcements/**").permitAll()
// // //                 .requestMatchers(HttpMethod.POST, "/api/announcements/**").permitAll()

// // //                 // Employees - full access
// // //                 .requestMatchers(HttpMethod.GET,    "/api/employees/**").permitAll()
// // //                 .requestMatchers(HttpMethod.POST,   "/api/employees/**").permitAll()  // ← ADDED
// // //                 .requestMatchers(HttpMethod.PUT,    "/api/employees/**").permitAll()  // ← ADDED
// // //                 .requestMatchers(HttpMethod.DELETE, "/api/employees/**").permitAll()  // ← ADDED

// // //                 // Everything else requires authentication
// // //                 .anyRequest().authenticated()
// // //             )
// // //             .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

// // //         return http.build();
// // //     }
// // // }



// // // package com.Ritco_HRMS.config;

// // // import org.springframework.context.annotation.Bean;
// // // import org.springframework.context.annotation.Configuration;
// // // import org.springframework.http.HttpMethod;
// // // import org.springframework.security.authentication.AuthenticationManager;
// // // import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
// // // import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// // // import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// // // import org.springframework.security.config.http.SessionCreationPolicy;
// // // import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// // // import org.springframework.security.crypto.password.PasswordEncoder;
// // // import org.springframework.security.web.SecurityFilterChain;
// // // import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// // // import org.springframework.web.cors.CorsConfiguration;
// // // import org.springframework.web.cors.CorsConfigurationSource;
// // // import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// // // import com.Ritco_HRMS.security.CustomUserDetailsService;
// // // import com.Ritco_HRMS.security.JwtAuthenticationFilter;
// // // import com.Ritco_HRMS.security.JwtTokenProvider;

// // // import java.util.Arrays;

// // // @Configuration
// // // @EnableWebSecurity
// // // public class SecurityConfig {

// // //     private final JwtTokenProvider jwtTokenProvider;
// // //     private final CustomUserDetailsService customUserDetailsService;

// // //     public SecurityConfig(JwtTokenProvider jwtTokenProvider, CustomUserDetailsService customUserDetailsService) {
// // //         this.jwtTokenProvider = jwtTokenProvider;
// // //         this.customUserDetailsService = customUserDetailsService;
// // //     }

// // //     @Bean
// // //     public PasswordEncoder passwordEncoder() {
// // //         return new BCryptPasswordEncoder();
// // //     }

// // //     @Bean
// // //     public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
// // //         return authenticationConfiguration.getAuthenticationManager();
// // //     }

// // //     @Bean
// // //     public JwtAuthenticationFilter jwtAuthenticationFilter() {
// // //         return new JwtAuthenticationFilter(jwtTokenProvider, customUserDetailsService);
// // //     }

// // //     @Bean
// // //     public CorsConfigurationSource corsConfigurationSource() {
// // //         CorsConfiguration configuration = new CorsConfiguration();

// // //         configuration.setAllowedOrigins(Arrays.asList(
// // //             "http://localhost:5173",
// // //             "http://localhost:5174",
// // //             "http://localhost:8081",
// // //             "http://localhost:3000"
// // //         ));

// // //         configuration.setAllowedOriginPatterns(Arrays.asList(
// // //             "http://localhost:*",
// // //             "https://localhost:*",
// // //             "http://127.0.0.1:*",
// // //             "https://127.0.0.1:*",
// // //             "http://[::1]:*",
// // //             "https://[::1]:*"
// // //         ));

// // //         configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
// // //         configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept", "X-Requested-With", "Origin"));
// // //         configuration.setExposedHeaders(Arrays.asList("Authorization", "Content-Type", "Location"));
// // //         configuration.setAllowCredentials(true);
// // //         configuration.setMaxAge(3600L);

// // //         UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
// // //         source.registerCorsConfiguration("/**", configuration);
// // //         return source;
// // //     }

// // //     @Bean
// // //     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
// // //         http
// // //             .cors(cors -> cors.configurationSource(corsConfigurationSource()))
// // //             .csrf(csrf -> csrf.disable())
// // //             .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
// // //             .authorizeHttpRequests(auth -> auth

// // //                 // Auth endpoints - always public
// // //                 .requestMatchers("/api/auth/**").permitAll()

// // //                 // Email endpoints
// // //                 .requestMatchers("/api/email/**").permitAll()

// // //                 // Attendance
// // //                 .requestMatchers(HttpMethod.GET,  "/api/attendance/**").permitAll()
// // //                 .requestMatchers(HttpMethod.POST, "/api/attendance/**").permitAll()
// // //                 .requestMatchers(HttpMethod.PUT,  "/api/attendance/**").permitAll()

// // //                 // Leaves
// // //                 .requestMatchers("/api/leaves/**").permitAll()

// // //                 // Announcements
// // //                 .requestMatchers(HttpMethod.GET,  "/api/announcements/**").permitAll()
// // //                 .requestMatchers(HttpMethod.POST, "/api/announcements/**").permitAll()

// // //                 // Employees - full access
// // //                 .requestMatchers(HttpMethod.GET,    "/api/employees/**").permitAll()
// // //                 .requestMatchers(HttpMethod.POST,   "/api/employees/**").permitAll()
// // //                 .requestMatchers(HttpMethod.PUT,    "/api/employees/**").permitAll()
// // //                 .requestMatchers(HttpMethod.DELETE, "/api/employees/**").permitAll()

// // //                 // ========== CERTIFICATES ENDPOINTS - ADD THESE ==========
// // //                 .requestMatchers(HttpMethod.GET,    "/api/certificates/**").permitAll()  // Allow viewing certificates
// // //                 .requestMatchers(HttpMethod.POST,   "/api/certificates/**").permitAll()  // Allow generating certificates
// // //                 .requestMatchers(HttpMethod.DELETE, "/api/certificates/**").permitAll()  // Allow deleting certificates
// // //                 // =======================================================

// // //                 // Everything else requires authentication
// // //                 .anyRequest().authenticated()
// // //             )
// // //             .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

// // //         return http.build();
// // //     }
// // // }


// // package com.Ritco_HRMS.config;

// // import org.springframework.context.annotation.Bean;
// // import org.springframework.context.annotation.Configuration;
// // import org.springframework.http.HttpMethod;
// // import org.springframework.security.authentication.AuthenticationManager;
// // import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
// // import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// // import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// // import org.springframework.security.config.http.SessionCreationPolicy;
// // import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// // import org.springframework.security.crypto.password.PasswordEncoder;
// // import org.springframework.security.web.SecurityFilterChain;
// // import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// // import org.springframework.web.cors.CorsConfiguration;
// // import org.springframework.web.cors.CorsConfigurationSource;
// // import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// // import com.Ritco_HRMS.security.CustomUserDetailsService;
// // import com.Ritco_HRMS.security.JwtAuthenticationFilter;
// // import com.Ritco_HRMS.security.JwtTokenProvider;

// // import java.util.Arrays;

// // @Configuration
// // @EnableWebSecurity
// // public class SecurityConfig {

// //     private final JwtTokenProvider jwtTokenProvider;
// //     private final CustomUserDetailsService customUserDetailsService;

// //     public SecurityConfig(JwtTokenProvider jwtTokenProvider, CustomUserDetailsService customUserDetailsService) {
// //         this.jwtTokenProvider = jwtTokenProvider;
// //         this.customUserDetailsService = customUserDetailsService;
// //     }

// //     @Bean
// //     public PasswordEncoder passwordEncoder() {
// //         return new BCryptPasswordEncoder();
// //     }

// //     @Bean
// //     public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
// //         return authenticationConfiguration.getAuthenticationManager();
// //     }

// //     @Bean
// //     public JwtAuthenticationFilter jwtAuthenticationFilter() {
// //         return new JwtAuthenticationFilter(jwtTokenProvider, customUserDetailsService);
// //     }

// //     @Bean
// //     public CorsConfigurationSource corsConfigurationSource() {
// //         CorsConfiguration configuration = new CorsConfiguration();

// //         configuration.setAllowedOrigins(Arrays.asList(
// //             "http://localhost:5173",
// //             "http://localhost:5174",
// //             "http://localhost:8081",
// //             "http://localhost:3000"
// //         ));

// //         configuration.setAllowedOriginPatterns(Arrays.asList(
// //             "http://localhost:*",
// //             "https://localhost:*",
// //             "http://127.0.0.1:*",
// //             "https://127.0.0.1:*",
// //             "http://[::1]:*",
// //             "https://[::1]:*"
// //         ));

// //         configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
// //         configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept", "X-Requested-With", "Origin"));
// //         configuration.setExposedHeaders(Arrays.asList("Authorization", "Content-Type", "Location"));
// //         configuration.setAllowCredentials(true);
// //         configuration.setMaxAge(3600L);

// //         UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
// //         source.registerCorsConfiguration("/**", configuration);
// //         return source;
// //     }

// //     @Bean
// //     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
// //         http
// //             .cors(cors -> cors.configurationSource(corsConfigurationSource()))
// //             .csrf(csrf -> csrf.disable())
// //             .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
// //             .authorizeHttpRequests(auth -> auth

// //                 // Auth endpoints - always public
// //                 .requestMatchers("/api/auth/**").permitAll()

// //                 // Email endpoints
// //                 .requestMatchers("/api/email/**").permitAll()

// //                 // Attendance
// //                 .requestMatchers(HttpMethod.GET,  "/api/attendance/**").permitAll()
// //                 .requestMatchers(HttpMethod.POST, "/api/attendance/**").permitAll()
// //                 .requestMatchers(HttpMethod.PUT,  "/api/attendance/**").permitAll()

// //                 // Leaves
// //                 .requestMatchers("/api/leaves/**").permitAll()

// //                 // Announcements
// //                 .requestMatchers(HttpMethod.GET,  "/api/announcements/**").permitAll()
// //                 .requestMatchers(HttpMethod.POST, "/api/announcements/**").permitAll()

// //                 // Employees - full access
// //                 .requestMatchers(HttpMethod.GET,    "/api/employees/**").permitAll()
// //                 .requestMatchers(HttpMethod.POST,   "/api/employees/**").permitAll()
// //                 .requestMatchers(HttpMethod.PUT,    "/api/employees/**").permitAll()
// //                 .requestMatchers(HttpMethod.DELETE, "/api/employees/**").permitAll()

// //                 // ========== BRANCHES ENDPOINTS - ADD THESE ==========
// //                 .requestMatchers(HttpMethod.GET,    "/api/branches/**").permitAll()  // GET all branches, by ID, details, search, available
// //                 .requestMatchers(HttpMethod.POST,   "/api/branches/**").permitAll()  // POST create, assign employee/vehicle
// //                 .requestMatchers(HttpMethod.PUT,    "/api/branches/**").permitAll()  // PUT update branch
// //                 .requestMatchers(HttpMethod.DELETE, "/api/branches/**").permitAll()  // DELETE delete branch, unassign
// //                 // =======================================================

// //                 // ========== CERTIFICATES ENDPOINTS ==========
// //                 .requestMatchers(HttpMethod.GET,    "/api/certificates/**").permitAll()
// //                 .requestMatchers(HttpMethod.POST,   "/api/certificates/**").permitAll()
// //                 .requestMatchers(HttpMethod.DELETE, "/api/certificates/**").permitAll()
// //                 // =======================================================

// //                 // Everything else requires authentication
// //                 .anyRequest().authenticated()
// //             )
// //             .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

// //         return http.build();
// //     }
// // }


// package com.Ritco_HRMS.config;

// import org.springframework.context.annotation.Bean;
// import org.springframework.context.annotation.Configuration;
// import org.springframework.http.HttpMethod;
// import org.springframework.security.authentication.AuthenticationManager;
// import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
// import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// import org.springframework.security.config.http.SessionCreationPolicy;
// import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.security.web.SecurityFilterChain;
// import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// import org.springframework.web.cors.CorsConfiguration;
// import org.springframework.web.cors.CorsConfigurationSource;
// import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// import com.Ritco_HRMS.security.CustomUserDetailsService;
// import com.Ritco_HRMS.security.JwtAuthenticationFilter;
// import com.Ritco_HRMS.security.JwtTokenProvider;

// import java.util.Arrays;

// @Configuration
// @EnableWebSecurity
// public class SecurityConfig {

//     private final JwtTokenProvider jwtTokenProvider;
//     private final CustomUserDetailsService customUserDetailsService;

//     public SecurityConfig(JwtTokenProvider jwtTokenProvider, CustomUserDetailsService customUserDetailsService) {
//         this.jwtTokenProvider = jwtTokenProvider;
//         this.customUserDetailsService = customUserDetailsService;
//     }

//     @Bean
//     public PasswordEncoder passwordEncoder() {
//         return new BCryptPasswordEncoder();
//     }

//     @Bean
//     public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
//         return authenticationConfiguration.getAuthenticationManager();
//     }

//     @Bean
//     public JwtAuthenticationFilter jwtAuthenticationFilter() {
//         return new JwtAuthenticationFilter(jwtTokenProvider, customUserDetailsService);
//     }

//     @Bean
//     public CorsConfigurationSource corsConfigurationSource() {
//         CorsConfiguration configuration = new CorsConfiguration();
//         configuration.setAllowedOrigins(Arrays.asList("http://localhost:5173"));
//         configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
//         configuration.setAllowedHeaders(Arrays.asList("*"));
//         configuration.setAllowCredentials(true);
        
//         UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
//         source.registerCorsConfiguration("/**", configuration);
//         return source;
//     }

//     @Bean
//     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
//         http
//             .cors(cors -> cors.configurationSource(corsConfigurationSource()))
//             .csrf(csrf -> csrf.disable())
//             .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
//             .authorizeHttpRequests(auth -> auth
//                 // Public endpoints - NO AUTHENTICATION REQUIRED
//                 .requestMatchers(
//                     "/api/auth/**",
//                     "/api/email/**",
//                     "/api/branches/**",      // ✅ ADD THIS - Makes all branch endpoints public
//                     "/api/attendance/**",
//                     "/api/leaves/**",
//                     "/api/announcements/**",
//                     "/api/employees/**",
//                     "/api/certificates/**"
//                 ).permitAll()
//                 // All other requests need authentication
//                 .anyRequest().authenticated()
//             )
//             // Optional: Add this to filter out authentication for public endpoints
//             .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

//         return http.build();
//     }
// }


// src/main/java/com/Ritco_HRMS/config/SecurityConfig.java
package com.Ritco_HRMS.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.Ritco_HRMS.security.CustomUserDetailsService;
import com.Ritco_HRMS.security.JwtAuthenticationFilter;
import com.Ritco_HRMS.security.JwtTokenProvider;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtTokenProvider jwtTokenProvider;
    private final CustomUserDetailsService customUserDetailsService;

    public SecurityConfig(JwtTokenProvider jwtTokenProvider, CustomUserDetailsService customUserDetailsService) {
        this.jwtTokenProvider = jwtTokenProvider;
        this.customUserDetailsService = customUserDetailsService;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }

    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter() {
        return new JwtAuthenticationFilter(jwtTokenProvider, customUserDetailsService);
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
        configuration.setAllowedOrigins(Arrays.asList(
            "http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:8081",
            "http://localhost:3000"
        ));
        
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setExposedHeaders(Arrays.asList("Authorization", "Content-Type"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Public endpoints - NO AUTHENTICATION REQUIRED
                .requestMatchers(
                    "/api/auth/**",
                    "/api/email/**",
                    "/api/branches/**",
                    "/api/attendance/**",
                    "/api/leaves/**",
                    "/api/announcements/**",
                    "/api/employees/**",
                    "/api/certificates/**"
                ).permitAll()
                // All other requests need authentication
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}