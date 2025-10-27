import { AfterViewInit, Component, OnInit, Signal, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactComponent, HeaderComponent, ErrorModalComponent, DeleteModal, InfoModal } from './shared';
import { CommonModule } from '@angular/common';
import { ModalService, RouteService } from './core';
import { Modal } from 'bootstrap';

/**
 * TODO(JOSE): Error cuando no tienes conexion o gestionar los 40 (Auteticacion fallido o token expirado) y 403 (Solo prohibidos) Gestionar como codigos de error mejor no ? Asi luego en la app se muestra bien
 * TODO(JOSE): Terminar course
 * TODO(JOSE): Terminar Student
 * TODO(JOSE): Gestionar cuando una peticion de 
 */
@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, HeaderComponent, ContactComponent, ErrorModalComponent, DeleteModal, InfoModal],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  currentRoute!: Signal<string>;


  constructor(private routeService: RouteService) {

  }


  ngOnInit(): void {
    this.currentRoute = this.routeService.currentRoute;
  }


  // Método auxiliar para determinar si mostrar header
  showHeaderAndContact(): boolean {
    const route = this.currentRoute();
    return !route.includes('/auth')
  }
}
