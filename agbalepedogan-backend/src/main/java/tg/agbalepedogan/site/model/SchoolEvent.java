package tg.agbalepedogan.site.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class SchoolEvent {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String title;
    @Column(length = 1000) private String description;
    private LocalDate eventDate;
    private String location;

    public SchoolEvent() {}
    public SchoolEvent(String title, String description, LocalDate eventDate, String location) {
        this.title = title; this.description = description; this.eventDate = eventDate; this.location = location;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public LocalDate getEventDate() { return eventDate; }
    public String getLocation() { return location; }
}
