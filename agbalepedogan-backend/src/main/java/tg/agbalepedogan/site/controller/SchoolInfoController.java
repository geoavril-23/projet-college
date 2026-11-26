package tg.agbalepedogan.site.controller;

import org.springframework.web.bind.annotation.*;
import tg.agbalepedogan.site.config.SchoolInfo;
import tg.agbalepedogan.site.service.SchoolInfoService;

@RestController
@RequestMapping("/api/school-info")
public class SchoolInfoController {
    private final SchoolInfoService service;
    public SchoolInfoController(SchoolInfoService service) { this.service = service; }

    @GetMapping
    public SchoolInfo get() { return service.getInfo(); }
}
