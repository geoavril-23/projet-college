package tg.agbalepedogan.site.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** Informations du collège, lues dans application.properties (préfixe "school"). */
@ConfigurationProperties(prefix = "school")
public record SchoolInfo(
    String name,
    String slogan,
    String description,
    String address,
    String email,
    String phone,
    String openingHours
) {}
