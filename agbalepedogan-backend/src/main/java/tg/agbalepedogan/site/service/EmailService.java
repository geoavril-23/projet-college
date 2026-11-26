package tg.agbalepedogan.site.service;

import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import tg.agbalepedogan.site.model.ContactMessage;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${school.email:}")
    private String schoolEmail;

    @Value("${spring.mail.username:}")
    private String senderEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendContactNotification(ContactMessage msg) {
        log.info("=== Tentative envoi email ===");
        log.info("Expéditeur configuré : {}", senderEmail);
        log.info("Destinataire configuré : {}", schoolEmail);

        if (schoolEmail == null || schoolEmail.isBlank()) {
            log.warn("school.email non configuré. Email ignoré.");
            return;
        }
        try {
            MimeMessage mime = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mime, false, "UTF-8");

            helper.setFrom(senderEmail);
            helper.setTo(schoolEmail);
            helper.setReplyTo(msg.getEmail());
            helper.setSubject("Nouveau message de contact - " + msg.getNom() + " " + msg.getPrenom());
            helper.setText(
                "Vous avez reçu un nouveau message via le formulaire de contact.\n\n" +
                "Nom    : " + msg.getNom() + " " + msg.getPrenom() + "\n" +
                "Email  : " + msg.getEmail() + "\n\n" +
                "Message :\n" + msg.getObjet() + "\n\n" +
                "---\n" +
                "Message enregistré en base (ID : " + msg.getId() + ")"
            );

            mailSender.send(mime);
            log.info("=== Email envoyé avec succès (ID message : {}) ===", msg.getId());

        } catch (MailException e) {
            log.error("=== ECHEC envoi email : {} ===", e.getMessage(), e);
        } catch (Exception e) {
            log.error("=== ERREUR inattendue lors de l'envoi : {} ===", e.getMessage(), e);
        }
    }
}
