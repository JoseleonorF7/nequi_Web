import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  mostrarOpciones = false;
  numeroTelefono: string = '';

  toggleOpciones() {
    this.mostrarOpciones = !this.mostrarOpciones;
  }
formatearNumero() {
  console.log("Entrada cruda:", this.numeroTelefono);

  // Quitar todo lo que no sea dígito
  let valor = this.numeroTelefono.replace(/\D/g, ''); 
  console.log("Solo dígitos:", valor);

  // Limitar a 10 dígitos
  if (valor.length > 10) {
    valor = valor.substring(0, 10); 
    console.log("Cortado a 10 dígitos:", valor);
  }

  // Aplicar formato
  if (valor.length > 6) {
    this.numeroTelefono = valor.replace(/(\d{3})(\d{3})(\d{0,4})/, "$1 $2 $3");
    console.log("Formato 3-3-4 aplicado:", this.numeroTelefono);
  } else if (valor.length > 3) {
    this.numeroTelefono = valor.replace(/(\d{3})(\d{0,3})/, "$1 $2");
    console.log("Formato 3-3 aplicado:", this.numeroTelefono);
  } else {
    this.numeroTelefono = valor;
    console.log("Menos de 3 dígitos:", this.numeroTelefono);
  }
}

}
