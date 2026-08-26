export type CategoriaProducto = 'amigurumi' | 'cartera' | 'bolso' | 'accesorio' | 'prenda'

export interface Producto {
  id: string
  nombre: string
  categoria: CategoriaProducto
  descripcion: string | null
  precio: number
  stock: number
  destacado: boolean
  creado_en: string
  imagen_url: string | null
}

export interface Servicio {
  id: CategoriaProducto
  nombre: string
  descripcion: string
  emoji: string
}

export interface Testimonio {
  id: string
  nombre: string
  comentario: string
  producto: string
}

export interface MensajeFormulario {
  nombre: string
  correo: string
  telefono: string
  mensaje: string
}
