import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="page-hero">
      <div class="container">
        <span class="eyebrow"><i class="bi bi-flag-fill"></i> À propos</span>
        <h1>Le Collège Protestant d'Agbalépédogan</h1>
        <p>Découvrez notre établissement, notre mission et notre nouveau terrain synthétique.</p>
      </div>
    </header>

    <section class="section-pad">
      <div class="container contact-card about-card">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <div class="about-collage">
              <div class="img-a"><img src="images/about-terrain-a.svg" alt="Terrain synthétique" loading="lazy"></div>
              <div class="img-b"><img src="images/about-terrain-b.svg" alt="Centre du terrain" loading="lazy"></div>
            </div>
          </div>
          <div class="col-lg-6">
            <span class="eyebrow"><i class="bi bi-building-fill"></i> Notre établissement</span>
            <h2 class="section-title mt-3 mb-3" style="font-size:clamp(1.7rem,3vw,2.4rem);">Un collège qui accompagne chaque élève.</h2>
            <p class="section-sub">Le Collège Protestant d'Agbalépédogan accompagne les élèves dans leur parcours scolaire avec exigence, bienveillance et attention portée à chacun.</p>
            <ul class="about-list mt-3">
              <li><span class="ic"><i class="bi bi-book-fill"></i></span><div><strong>Un enseignement de qualité</strong><div class="text-muted small">Un encadrement académique sérieux pour favoriser la réussite.</div></div></li>
              <li><span class="ic"><i class="bi bi-heart-fill"></i></span><div><strong>Des valeurs chrétiennes</strong><div class="text-muted small">Respect, honnêteté et solidarité guident la vie du collège.</div></div></li>
              <li><span class="ic"><i class="bi bi-trophy-fill"></i></span><div><strong>Un nouveau terrain synthétique</strong><div class="text-muted small">Un espace moderne pour le sport et les rencontres scolaires.</div></div></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad bg-white">
      <div class="container">
        <div class="text-center mx-auto mb-5" style="max-width:640px;">
          <span class="eyebrow"><i class="bi bi-bullseye"></i> Notre mission</span>
          <h2 class="section-title mt-3" style="font-size:clamp(1.8rem,3.2vw,2.5rem);">Former des jeunes responsables</h2>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4"><div class="why-card"><div class="why-ic"><i class="bi bi-lightbulb-fill"></i></div><h5 class="font-display fw-bold">Instruire</h5><p class="text-muted mb-0">Transmettre les savoirs et donner le goût d'apprendre.</p></div></div>
          <div class="col-md-6 col-lg-4"><div class="why-card"><div class="why-ic"><i class="bi bi-shield-check"></i></div><h5 class="font-display fw-bold">Éduquer</h5><p class="text-muted mb-0">Cultiver le respect, la discipline et le sens des responsabilités.</p></div></div>
          <div class="col-md-6 col-lg-4"><div class="why-card"><div class="why-ic"><i class="bi bi-activity"></i></div><h5 class="font-display fw-bold">Épanouir</h5><p class="text-muted mb-0">Offrir des espaces de sport et de vie pour grandir sereinement.</p></div></div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="cta-banner">
          <i class="bi bi-chat-heart-fill" style="font-size:2.4rem;"></i>
          <h2 class="mt-3">Envie d'en savoir plus ?</h2>
          <p class="mb-4" style="opacity:.92;">Contactez le collège, nous serons heureux de vous répondre.</p>
          <a routerLink="/contact" class="btn-cta"><i class="bi bi-envelope-fill me-2"></i>Nous contacter</a>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {}
