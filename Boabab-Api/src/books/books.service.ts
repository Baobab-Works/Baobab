import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Book } from "./entity/book.entity";
import { Repository } from "typeorm";



@Injectable()
export class BookService{

   constructor(
      @InjectRepository(Book)
      private bookRepository: Repository<Book>
   ) {}

   getAllBooks () { 
      return this.bookRepository.find({
         relations: ['user']
      });

   }




}