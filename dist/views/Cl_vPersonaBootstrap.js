export default class Cl_vPersonaBootstrap {
    inNombre;
    inEdad;
    inSexo;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inNombre = document.getElementById("persona_inNombre");
        this.inEdad = document.getElementById("persona_inEdad");
        this.inSexo = document.getElementById("persona_inSexo");
        this.btCancelar = document.getElementById("persona_btCancelar");
        this.btAceptar = document.getElementById("persona_btAceptar");
        const elementoModal = document.getElementById("persona");
        this.modal = new bootstrap.Modal(elementoModal);
    }
    get nombre() {
        return this.inNombre.value;
    }
    get edad() {
        return +this.inEdad.value;
    }
    get sexo() {
        return this.inSexo.value;
    }
    // limpia y muestra el modal
    mostrar() {
        this.inNombre.value = "";
        this.inEdad.value = "";
        this.inSexo.value = "H";
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
}
//# sourceMappingURL=Cl_vPersonaBootstrap.js.map