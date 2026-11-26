package tg.agbalepedogan.site.service;

import java.util.List;
import org.springframework.stereotype.Service;
import tg.agbalepedogan.site.model.SchoolEvent;
import tg.agbalepedogan.site.repository.SchoolEventRepository;

@Service
public class SchoolEventService {
    private final SchoolEventRepository repository;
    public SchoolEventService(SchoolEventRepository repository) { this.repository = repository; }
    public List<SchoolEvent> findAll() { return repository.findAllByOrderByEventDateAsc(); }
}
