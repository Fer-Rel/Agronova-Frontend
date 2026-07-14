import { Product, Producer } from '../types';
import { INITIAL_PRODUCTS, INITIAL_PRODUCERS } from '../mockData';

// Módulo de API del cliente AgroNova
export const clienteAPI = {
  // Productos
  async obtenerProductos(): Promise<Product[]> {
    // Simular retardo de API
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...INITIAL_PRODUCTS]);
      }, 300);
    });
  },

  async guardarProducto(producto: Product): Promise<Product> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(producto);
      }, 200);
    });
  },

  // Productores
  async obtenerProductores(): Promise<Producer[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...INITIAL_PRODUCERS]);
      }, 300);
    });
  },

  // Simulación de negociación
  async enviarOferta(productId: string, precioOfrecido: number, cantidad: number, mensaje: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          mensaje: `Oferta enviada con éxito para el producto ID ${productId}. Precio: S/. ${precioOfrecido} por unidad para ${cantidad} unidades.`,
        });
      }, 400);
    });
  }
};