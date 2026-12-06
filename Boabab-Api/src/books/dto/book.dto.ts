import { IsDate, IsNumber, IsString } from "class-validator"



export class CreateBookDto {   
        @IsString()
        author:string
    
        @IsString()
        title:string
    
        @IsString()
        description: string
    
        @IsNumber()
        @IsDate()
        year: number
}