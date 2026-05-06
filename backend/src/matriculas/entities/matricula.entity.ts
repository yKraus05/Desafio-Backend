export class Matricula {
    id:number;
    codigo_matricula:string;
    nome_completo:string;
    situacao:string;
    acompanhamento :string;
    constructor(situacao?:string){
        if(situacao ==='Evadido Desistente'){
            this.situacao = situacao;
        }else{
            this.situacao = 'Cursando';
        }
    }
}
