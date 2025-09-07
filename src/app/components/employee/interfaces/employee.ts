import { EmpleadoArticulo } from "../../items/interfaces/empleado_articulo";
import { Item } from "../../items/interfaces/items";

export interface Employee {
    id?: number;
    nombre?: string,
    primer_apellido?: string;
    segundo_apellido?: string;
    rfc?: string;
    email?: string;
    telefono?: string;
    direccion?: string;
    estado?: boolean;
    articulos?: Array<EmpleadoArticulo>;
}