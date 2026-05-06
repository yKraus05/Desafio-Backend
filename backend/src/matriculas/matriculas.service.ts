import { Injectable } from '@nestjs/common';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';
import { Matricula } from './entities/matricula.entity';

@Injectable()
export class MatriculasService {
  private matricula:Matricula[]=[];
  create(codigo_matricula:string,nome_completo:string,situacao:string,acompanhamento:string) {
    const novaMatricula = new Matricula();
    novaMatricula.id=this.matricula.length+1;
    novaMatricula.codigo_matricula=codigo_matricula;
    novaMatricula.nome_completo=nome_completo;
    novaMatricula.situacao=situacao;
    novaMatricula.acompanhamento=acompanhamento;
    this.matricula.push(novaMatricula);
    return novaMatricula
  }

  findAll() {
    return `This action returns all matriculas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} matricula`;
  }

  update(id: number, updateMatriculaDto: UpdateMatriculaDto) {
    return `This action updates a #${id} matricula`;
  }

  remove(id: number) {
    return `This action removes a #${id} matricula`;
  }
}
