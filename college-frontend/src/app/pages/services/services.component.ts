import { Component, computed, inject, signal } from '@angular/core';
import { ApiService } from '../../core/api.service';
import { CATEGORY_ICON, CATEGORY_LABEL, ServiceCategory, ServiceOffer } from '../../core/models';

@Component({
  selector: 'app-services',
  standalone: true,
  template: `
    <header class="page-hero">
      <div class="container">
        <span class="eyebrow"><i class="bi bi-grid-fill"></i> Services</span>
        <h1>Nos services</h1>
        <p>Tout ce que le collège met à disposition de ses élèves.</p>
      </div>
    </header>

    <section class="section-pad bg-white">
      <div class="container">
        @if (loading()) {
          <p class="state-msg">Chargement des services…</p>
        } @else if (error()) {
          <p class="state-msg error">Impossible de charger les services pour le moment. Vérifiez que le serveur est démarré.</p>
        } @else {
          <div class="d-flex flex-wrap justify-content-center gap-2 mb-5">
            <button type="button" class="chip" [class.active]="filter() === 'ALL'" (click)="filter.set('ALL')">Tous</button>
            @for (c of categories(); track c) {
              <button type="button" class="chip" [class.active]="filter() === c" (click)="filter.set(c)">{{ label[c] }}</button>
            }
          </div>

          <div class="row g-4">
            @for (s of visible(); track s.id) {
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
            } @empty {
              <p class="state-msg">Aucun service dans cette catégorie.</p>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class ServicesComponent {
  private api = inject(ApiService);
  services = signal<ServiceOffer[]>([]);
  loading = signal(true);
  error = signal(false);
  filter = signal<ServiceCategory | 'ALL'>('ALL');
  icon = CATEGORY_ICON;
  label = CATEGORY_LABEL;

  categories = computed(() => [...new Set(this.services().map((s) => s.category))]);
  visible = computed(() => this.filter() === 'ALL' ? this.services() : this.services().filter((s) => s.category === this.filter()));

  constructor() {
    this.api.getServices().subscribe({
      next: (l) => { this.services.set(l); this.loading.set(false); },
      error: () => { this.error.set(true); this.loading.set(false); },
    });
  }
}
