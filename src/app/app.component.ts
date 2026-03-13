import { Component } from '@angular/core';
import { CalculadoraComponent } from './template-calculadora/template-calculadora.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CalculadoraComponent],
  template: `<app-calculadora></app-calculadora>`
})
export class AppComponent {}
