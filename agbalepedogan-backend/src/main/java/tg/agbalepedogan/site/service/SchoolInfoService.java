package tg.agbalepedogan.site.service;

import org.springframework.stereotype.Service;
import tg.agbalepedogan.site.config.SchoolInfo;

@Service
public class SchoolInfoService {
    private final SchoolInfo info;
    public SchoolInfoService(SchoolInfo info) { this.info = info; }
    public SchoolInfo getInfo() { return info; }
}
