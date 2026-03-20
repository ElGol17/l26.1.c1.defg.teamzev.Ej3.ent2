import Cl_mGrupo from "../models/Cl_mGrupo.js";
import Cl_cPersona from "./Cl_cPersona.js";
export default class Cl_cGrupo {
    mGrupo = new Cl_mGrupo();
    vGrupo;
    cPersona;
    constructor(vistaGrupo, controladorPersona) {
        this.vGrupo = vistaGrupo;
        this.cPersona = controladorPersona;
        // botón nueva persona
        this.vGrupo.onNuevaPersona(() => this.procesar1Persona());
    }
    // procesa cada persona que se agrega
    procesar1Persona() {
        this.cPersona.solicitarPersona((persona) => {
            if (persona !== null) {
                // guardar en el modelo
                this.mGrupo.agregarPersona(persona);
                // actualizar reporte
                this.vGrupo.reportar(this.mGrupo.promedio(), this.mGrupo.totalPersonas(), this.mGrupo.mayoresEdad(), this.mGrupo.menoresEdad(), this.mGrupo.porcentajeMayores(), this.mGrupo.totalHembras(), this.mGrupo.totalVarones(), this.mGrupo.sexoMasComun());
                // agregar al registro visual
                this.vGrupo.agregarRegistro(persona.nombre, persona.edad, persona.sexo);
            }
        });
    }
}
//# sourceMappingURL=Cl_cGrupo.js.map