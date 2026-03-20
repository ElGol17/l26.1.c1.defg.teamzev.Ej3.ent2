export default class Cl_mPersona {
    _nombre;
    _edad;
    _sexo;
    constructor({ nombre, edad, sexo }) {
        this._nombre = nombre;
        this._edad = +edad;
        this._sexo = sexo;
    }
    get nombre() {
        return this._nombre;
    }
    get edad() {
        return this._edad;
    }
    get sexo() {
        return this._sexo;
    }
}
//# sourceMappingURL=Cl_mPersona.js.map