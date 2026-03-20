import { IsNotEmpty } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Transform, TransformFnParams } from "class-transformer";
import { Postagem } from "../../postagem/entities/postagem.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity({name: "tb_temas"})  // CREATE TABLE tb_temas
export class Tema {

    @PrimaryGeneratedColumn()  // PRIMARY KEY AUTO INCREMENT
    @ApiProperty()
    id: number;

    @Transform(({value}: TransformFnParams) => value?.trim()) // remover espaços em branco do Inicio/fim
    @IsNotEmpty() // força digitação
    @Column({length: 255, nullable: false}) // VARCHAR(255) NOT NULL
    @ApiProperty()
    descricao: string;

    // Relacionamento: Um Tema pode ter Várias Postagens (One To Many)
    @ApiProperty()
    @OneToMany(() => Postagem, (postagem) => postagem.tema)
    postagem: Postagem[]; // É um Array [] pois são várias postagens para um único tema

}