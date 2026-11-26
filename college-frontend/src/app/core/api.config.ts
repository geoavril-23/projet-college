import { environment } from '../../environments/environment';

// Adresse du backend Spring Boot :
// - En développement : '/api' (proxifié vers http://localhost:8080 via proxy.conf.json)
// - En production : défini dans src/environments/environment.prod.ts
export const API_URL = environment.apiUrl;
