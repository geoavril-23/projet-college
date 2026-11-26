package tg.agbalepedogan.site.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import tg.agbalepedogan.site.config.SchoolInfo;
import tg.agbalepedogan.site.service.SchoolInfoService;

@WebMvcTest(SchoolInfoController.class)
class SchoolInfoControllerTest {
    @Autowired MockMvc mvc;
    @MockBean SchoolInfoService service;

    @Test
    void getSchoolInfo_returns200() throws Exception {
        when(service.getInfo()).thenReturn(
            new SchoolInfo("Collège Test", "Slogan", "Description", "Lomé, Togo", "", "", ""));

        mvc.perform(get("/api/school-info"))
           .andExpect(status().isOk())
           .andExpect(jsonPath("$.name").value("Collège Test"))
           .andExpect(jsonPath("$.description").value("Description"))
           .andExpect(jsonPath("$.address").value("Lomé, Togo"))
           .andExpect(jsonPath("$.openingHours").exists());
    }
}
