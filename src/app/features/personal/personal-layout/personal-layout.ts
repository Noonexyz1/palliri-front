import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Aside } from '../aside/aside';
import { TopBar } from '../top-bar/top-bar';

@Component({
  selector: 'app-personal-layout',
  imports: [Aside, RouterOutlet, TopBar],
  templateUrl: './personal-layout.html',
  styleUrl: './personal-layout.css',
})
export class PersonalLayout {
  // Puedes usar Signals (recomendado en Angular moderno) o booleanos normales
  isSidebarOpen = signal(false);

  mostrarMenuAside() {
    this.isSidebarOpen.update((open) => !open);
  }

  cerrarSidebarOpcion() {
    this.isSidebarOpen.set(false);
  }
}
