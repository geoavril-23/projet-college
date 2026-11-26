package tg.agbalepedogan.site.service;

import org.springframework.stereotype.Service;
import tg.agbalepedogan.site.dto.ContactRequest;
import tg.agbalepedogan.site.dto.ContactResponse;
import tg.agbalepedogan.site.model.ContactMessage;
import tg.agbalepedogan.site.repository.ContactMessageRepository;

@Service
public class ContactService {
    private final ContactMessageRepository repository;
    private final EmailService emailService;

    public ContactService(ContactMessageRepository repository, EmailService emailService) {
        this.repository = repository;
        this.emailService = emailService;
    }

    public ContactResponse register(ContactRequest r) {
        // 1. Sauvegarde en base PostgreSQL
        ContactMessage saved = repository.save(new ContactMessage(
            r.nom().trim(), r.prenom().trim(), r.email().trim().toLowerCase(), r.objet().trim()));

        // 2. Envoi de l'email de notification (non bloquant si échec)
        emailService.sendContactNotification(saved);

        return new ContactResponse(saved.getId(), "RECU", "Merci, votre demande a bien été enregistrée.");
    }
}

