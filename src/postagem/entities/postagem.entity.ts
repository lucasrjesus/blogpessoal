import { IsNotEmpty, Length } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Transform, TransformFnParams } from "class-transformer";
import { Tema } from "../../tema/entities/tema.entity";
import { Usuario } from "../../usuario/entities/usuario.entity";

@Entity({name: "tb_postagens"})  // CREATE TABLE tb_postagens
export class Postagem{

    @PrimaryGeneratedColumn()  // PRIMARY KEY AUTO INCREMENT
    id: number;

    @Transform(({value}: TransformFnParams) => value?.trim()) //remover espaços em branco do Inicio/fim
    @IsNotEmpty() //força digitação
    @Column({length: 100, nullable: false}) //VARCHAR(100) NOT NULL
    titulo: string;

    @Transform(({value}: TransformFnParams) => value?.trim()) //remover espaços em branco do Inicio/fim
    @IsNotEmpty() //força digitação
    @Length(10, 1000, {message: "O Texto deve ter entre 10 e 1000 caracteres"})
    @Column({length: 1000, nullable: false}) //VARCHAR(100) NOT NULL
    texto: string;

    @UpdateDateColumn() // Atualiza a data na cração e na atualização
    data: Date;

    @ManyToOne( () => Tema, (tema) => tema.postagem, {
        onDelete: "CASCADE"
    })
    tema: Tema;

      @ManyToOne( () => Usuario, (usuario) => usuario.postagem, {
        onDelete: "CASCADE"
    })
    usuario: Usuario;

}