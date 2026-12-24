export interface Prestamo {
    readonly id: string;
    idLibro: string;
    idSocio: string;
    fechaPrestamo: string;
    fechaDevolucion?: string;
    estado: "activo" | "devuelto";
}