import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// componente principal, tem o cabecalho e o menu
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
