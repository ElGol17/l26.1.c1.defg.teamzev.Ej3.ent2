import type { I_vPersona } from "../interfaces/I_vPersona.js";
declare var bootstrap: any;

export default class Cl_vPersonaBootstrap implements I_vPersona {

    private inNombre: HTMLInputElement;
    private inEdad: HTMLInputElement;
    private inSexo: HTMLSelectElement;
    private btCancelar: HTMLButtonElement;
    private btAceptar: HTMLButtonElement;
    private modal: any;

    constructor() {
        this.inNombre = document.getElementById("persona_inNombre") as HTMLInputElement;
        this.inEdad = document.getElementById("persona_inEdad") as HTMLInputElement;
        this.inSexo = document.getElementById("persona_inSexo") as HTMLSelectElement;
        this.btCancelar = document.getElementById("persona_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("persona_btAceptar") as HTMLButtonElement;

        const elementoModal = document.getElementById("persona");
        this.modal = new bootstrap.Modal(elementoModal);
    }

    get nombre(): string {
        return this.inNombre.value;
    }

    get edad(): number {
        return +this.inEdad.value;
    }

    get sexo(): string {
        return this.inSexo.value;
    }

    // limpia y muestra el modal
    mostrar(): void {
        this.inNombre.value = "";
        this.inEdad.value = "";
        this.inSexo.value = "H";
        this.modal.show();
    }

    ocultar(): void {
        this.modal.hide();
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }

}