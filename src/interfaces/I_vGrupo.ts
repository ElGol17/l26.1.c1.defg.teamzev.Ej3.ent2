export interface I_vGrupo {

    onNuevaPersona(callback: () => void): void;

    reportar(
        promedio: number,
        total: number,
        mayores: number,
        menores: number,
        porcentajeMayores: number,
        hembras: number,
        varones: number,
        sexoMasComun: string
    ): void;

    agregarRegistro(nombre: string, edad: number, sexo: string): void;

}