import { Injectable } from '@nestjs/common';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';
import { Matricula } from './entities/matricula.entity';

@Injectable()
export class MatriculasService {
  private matricula:Matricula[]=[];
  create(codigo_matricula:string,nome_completo:string,situacao:string,acompanhamento:string) {
    const novaMatricula = new Matricula(situacao);
    novaMatricula.id=this.matricula.length+1;
    novaMatricula.codigo_matricula=codigo_matricula;
    novaMatricula.nome_completo=nome_completo;
    novaMatricula.acompanhamento=acompanhamento;
    this.matricula.push(novaMatricula);
    return novaMatricula
  }

  findAll() {
    return this.matricula;
  }

  findOne(id: number) {
    return `This action returns a #${id} matricula`;
  }

  update(id: number, dados:Partial<Matricula>) {
    const index = this.matricula.findIndex(matricula => matricula.id===id);
    if(index >=0){
      this.matricula[index]={...this.matricula[index],...dados};
      return `A Matricula #${id} Foi atualizada`;
    }
      return `A Matricula #${id} não foi atualizada`;
  }

  remove(id: number) {
    const index = this.matricula.findIndex(matricula => matricula.id===id);
    if(index >=0){
      this.matricula.splice(index,1);
      return `A matricula #${id} foi removida com sucesso `;
    }
    return `A matricula #${id} não foi encontrada`;
  }
}

