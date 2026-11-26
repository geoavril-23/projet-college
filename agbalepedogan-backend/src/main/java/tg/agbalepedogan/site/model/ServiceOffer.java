package tg.agbalepedogan.site.model;

import jakarta.persistence.*;

@Entity
public class ServiceOffer {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String title;
    @Column(length = 1000) private String description;
    @Enumerated(EnumType.STRING) private ServiceCategory category;
    private String imageUrl;

    public ServiceOffer() {}
    public ServiceOffer(String title, String description, ServiceCategory category, String imageUrl) {
        this.title = title; this.description = description; this.category = category; this.imageUrl = imageUrl;
    }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public ServiceCategory getCategory() { return category; }
    public void setCategory(ServiceCategory category) { this.category = category; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
