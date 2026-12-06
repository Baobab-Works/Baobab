import { IsNumber, IsString } from "class-validator";
import { User } from "src/users/user.entity";
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";




@Entity()
export class Book {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("varchar", { nullable: true })
    @IsString()
    author:string

    @Column("varchar", { nullable: true })
    @IsString()
    title:string

    @Column("varchar", { nullable: true })
    @IsString()
    description: string

    @Column({nullable: true})
    @IsNumber()
    year: number


    @Column({ nullable: true })
    @OneToOne(() => User, (user) => user.book)
    @IsNumber()
    userId: number;

    
}