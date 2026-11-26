package tg.agbalepedogan.site.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import tg.agbalepedogan.site.model.SchoolEvent;
import tg.agbalepedogan.site.service.SchoolEventService;

@RestController
@RequestMapping("/api/events")
public class SchoolEventController {
    private final SchoolEventService service;
    public SchoolEventController(SchoolEventService service) { this.service = service; }

    @GetMapping
    public List<SchoolEvent> getAll() { return service.findAll(); }
}
