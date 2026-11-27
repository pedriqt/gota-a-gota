import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// Componente principal: tem o cabeçalho, o menu e o lugar onde as telas aparecem
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
