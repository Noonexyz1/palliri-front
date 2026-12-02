import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopBar } from '../top-bar/top-bar';
import { Aside } from '../aside/aside';

@Component({
  selector: 'app-academica-layout',
  imports: [RouterOutlet, TopBar, Aside],
  templateUrl: './academica-layout.html',
  styleUrl: './academica-layout.css',
})
export class AcademicaLayout {
  // Puedes usar Signals (recomendado en Angular moderno) o booleanos normales
  isSidebarOpen = signal(false);

  mostrarMenuAside() {
    this.isSidebarOpen.update((open) => !open);
  }

  cerrarSidebarOpcion() {
    this.isSidebarOpen.set(false);
  }
}
