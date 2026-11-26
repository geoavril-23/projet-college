import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { GALLERY } from '../../core/gallery.config';
import { CATEGORY_ICON, CATEGORY_LABEL, SchoolEvent, ServiceOffer } from '../../core/models';
import { SiteInfoService } from '../../core/site-info.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- ============ HERO ============ -->
    <header class="hero">
      <div class="hero-glow"></div>
      <span class="blob blob-1"></span>
      <span class="blob blob-2"></span>
      <span class="blob blob-3"></span>
      <div class="container position-relative">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <span class="eyebrow"><i class="bi bi-patch-check-fill"></i> Terrain synthétique déjà inauguré</span>
            <h1 class="hero-title mt-4">Apprendre, grandir et
              <span class="accent-underline">jouer<svg viewBox="0 0 200 14" preserveAspectRatio="none"><path d="M2 10 Q 50 2 100 8 T 198 6" stroke="#F59E0B" stroke-width="5" fill="none" stroke-linecap="round"/></svg></span>
              ensemble.</h1>
            <p class="hero-lead mt-4">Bienvenue au Collège Protestant d'Agbalépédogan. Notre terrain synthétique est déjà inauguré et confirmé : un espace moderne désormais ouvert pour le sport, l'épanouissement et la réussite de nos élèves.</p>
            <div class="d-flex flex-wrap gap-3 mt-4">
              <a routerLink="/a-propos" class="btn-hw-primary">Découvrir le collège <i class="bi bi-arrow-right"></i></a>
              <a routerLink="/contact" class="btn-hw-outline"><i class="bi bi-envelope"></i> Nous contacter</a>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="hero-media">
              <div class="hero-media-frame">
                <img src="images/hero-terrain.svg" alt="Terrain synthétique du collège">
              </div>
              <div class="float-card float-card-1">
                <span class="fc-icon"><i class="bi bi-trophy-fill"></i></span>
                <div><div class="fc-val">Nouveau</div><div class="fc-label">Terrain synthétique</div></div>
              </div>
              <div class="float-card float-card-2">
                <span class="fc-icon"><i class="bi bi-people-fill"></i></span>
                <div><div class="fc-val">Ensemble</div><div class="fc-label">Élèves &amp; enseignants</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- ============ INAUGURATION ============ -->
    <section class="section-pad pt-0">
      <div class="container">
        <div class="inaug">
          <div class="row align-items-center g-4">
            <div class="col-lg-7">
              <span class="eyebrow" style="background:rgba(255,255,255,.18);color:#fff;"><i class="bi bi-check-circle-fill"></i> Déjà inauguré &amp; confirmé</span>
              <h2 class="mt-3">Terrain synthétique déjà inauguré</h2>
              <p class="lead-text">Ce n'est plus un projet : notre terrain synthétique est déjà inauguré et officiellement confirmé pour le sport et la vie scolaire.</p>
              <div class="inaug-date">
                <div><span class="day"><i class="bi bi-patch-check-fill"></i></span></div>
                <div><strong>Inauguration confirmée</strong><small><i class="bi bi-geo-alt-fill"></i> {{ event()?.location ?? "Collège Protestant d'Agbalépédogan" }}</small></div>
              </div>
              <div><a routerLink="/contact" class="btn-cta"><i class="bi bi-envelope-fill me-2"></i>Nous contacter</a></div>
            </div>
            <div class="col-lg-5">
              <div class="inaug-benefit"><i class="bi bi-sun-fill"></i><div><strong>Praticable toute l'année</strong><span>Une surface régulière pour s'entraîner par tous les temps.</span></div></div>
              <div class="inaug-benefit"><i class="bi bi-trophy-fill"></i><div><strong>Sport scolaire</strong><span>Entraînements, tournois et rencontres entre élèves.</span></div></div>
              <div class="inaug-benefit"><i class="bi bi-people-fill"></i><div><strong>Un lieu de rassemblement</strong><span>Un espace pour toute la communauté du collège.</span></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ PRÉSENTATION DU COLLÈGE ============ -->
    <section class="section-pad bg-white">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <div class="about-collage">
              <div class="img-a"><img src="images/about-terrain-a.svg" alt="Terrain du collège" loading="lazy"></div>
              <div class="img-b"><img src="images/about-terrain-b.svg" alt="Centre du terrain" loading="lazy"></div>
            </div>
          </div>
          <div class="col-lg-6">
            <span class="eyebrow"><i class="bi bi-building-fill"></i> Notre collège</span>
            <h2 class="section-title mt-3 mb-3" style="font-size:clamp(1.7rem,3vw,2.4rem);">Bienvenue au Collège Protestant d'Agbalépédogan</h2>
            <p class="section-sub">{{ site.info().description }}</p>
            <ul class="about-list mt-3">
              <li><span class="ic"><i class="bi bi-book-fill"></i></span><div><strong>Un enseignement de qualité</strong><div class="text-muted small">Un encadrement académique sérieux pour favoriser la réussite.</div></div></li>
              <li><span class="ic"><i class="bi bi-heart-fill"></i></span><div><strong>Des valeurs chrétiennes</strong><div class="text-muted small">Respect, honnêteté et solidarité guident la vie du collège.</div></div></li>
              <li><span class="ic"><i class="bi bi-trophy-fill"></i></span><div><strong>Un cadre moderne</strong><div class="text-muted small">Avec son terrain synthétique, le collège investit dans le sport et l'épanouissement.</div></div></li>
            </ul>
            <a routerLink="/a-propos" class="btn-hw-primary mt-3">En savoir plus <i class="bi bi-arrow-right"></i></a>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ SERVICES ============ -->
    <section class="section-pad" style="background:var(--clr-bg);">
      <div class="container">
        <div class="text-center mx-auto mb-5" style="max-width:640px;">
          <span class="eyebrow"><i class="bi bi-grid-fill"></i> Nos services</span>
          <h2 class="section-title mt-3" style="font-size:clamp(1.8rem,3.2vw,2.5rem);">Ce que nous offrons à nos élèves</h2>
        </div>
        @if (preview().length) {
          <div class="row g-4">
            @for (s of preview(); track s.id) {
              <div class="col-md-6 col-lg-4">
                <div class="cause-card">
                  <div class="cause-img">
                    <div [class]="'svc-img svc-' + s.category"><i class="bi" [class]="icon[s.category]"></i></div>
                    <span class="cause-tag">{{ label[s.category] }}</span>
                  </div>
                  <div class="cause-body">
                    <h5 class="font-display fw-bold">{{ s.title }}</h5>
                    <p class="text-muted small mb-0">{{ s.description }}</p>
                  </div>
                </div>
              </div>
            }
          </div>
        }
        <div class="text-center mt-5">
          <a routerLink="/services" class="btn-hw-primary">Voir tous les services <i class="bi bi-arrow-right"></i></a>
        </div>
      </div>
    </section>

    <!-- ============ VALEURS ============ -->
    <section class="section-pad bg-white">
      <div class="container">
        <div class="text-center mx-auto mb-5" style="max-width:640px;">
          <span class="eyebrow"><i class="bi bi-award-fill"></i> Pourquoi nous choisir</span>
          <h2 class="section-title mt-3" style="font-size:clamp(1.8rem,3.2vw,2.5rem);">Un cadre pour réussir</h2>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4"><div class="why-card"><div class="why-ic"><i class="bi bi-mortarboard-fill"></i></div><h5 class="font-display fw-bold">Excellence académique</h5><p class="text-muted mb-0">Un enseignement rigoureux pour préparer chaque élève à réussir.</p></div></div>
          <div class="col-md-6 col-lg-4"><div class="why-card"><div class="why-ic"><i class="bi bi-trophy-fill"></i></div><h5 class="font-display fw-bold">Sport et santé</h5><p class="text-muted mb-0">Notre terrain synthétique favorise la pratique du sport toute l'année.</p></div></div>
          <div class="col-md-6 col-lg-4"><div class="why-card"><div class="why-ic"><i class="bi bi-people-fill"></i></div><h5 class="font-display fw-bold">Valeurs et vie scolaire</h5><p class="text-muted mb-0">Respect, solidarité et discipline au quotidien.</p></div></div>
        </div>
      </div>
    </section>

    <!-- ============ GALERIE ============ -->
    <section class="section-pad" style="background:var(--clr-bg);">
      <div class="container">
        <div class="text-center mx-auto mb-5" style="max-width:640px;">
          <span class="eyebrow"><i class="bi bi-images"></i> Galerie</span>
          <h2 class="section-title mt-3" style="font-size:clamp(1.8rem,3.2vw,2.5rem);">Le terrain en images</h2>
          <p class="section-sub mx-auto mt-2">Les photos de notre terrain synthétique déjà inauguré seront présentées ici.</p>
        </div>
        <div class="row g-3">
          @for (g of gallery; track g.title) {
            <div class="col-6 col-lg-4">
              <div class="gallery-tile" [class.empty]="!g.src">
                @if (g.src) {
                  <img [src]="g.src" [alt]="g.title" loading="lazy">
                  <div class="gallery-cap">{{ g.title }}</div>
                } @else {
                  <div><i class="bi bi-camera-fill"></i><div class="gallery-cap">{{ g.title }}</div><small>Photo à venir</small></div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ============ CTA ============ -->
    <section class="section-pad">
      <div class="container">
        <div class="cta-banner">
          <i class="bi bi-chat-heart-fill" style="font-size:2.4rem;"></i>
          <h2 class="mt-3">Une question sur notre collège ?</h2>
          <p class="mb-4" style="opacity:.92;">Écrivez-nous, nous vous répondrons avec plaisir.</p>
          <a routerLink="/contact" class="btn-cta"><i class="bi bi-envelope-fill me-2"></i>Nous contacter</a>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent {
  private api = inject(ApiService);
  site = inject(SiteInfoService);
  event = signal<SchoolEvent | null>(null);
  services = signal<ServiceOffer[]>([]);
  preview = computed(() => this.services().slice(0, 3));
  icon = CATEGORY_ICON;
  label = CATEGORY_LABEL;
  gallery = GALLERY;

  constructor() {
    this.api.getEvents().subscribe({ next: (l) => this.event.set(l[0] ?? null), error: () => this.event.set(null) });
    this.api.getServices().subscribe({ next: (l) => this.services.set(l), error: () => this.services.set([]) });
  }
}
