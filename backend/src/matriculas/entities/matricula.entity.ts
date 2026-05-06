export class Matricula {
    id:number;
    codigo_matricula:string;
    nome_completo:string;
    situacao :string;
    acompanhamento :string;
    cursando:boolean;
    constructor(){
        this.cursando=true;
    }
}
