package tg.agbalepedogan.site.controller;

import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import tg.agbalepedogan.site.dto.ContactRequest;
import tg.agbalepedogan.site.dto.ContactResponse;
import tg.agbalepedogan.site.service.ContactService;

@RestController
@RequestMapping("/api/contact")
public class ContactController {
    private final ContactService service;
    public ContactController(ContactService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<ContactResponse> send(@Valid @RequestBody ContactRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.register(request));
    }
}
