import Cl_mGrupo from "../models/Cl_mGrupo.js";
import type { I_vGrupo } from "../interfaces/I_vGrupo.js";
import Cl_cPersona from "./Cl_cPersona.js";

export default class Cl_cGrupo {

    private mGrupo: Cl_mGrupo = new Cl_mGrupo();
    private vGrupo: I_vGrupo;
    private cPersona: Cl_cPersona;

    constructor(vistaGrupo: I_vGrupo, controladorPersona: Cl_cPersona) {

        this.vGrupo = vistaGrupo;
        this.cPersona = controladorPersona;

        // botón nueva persona
        this.vGrupo.onNuevaPersona(
            () => this.procesar1Persona()
        );
    }

    // procesa cada persona que se agrega
    private procesar1Persona(): void {

        this.cPersona.solicitarPersona((persona) => {

            if (persona !== null) {

                // guardar en el modelo
                this.mGrupo.agregarPersona(persona);

                // actualizar reporte
                this.vGrupo.reportar(
                    this.mGrupo.promedio(),
                    this.mGrupo.totalPersonas(),
                    this.mGrupo.mayoresEdad(),
                    this.mGrupo.menoresEdad(),
                    this.mGrupo.porcentajeMayores(),
                    this.mGrupo.totalHembras(),
                    this.mGrupo.totalVarones(),
                    this.mGrupo.sexoMasComun()
                );

                // agregar al registro visual
                this.vGrupo.agregarRegistro(
                    persona.nombre,
                    persona.edad,
                    persona.sexo
                );
            }

        });

    }

}