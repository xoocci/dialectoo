import { Item } from "./items"

export interface EmpleadoArticulo {
    id?: number,
    fecha_asignacion?: string,
    asignado_por?: string,
    articulo?: Item
}