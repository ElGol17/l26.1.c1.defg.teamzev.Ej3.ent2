import Cl_mPersona from "../models/Cl_mPersona.js";
export default class Cl_cPersona {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        // botones del modal
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    // pide una persona desde la vista
    solicitarPersona(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mPersona({
            nombre: this.vista.nombre,
            edad: this.vista.edad,
            sexo: this.vista.sexo
        }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cPersona.js.map