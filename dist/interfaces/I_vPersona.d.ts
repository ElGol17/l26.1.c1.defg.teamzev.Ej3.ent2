export interface I_vPersona {
    get nombre(): string;
    get edad(): number;
    get sexo(): string;
    mostrar(): void;
    ocultar(): void;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}
//# sourceMappingURL=I_vPersona.d.ts.map