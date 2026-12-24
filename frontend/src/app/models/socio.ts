export interface Socio {
    readonly id: string;
    nombre: string;
    telefono: string;
    correo: string;
    activo: boolean;
    tipoSocio: "general" | "estudiante";
}