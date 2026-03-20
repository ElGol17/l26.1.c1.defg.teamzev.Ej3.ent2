import type { I_vPersona } from "../interfaces/I_vPersona.js";
export default class Cl_vPersonaBootstrap implements I_vPersona {
    private inNombre;
    private inEdad;
    private inSexo;
    private btCancelar;
    private btAceptar;
    private modal;
    constructor();
    get nombre(): string;
    get edad(): number;
    get sexo(): string;
    mostrar(): void;
    ocultar(): void;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}
//# sourceMappingURL=Cl_vPersonaBootstrap.d.ts.map