import { Component } from '@angular/core';

interface Producto {
  nombre: string;
  cantidad: number;
  precio: number;
  subtotal: number;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  nombreInput: string = '';
  cantidadInput: number | null = null;
  precioInput: number | null = null;

  listaProductos: Producto[] = [];

  constructor() {}

  agregarProducto() {
    if (this.nombreInput && this.cantidadInput! > 0 && this.precioInput! > 0) {
      
      const nuevoProducto: Producto = {
        nombre: this.nombreInput,
        cantidad: this.cantidadInput!,
        precio: this.precioInput!,
        subtotal: this.cantidadInput! * this.precioInput!
      };

      this.listaProductos.push(nuevoProducto);

      this.limpiarInputs();
    } else {
      alert('Por favor, llena todos los campos con valores válidos.');
    }
  }
  get totalFactura() {
    return this.listaProductos.reduce((acc, prod) => acc + prod.subtotal, 0);
  }

  limpiarInputs() {
    this.nombreInput = '';
    this.cantidadInput = null;
    this.precioInput = null;
  }

  borrarProducto(index: number) {
    this.listaProductos.splice(index, 1);
  }
  generarFactura() {
    if (this.listaProductos.length === 0) {
      alert('No hay productos en la factura para mostrar.');
      return;
    }

    console.log("--- FACTURA GENERADA ---");
    console.log("Fecha:", new Date().toLocaleString());
    
    console.table(this.listaProductos);
    
    console.log(`TOTAL FINAL: $${this.totalFactura.toFixed(2)}`);
    console.log("-------------------------");
    
    alert('Factura enviada a la consola del navegador (F12)');
  }
}
