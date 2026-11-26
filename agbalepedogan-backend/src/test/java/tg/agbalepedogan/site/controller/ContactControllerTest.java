package tg.agbalepedogan.site.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import tg.agbalepedogan.site.dto.ContactRequest;
import tg.agbalepedogan.site.dto.ContactResponse;
import tg.agbalepedogan.site.service.ContactService;

@WebMvcTest(ContactController.class)
class ContactControllerTest {
    @Autowired MockMvc mvc;
    @MockBean ContactService service;

    @Test
    void postContact_validPayload_returns201() throws Exception {
        when(service.register(any(ContactRequest.class))).thenReturn(new ContactResponse(1L, "RECU", "ok"));
        String json = """
            {"nom":"Mensah","prenom":"Kofi","email":"kofi@example.com",
             "objet":"Demande d'informations sur les inscriptions"}""";

        mvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(json))
           .andExpect(status().isCreated())
           .andExpect(jsonPath("$.id").value(1))
           .andExpect(jsonPath("$.status").value("RECU"));
    }

    @Test
    void postContact_invalidPayload_returns400() throws Exception {
        String json = """
            {"nom":"","prenom":"","email":"pas-un-email","objet":"ab"}""";

        mvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(json))
           .andExpect(status().isBadRequest())
           .andExpect(jsonPath("$.errors.nom").exists())
           .andExpect(jsonPath("$.errors.prenom").exists())
           .andExpect(jsonPath("$.errors.email").exists())
           .andExpect(jsonPath("$.errors.objet").exists());
    }
}
