export interface Socio {
    readonly id: number;
    nombre: string;
    telefono: string;
    correo: string;
    activo: boolean;
    tipoSocio: "general" | "estudiante";
}