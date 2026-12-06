import { Tweet } from "src/tweets/dto/tweet.entity"
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm"


@Entity()
export class HashTag {

    @PrimaryGeneratedColumn()
    id: number

    @Column({
        type: "text",
        nullable: false,
        unique: true
    })
    name: string


    @ManyToMany(() => Tweet, (tweet) => tweet.hashtags, {onDelete:"CASCADE"})
    tweet:Tweet[]
}