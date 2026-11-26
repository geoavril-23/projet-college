import { Injectable, inject, signal } from '@angular/core';
import { ApiService } from './api.service';
import { SchoolInfo } from './models';

/** Coordonnées du collège, chargées une fois depuis /api/school-info. */
@Injectable({ providedIn: 'root' })
export class SiteInfoService {
  private api = inject(ApiService);

  info = signal<SchoolInfo>({
    name: "Collège Protestant d'Agbalépédogan",
    slogan: 'Apprendre, grandir et jouer ensemble',
    description:
      "Le Collège Protestant d'Agbalépédogan est un établissement d'enseignement fondé sur des valeurs chrétiennes. Il accompagne chaque élève avec exigence et bienveillance pour l'aider à réussir ses études et à devenir un citoyen responsable.",
    address: '',
    email: '',
    phone: '',
    openingHours: '',
  });

  constructor() {
    this.api.getSchoolInfo().subscribe({
      next: (i) => this.info.set(i),
      error: () => { /* on garde les valeurs par défaut */ },
    });
  }
}
