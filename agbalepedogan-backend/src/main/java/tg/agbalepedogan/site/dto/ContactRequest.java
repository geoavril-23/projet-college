package tg.agbalepedogan.site.dto;

import jakarta.validation.constraints.*;

public record ContactRequest(
    @NotBlank(message = "Le nom est obligatoire") @Size(max = 100) String nom,
    @NotBlank(message = "Le prénom est obligatoire") @Size(max = 100) String prenom,
    @NotBlank(message = "L'email est obligatoire") @Email(message = "Email invalide") String email,
    @NotBlank(message = "L'objet est obligatoire") @Size(min = 5, max = 1000, message = "L'objet doit contenir entre 5 et 1000 caractères") String objet
) {}
