import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mGrupo {

    private personas: Cl_mPersona[] = [];
    private contMayor: number = 0;
    private contMenor: number = 0;
    private contHembras: number = 0;
    private contVarones: number = 0;

    // agrega persona al grupo y actualiza contadores
    agregarPersona(p: Cl_mPersona): void {
        this.personas.push(p);

        // contar mayores y menores
        if (p.edad >= 18) this.contMayor++;
        else this.contMenor++;

        // contar sexo
        if (p.sexo === "H") this.contHembras++;
        else this.contVarones++;
    }

    // promedio de edades
    promedio(): number {
        if (this.personas.length === 0) return 0;

        const suma = this.personas.reduce(
            (acc, p) => acc + p.edad,
            0
        );

        return Math.round(suma / this.personas.length);
    }

    // total de personas
    totalPersonas(): number {
        return this.personas.length;
    }

    // mayores de edad
    mayoresEdad(): number {
        return this.contMayor;
    }

    // menores de edad
    menoresEdad(): number {
        return this.contMenor;
    }

    // porcentaje de mayores
    porcentajeMayores(): number {
        if (this.personas.length === 0) return 0;

        return Number(
            ((this.contMayor * 100) / this.personas.length).toFixed(2)
        );
    }

    // total hembras
    totalHembras(): number {
        return this.contHembras;
    }

    // total varones
    totalVarones(): number {
        return this.contVarones;
    }

    // comparativa de tipos
    sexoMasComun(): string {
        if (this.contHembras > this.contVarones) return "Hembras";
        if (this.contVarones > this.contHembras) return "Varones";
        return "Igual cantidad";
    }

}