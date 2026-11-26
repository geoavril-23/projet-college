package tg.agbalepedogan.site.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tg.agbalepedogan.site.model.ContactMessage;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {}
