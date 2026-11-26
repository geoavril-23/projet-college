package tg.agbalepedogan.site.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import tg.agbalepedogan.site.model.ServiceOffer;
import tg.agbalepedogan.site.service.ServiceOfferService;

@RestController
@RequestMapping("/api/services")
public class ServiceOfferController {
    private final ServiceOfferService service;
    public ServiceOfferController(ServiceOfferService service) { this.service = service; }

    @GetMapping
    public List<ServiceOffer> getAll() { return service.findAll(); }
}
