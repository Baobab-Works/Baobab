import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { BookService } from "./books.service";



@Controller('books')
export class BookController {
    constructor (private readonly bookService:BookService) {}


    @Get('all-books')
    getAll () {
        return this.bookService.getAllBooks()

    }
}

