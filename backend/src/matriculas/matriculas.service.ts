import { Injectable } from '@nestjs/common';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';
import { Matricula } from './entities/matricula.entity';

@Injectable()
export class MatriculasService {
  private matricula:Matricula[]=[];
  create(codigo_matricula:string,nome_completo:string,situacao:string,acompanhamento:string) {
    const novaMatricula = new Matricula(situacao);
    novaMatricula.codigo_matricula=codigo_matricula;
    novaMatricula.nome_completo=nome_completo;
    novaMatricula.acompanhamento=acompanhamento;
    this.matricula.push(novaMatricula);
    return novaMatricula
  }

  findAll() {
    return this.matricula;
  }

  findOne(codigo_matricula:string) {
    return this.matricula.find(matricula=> matricula.codigo_matricula === codigo_matricula)
  }

  update(codigo_matricula:string, dados:Partial<Matricula>) {
    const index = this.matricula.findIndex(matricula => matricula.codigo_matricula===codigo_matricula);
    if(index >=0){
      this.matricula[index]={...this.matricula[index],...dados};
      return `A Matricula #${codigo_matricula} Foi atualizada`;
    }
      return `A Matricula #${codigo_matricula} não foi atualizada`;
  }

  remove(codigo_matricula:string) {
    const index = this.matricula.findIndex(matricula => matricula.codigo_matricula===codigo_matricula);
    if(index >=0){
      this.matricula.splice(index,1);
      return `A matricula #${codigo_matricula} foi removida com sucesso `;
    }
    return `A matricula #${codigo_matricula} não foi encontrada`;
  }
}

