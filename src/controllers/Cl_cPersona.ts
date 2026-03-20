import Cl_mPersona from "../models/Cl_mPersona.js";
import type { I_vPersona } from "../interfaces/I_vPersona.js";

export default class Cl_cPersona {

    private vista: I_vPersona;
    private callback!: (persona: Cl_mPersona | null) => void;

    constructor(vista: I_vPersona) {
        this.vista = vista;

        // botones del modal
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }

    // pide una persona desde la vista
    solicitarPersona(callback: (persona: Cl_mPersona | null) => void): void {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btCancelarOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }

    private btAceptarOnClick(): void {
        this.callback(
            new Cl_mPersona({
                nombre: this.vista.nombre,
                edad: this.vista.edad,
                sexo: this.vista.sexo
            })
        );

        this.vista.ocultar();
    }

}