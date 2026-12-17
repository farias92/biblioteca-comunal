export interface Prestamo {
    readonly id: number;
    idLibro: number;
    idSocio: number;
    fechaPrestamo: string;
    fechaDevolucion?: string;
    estado: "activo" | "devuelto";
}