export default class Cl_vGrupoBootstrap {
    lblPromedio;
    lblTotal;
    lblMayores;
    lblMenores;
    lblPorcentajeMayores;
    lblHembras;
    lblVarones;
    lblSexoMasComun;
    btNuevaPersona;
    lista;
    listaVacia;
    constructor() {
        this.lblPromedio = document.getElementById("body_lblPromedio");
        this.lblTotal = document.getElementById("body_lblTotal");
        this.lblMayores = document.getElementById("body_lblMayores");
        this.lblMenores = document.getElementById("body_lblMenores");
        this.lblPorcentajeMayores = document.getElementById("body_lblPorcentajeMayores");
        this.lblHembras = document.getElementById("body_lblHembras");
        this.lblVarones = document.getElementById("body_lblVarones");
        this.lblSexoMasComun = document.getElementById("body_lblSexoMasComun");
        this.btNuevaPersona = document.getElementById("body_btNuevaPersona");
        this.lista = document.getElementById("body_lista");
        this.listaVacia = document.getElementById("body_listaVacia");
    }
    onNuevaPersona(callback) {
        this.btNuevaPersona.onclick = callback;
    }
    // actualiza los resultados del reporte
    reportar(promedio, total, mayores, menores, porcentajeMayores, hembras, varones, sexoMasComun) {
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
    agregarRegistro(nombre, edad, sexo) {
        if (this.listaVacia) {
            this.listaVacia.remove();
            this.listaVacia = null;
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
//# sourceMappingURL=Cl_vGrupoBootstrap.js.map