import Cl_mPersona from "../models/Cl_mPersona.js";
import type { I_vPersona } from "../interfaces/I_vPersona.js";
export default class Cl_cPersona {
    private vista;
    private callback;
    constructor(vista: I_vPersona);
    solicitarPersona(callback: (persona: Cl_mPersona | null) => void): void;
    private btCancelarOnClick;
    private btAceptarOnClick;
}
//# sourceMappingURL=Cl_cPersona.d.ts.map