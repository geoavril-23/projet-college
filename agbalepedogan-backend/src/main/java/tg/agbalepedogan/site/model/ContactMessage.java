package tg.agbalepedogan.site.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class ContactMessage {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String nom;
    @Column(nullable = false) private String prenom;
    @Column(nullable = false) private String email;
    @Column(nullable = false, length = 1000) private String objet;
    private LocalDateTime createdAt = LocalDateTime.now();

    public ContactMessage() {}
    public ContactMessage(String nom, String prenom, String email, String objet) {
        this.nom = nom; this.prenom = prenom; this.email = email; this.objet = objet;
    }
    public Long getId() { return id; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public String getEmail() { return email; }
    public String getObjet() { return objet; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
