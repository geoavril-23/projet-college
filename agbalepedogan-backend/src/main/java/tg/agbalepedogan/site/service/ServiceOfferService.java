package tg.agbalepedogan.site.service;

import java.util.List;
import org.springframework.stereotype.Service;
import tg.agbalepedogan.site.model.ServiceOffer;
import tg.agbalepedogan.site.repository.ServiceOfferRepository;

@Service
public class ServiceOfferService {
    private final ServiceOfferRepository repository;
    public ServiceOfferService(ServiceOfferRepository repository) { this.repository = repository; }
    public List<ServiceOffer> findAll() { return repository.findAll(); }
}
