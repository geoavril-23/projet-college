package tg.agbalepedogan.site.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import tg.agbalepedogan.site.model.*;
import tg.agbalepedogan.site.service.ServiceOfferService;

@WebMvcTest(ServiceOfferController.class)
class ServiceOfferControllerTest {
    @Autowired MockMvc mvc;
    @MockBean ServiceOfferService service;

    @Test
    void getServices_returns200AndList() throws Exception {
        when(service.findAll()).thenReturn(List.of(
            new ServiceOffer("Terrain synthétique", "Desc", ServiceCategory.INFRASTRUCTURE, "img.jpg")));

        mvc.perform(get("/api/services"))
           .andExpect(status().isOk())
           .andExpect(jsonPath("$[0].title").value("Terrain synthétique"))
           .andExpect(jsonPath("$[0].category").value("INFRASTRUCTURE"))
           .andExpect(jsonPath("$[0].imageUrl").value("img.jpg"));
    }
}
