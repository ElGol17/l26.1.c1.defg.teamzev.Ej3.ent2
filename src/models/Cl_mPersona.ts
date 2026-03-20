export default class Cl_mPersona {

    private _nombre: string;
    private _edad: number;
    private _sexo: string;

    constructor({ nombre, edad, sexo }: { nombre: string; edad: number; sexo: string }) {
        this._nombre = nombre;
        this._edad = +edad;
        this._sexo = sexo;
    }

    get nombre(): string {
        return this._nombre;
    }

    get edad(): number {
        return this._edad;
    }

    get sexo(): string {
        return this._sexo;
    }

}