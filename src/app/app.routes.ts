import { Inicio } from './pages/inicio/inicio';
import { Impacto } from './pages/impacto/impacto';

// Rotas do app (elas são registradas no app.config.ts com provideRouter)
export const routes = [
  { path: '', component: Inicio },          // tela principal (lista)
  { path: 'impacto', component: Impacto },  // segunda tela
  { path: '**', redirectTo: '' },           // endereço que não existe volta pro início
];
