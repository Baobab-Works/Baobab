
import { Exclude } from 'class-transformer';
import { Book } from 'src/books/entity/book.entity';
import { Post } from 'src/post/post.entity';
import { Tweet } from 'src/tweets/dto/tweet.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, OneToOne, JoinColumn } from 'typeorm';
// import { Photo } from '../photos/photo.entity';


// in the entity we will ensure our fields are the same with our userDto
// we have id so we can use it in our table and it is created automatically by the database(pg)
// in our database it convert our entity in to a table

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar" ,{length:100, nullable:false})
  firstName: string;

  @Column("varchar" ,{length:100})
  lastName: string;

  @Column("varchar" ,{unique:true, nullable:false})
  email: string;

  @Exclude()
  @Column("varchar" ,{nullable:false})
  password: string;

  // doing a one to many releatinship btw users entity and post entity
  @OneToMany(() => Post, (posts) => posts.author)
  posts: Post[];

  @OneToOne(() => Book, {cascade:['insert']})
  @JoinColumn()
  book?: Book;

  @OneToMany(() => Tweet, (tweet) => tweet.user)
  tweet:Tweet[]


  // @Column({ default: true })
  // isActive: boolean; 

//   @OneToMany(type => Photo, photo => photo.user)
//   photos: Photo[];
}
