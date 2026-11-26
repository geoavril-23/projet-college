import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { SiteInfoService } from '../../core/site-info.service';

type Field = 'nom' | 'prenom' | 'email' | 'objet';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <header class="page-hero">
      <div class="container">
        <span class="eyebrow"><i class="bi bi-envelope-fill"></i> Contact</span>
        <h1>Écrivez-nous</h1>
        <p>Une question, une demande d'information ? Envoyez-nous un message.</p>
      </div>
    </header>

    <section class="section-pad bg-white">
      <div class="container">
        <div class="row g-5">
          <div class="col-lg-5 contact-card">
            <h4 class="font-display fw-bold mb-4">Nos coordonnées</h4>
            @if (site.info().address) {
              <div class="contact-info-item">
                <span class="ic"><i class="bi bi-geo-alt-fill"></i></span>
                <div><strong>Adresse</strong><div class="text-muted small">{{ site.info().address }}</div></div>
              </div>
            }
            @if (site.info().email) {
              <div class="contact-info-item">
                <span class="ic"><i class="bi bi-envelope-fill"></i></span>
                <div><strong>Email</strong><div class="text-muted small">{{ site.info().email }}</div></div>
              </div>
            }
            @if (site.info().phone) {
              <div class="contact-info-item">
                <span class="ic"><i class="bi bi-telephone-fill"></i></span>
                <div><strong>Téléphone</strong><div class="text-muted small">{{ site.info().phone }}</div></div>
              </div>
            }
            @if (site.info().openingHours) {
              <div class="contact-info-item">
                <span class="ic"><i class="bi bi-clock-fill"></i></span>
                <div><strong>Horaires</strong><div class="text-muted small">{{ site.info().openingHours }}</div></div>
              </div>
            }
            @if (mapUrl(); as url) {
              <a class="btn-hw-outline mt-2" [href]="url" target="_blank" rel="noopener"><i class="bi bi-pin-map-fill"></i> Voir sur la carte</a>
            }
          </div>

          <div class="col-lg-7">
            <div class="contact-card">
              <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="form-label small fw-semibold" for="nom">Nom</label>
                    <input id="nom" type="text" class="form-control form-control-hw" [class.is-invalid]="invalid('nom')" formControlName="nom" autocomplete="family-name">
                    <div class="invalid-feedback">Le nom est obligatoire.</div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label small fw-semibold" for="prenom">Prénom</label>
                    <input id="prenom" type="text" class="form-control form-control-hw" [class.is-invalid]="invalid('prenom')" formControlName="prenom" autocomplete="given-name">
                    <div class="invalid-feedback">Le prénom est obligatoire.</div>
                  </div>
                  <div class="col-12">
                    <label class="form-label small fw-semibold" for="email">Email</label>
                    <input id="email" type="email" class="form-control form-control-hw" [class.is-invalid]="invalid('email')" formControlName="email" autocomplete="email" placeholder="exemple@email.com">
                    <div class="invalid-feedback">Veuillez saisir un email valide.</div>
                  </div>
                  <div class="col-12">
                    <label class="form-label small fw-semibold" for="objet">Objet de votre contact</label>
                    <textarea id="objet" rows="5" class="form-control form-control-hw" [class.is-invalid]="invalid('objet')" formControlName="objet" placeholder="Expliquez-nous l'objet de votre demande"></textarea>
                    <div class="invalid-feedback">L'objet doit contenir au moins 5 caractères.</div>
                  </div>
                  <div class="col-12">
                    <button type="submit" class="btn-hw-primary w-100 justify-content-center" [disabled]="sending()">
                      {{ sending() ? 'Envoi en cours…' : 'Envoyer le message' }} <i class="bi bi-send"></i>
                    </button>
                  </div>
                  <div class="col-12" role="status" aria-live="polite">
                    @if (success()) { <div class="alert alert-success mb-0"><i class="bi bi-check-circle-fill me-2"></i>{{ success() }}</div> }
                    @if (failure()) { <div class="alert alert-danger mb-0"><i class="bi bi-exclamation-triangle-fill me-2"></i>{{ failure() }}</div> }
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  site = inject(SiteInfoService);

  sending = signal(false);
  success = signal('');
  failure = signal('');

  mapUrl = computed(() => {
    const a = this.site.info().address;
    return a ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a) : '';
  });

  form = this.fb.nonNullable.group({
    nom: ['', [Validators.required, Validators.maxLength(100)]],
    prenom: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    objet: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(1000)]],
  });

  invalid(name: Field) {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  submit() {
    this.success.set('');
    this.failure.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    this.api.sendContact(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.success.set(res.info);
        this.form.reset();
        this.sending.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.failure.set(
          err.status === 0
            ? 'Le serveur est injoignable. Veuillez réessayer plus tard.'
            : err.status === 400
              ? 'Certains champs sont invalides. Vérifiez le formulaire.'
              : 'Une erreur est survenue. Veuillez réessayer.'
        );
        this.sending.set(false);
      },
    });
  }
}
