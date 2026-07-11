import { Routes } from '@angular/router';

import { InicioComponent }
  from './pages/inicio/inicio.component';

import { HabitacionesComponent }
  from './pages/habitaciones/habitaciones.component';

import { FormularioHabitacionComponent }
  from './pages/formulario-habitacion/formulario-habitacion.component';

import { ReservasComponent }
  from './pages/reservas/reservas.component';

import { FormularioReservaComponent }
  from './pages/formulario-reserva/formulario-reserva.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    component: InicioComponent
  },
  {
    path: 'habitaciones',
    component: HabitacionesComponent
  },
  {
    path: 'habitaciones/nueva',
    component: FormularioHabitacionComponent
  },
  {
    path: 'habitaciones/editar/:id',
    component: FormularioHabitacionComponent
  },
  {
    path: 'reservas',
    component: ReservasComponent
  },
  {
    path: 'reservas/nueva',
    component: FormularioReservaComponent
  },
  {
    path: '**',
    redirectTo: 'inicio'
  }
];