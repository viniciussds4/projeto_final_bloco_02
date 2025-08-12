import { IsBoolean, IsInt, IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: "tb_produto"})
export class Produto {
    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome_produto: string

    @IsNotEmpty()
    @IsBoolean()
    @Column()
    medicamento: boolean

    @IsNotEmpty()
    @IsInt()
    @Column({nullable: false})
    estoque: number

    @IsNotEmpty()
    @IsInt()
    @Column({nullable: false})
    venda: number
    
}