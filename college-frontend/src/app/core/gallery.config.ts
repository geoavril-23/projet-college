export interface GalleryItem {
  title: string;
  /** Chemin de la photo, ex. 'images/gallery/terrain-1.jpg'. Laisser vide = tuile « Photo à venir ». */
  src?: string;
}

/**
 * Galerie de la page d'accueil.
 * Pour afficher une vraie photo : la déposer dans public/images/gallery/
 * puis renseigner son chemin dans `src` ci-dessous.
 */
export const GALLERY: GalleryItem[] = [
  { title: 'Le terrain synthétique' },
  { title: 'Cérémonie d\'inauguration' },
  { title: 'Les élèves sur le terrain' },
  { title: 'Match inaugural' },
  { title: 'Le collège' },
  { title: 'Vie scolaire' },
];
