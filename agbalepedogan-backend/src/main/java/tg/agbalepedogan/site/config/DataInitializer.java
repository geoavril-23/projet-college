package tg.agbalepedogan.site.config;

import java.time.LocalDate;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import tg.agbalepedogan.site.model.*;
import tg.agbalepedogan.site.repository.*;

@Component
public class DataInitializer implements CommandLineRunner {
    private final ServiceOfferRepository services;
    private final SchoolEventRepository events;

    public DataInitializer(ServiceOfferRepository services, SchoolEventRepository events) {
        this.services = services; this.events = events;
    }

    @Override
    public void run(String... args) {
        if (services.count() == 0) {
            services.save(new ServiceOffer("Terrain synthétique",
                "Nouveau terrain synthétique du collège pour le sport scolaire et les compétitions.",
                ServiceCategory.INFRASTRUCTURE, "assets/terrain.jpg"));
            services.save(new ServiceOffer("Enseignement général",
                "Un encadrement académique de qualité, du premier au second cycle.",
                ServiceCategory.ACADEMIQUE, "assets/classe.jpg"));
            services.save(new ServiceOffer("Activités sportives",
                "Football, athlétisme et autres disciplines pour les élèves.",
                ServiceCategory.SPORT, "assets/sport.jpg"));
            services.save(new ServiceOffer("Vie scolaire",
                "Clubs, encadrement moral et suivi des élèves.",
                ServiceCategory.VIE_SCOLAIRE, "assets/vie.jpg"));
        }
        if (events.count() == 0) {
            // TODO : remplacer par la vraie date et le vrai programme de l'inauguration
            events.save(new SchoolEvent("Inauguration du terrain synthétique",
                "Cérémonie d'inauguration du nouveau terrain du collège.",
                LocalDate.now().plusMonths(1), "Collège Protestant d'Agbalépédogan"));
        }
    }
}
