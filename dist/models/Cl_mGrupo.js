import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mGrupo {
    personas = [];
    contMayor = 0;
    contMenor = 0;
    contHembras = 0;
    contVarones = 0;
    // agrega persona al grupo y actualiza contadores
    agregarPersona(p) {
        this.personas.push(p);
        // contar mayores y menores
        if (p.edad >= 18)
            this.contMayor++;
        else
            this.contMenor++;
        // contar sexo
        if (p.sexo === "H")
            this.contHembras++;
        else
            this.contVarones++;
    }
    // promedio de edades
    promedio() {
        if (this.personas.length === 0)
            return 0;
        const suma = this.personas.reduce((acc, p) => acc + p.edad, 0);
        return Math.round(suma / this.personas.length);
    }
    // total de personas
    totalPersonas() {
        return this.personas.length;
    }
    // mayores de edad
    mayoresEdad() {
        return this.contMayor;
    }
    // menores de edad
    menoresEdad() {
        return this.contMenor;
    }
    // porcentaje de mayores
    porcentajeMayores() {
        if (this.personas.length === 0)
            return 0;
        return Number(((this.contMayor * 100) / this.personas.length).toFixed(2));
    }
    // total hembras
    totalHembras() {
        return this.contHembras;
    }
    // total varones
    totalVarones() {
        return this.contVarones;
    }
    // comparativa de tipos
    sexoMasComun() {
        if (this.contHembras > this.contVarones)
            return "Hembras";
        if (this.contVarones > this.contHembras)
            return "Varones";
        return "Igual cantidad";
    }
}
//# sourceMappingURL=Cl_mGrupo.js.map