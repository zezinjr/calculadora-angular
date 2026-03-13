import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-calculadora.component.html',
  styleUrls: ['./template-calculadora.component.scss']
})
export class CalculadoraComponent {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: number | null = null;
  mensagem: string = '';
  historico: string[] = [];

  nomeCalculadora: string = 'Calculadora Angular';
  versao: string = '1.0';
  autor: string = 'Seu Nome';

  private validarNumeros(): boolean {
    if (this.numero1 == null && this.numero2 == null) {
      this.mensagem = 'Por favor, digite os dois números!';
      return false;
    }
    if (this.numero1 == null) {
      this.mensagem = 'Por favor, digite o número 1!';
      return false;
    }
    if (this.numero2 == null) {
      this.mensagem = 'Por favor, digite o número 2!';
      return false;
    }
    this.mensagem = '';
    return true;
  }

  somar() {
    if (!this.validarNumeros()) return;
    this.resultado = this.numero1! + this.numero2!;
    this.adicionarHistorico(`${this.numero1} + ${this.numero2} = ${this.resultado}`);
  }

  subtrair() {
    if (!this.validarNumeros()) return;
    this.resultado = this.numero1! - this.numero2!;
    this.adicionarHistorico(`${this.numero1} - ${this.numero2} = ${this.resultado}`);
  }

  multiplicar() {
    if (!this.validarNumeros()) return;
    this.resultado = this.numero1! * this.numero2!;
    this.adicionarHistorico(`${this.numero1} * ${this.numero2} = ${this.resultado}`);
  }

  dividir() {
    if (!this.validarNumeros()) return;
    if (this.numero2 === 0) {
      this.mensagem = 'Divisão por zero não é permitida!';
      return;
    }
    this.resultado = this.numero1! / this.numero2!;
    this.adicionarHistorico(`${this.numero1} / ${this.numero2} = ${this.resultado}`);
  }

  limpar() {
    this.numero1 = null;
    this.numero2 = null;
    this.resultado = null;
    this.mensagem = '';
  }

  adicionarHistorico(operacao: string) {
    this.historico.unshift(operacao);
    if (this.historico.length > 10) {
      this.historico.pop();
    }
  }
}
