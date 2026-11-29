import { Inicio } from './pages/inicio/inicio';
import { Impacto } from './pages/impacto/impacto';

// rotas do app
export const routes = [
  { path: '', component: Inicio },
  { path: 'impacto', component: Impacto },
  { path: '**', redirectTo: '' }, // se digitar um endereco que nao existe volta pro inicio
];
