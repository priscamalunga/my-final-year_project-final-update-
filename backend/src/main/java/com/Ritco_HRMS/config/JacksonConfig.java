
package com.Ritco_HRMS.config;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.hibernate5.jakarta.Hibernate5JakartaModule;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.converter.json.Jackson2ObjectMapperBuilder;

@Configuration
public class JacksonConfig {

    @Bean
    public Jackson2ObjectMapperBuilder jackson2ObjectMapperBuilder() {
        return new Jackson2ObjectMapperBuilder()
            .modulesToInstall(
                new Hibernate5JakartaModule(),
                new JavaTimeModule()          // ← fixes LocalDateTime deserialization
            )
            .featuresToDisable(
                SerializationFeature.FAIL_ON_EMPTY_BEANS,
                SerializationFeature.WRITE_DATES_AS_TIMESTAMPS  // ← send ISO strings not arrays
            )
            .featuresToDisable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES); // ← ignore extra fields from frontend
    }
}