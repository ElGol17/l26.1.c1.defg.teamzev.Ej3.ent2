import type { I_vGrupo } from "../interfaces/I_vGrupo.js";

export default class Cl_vGrupoBootstrap implements I_vGrupo {

    private lblPromedio: HTMLElement;
    private lblTotal: HTMLElement;
    private lblMayores: HTMLElement;
    private lblMenores: HTMLElement;
    private lblPorcentajeMayores: HTMLElement;
    private lblHembras: HTMLElement;
    private lblVarones: HTMLElement;
    private lblSexoMasComun: HTMLElement;
    private btNuevaPersona: HTMLButtonElement;
    private lista: HTMLElement;
    private listaVacia: HTMLElement;

    constructor() {
        this.lblPromedio = document.getElementById("body_lblPromedio") as HTMLElement;
        this.lblTotal = document.getElementById("body_lblTotal") as HTMLElement;
        this.lblMayores = document.getElementById("body_lblMayores") as HTMLElement;
        this.lblMenores = document.getElementById("body_lblMenores") as HTMLElement;
        this.lblPorcentajeMayores = document.getElementById("body_lblPorcentajeMayores") as HTMLElement;
        this.lblHembras = document.getElementById("body_lblHembras") as HTMLElement;
        this.lblVarones = document.getElementById("body_lblVarones") as HTMLElement;
        this.lblSexoMasComun = document.getElementById("body_lblSexoMasComun") as HTMLElement;
        this.btNuevaPersona = document.getElementById("body_btNuevaPersona") as HTMLButtonElement;
        this.lista = document.getElementById("body_lista") as HTMLElement;
        this.listaVacia = document.getElementById("body_listaVacia") as HTMLElement;
    }

    onNuevaPersona(callback: () => void): void {
        this.btNuevaPersona.onclick = callback;
    }

    // actualiza los resultados del reporte
    reportar(
        promedio: number,
        total: number,
        mayores: number,
        menores: number,
        porcentajeMayores: number,
        hembras: number,
        varones: number,
        sexoMasComun: string
    ): void {
        this.lblPromedio.innerHTML = promedio.toString();
        this.lblTotal.innerHTML = total.toString();
        this.lblMayores.innerHTML = mayores.toString();
        this.lblMenores.innerHTML = menores.toString();
        this.lblPorcentajeMayores.innerHTML = porcentajeMayores + "%";
        this.lblHembras.innerHTML = hembras.toString();
        this.lblVarones.innerHTML = varones.toString();
        this.lblSexoMasComun.innerHTML = sexoMasComun;
    }

    // agrega cada persona al cuadro de registro
    agregarRegistro(nombre: string, edad: number, sexo: string): void {
        if (this.listaVacia) {
            this.listaVacia.remove();
            this.listaVacia = null as any;
        }

        const sexoTexto = sexo === "H" ? "Hembra" : "Varón";

        this.lista.innerHTML += `
            <div class="card mb-2 shadow-sm border-0">
                <div class="card-body border-start border-4 border-primary">
                    <b>${nombre}</b><br>
                    Edad: ${edad}<br>
                    Sexo: ${sexoTexto}
                </div>
            </div>
        `;
    }

}