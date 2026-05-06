import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MatriculasService } from './matriculas.service';
import { Matricula } from './entities/matricula.entity';

@Controller('matriculas')
export class MatriculasController {
  constructor(private readonly matriculasService: MatriculasService) {}

  @Post()
  create(@Body() dados:{codigo_matricula:string;nome_completo:string;situacao:string;acompanhamento:string}) {
    return this.matriculasService.create(dados.codigo_matricula,dados.nome_completo,dados.situacao,dados.acompanhamento);
  }

  @Get()
  findAll() {
    return this.matriculasService.findAll();
  }

  @Get(':codigo_matricula')
  findOne(@Param('codigo_matricula') codigo_matricula:string) {
    return this.matriculasService.findOne(codigo_matricula);
  }

  @Patch(':codigo_matricula')
  update(@Param('codigo_matricula') codigo_matricula: string, @Body() dados:Partial<Matricula>) {
    return this.matriculasService.update(codigo_matricula, dados);
  }

  @Delete(':codigo_matricula')
  remove(@Param('codigo_matricula') codigo_matricula: string) {
    return this.matriculasService.remove(codigo_matricula);
  }
}
