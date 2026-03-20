import type { I_vGrupo } from "../interfaces/I_vGrupo.js";
export default class Cl_vGrupoBootstrap implements I_vGrupo {
    private lblPromedio;
    private lblTotal;
    private lblMayores;
    private lblMenores;
    private lblPorcentajeMayores;
    private lblHembras;
    private lblVarones;
    private lblSexoMasComun;
    private btNuevaPersona;
    private lista;
    private listaVacia;
    constructor();
    onNuevaPersona(callback: () => void): void;
    reportar(promedio: number, total: number, mayores: number, menores: number, porcentajeMayores: number, hembras: number, varones: number, sexoMasComun: string): void;
    agregarRegistro(nombre: string, edad: number, sexo: string): void;
}
//# sourceMappingURL=Cl_vGrupoBootstrap.d.ts.map