import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";
import { CreateBookDto } from "src/books/dto/book.dto";
import { CreateUserDto } from "src/DTO/create-user.dto";

export class CreateManyUsersDto{


    @ApiProperty({
        type: 'array',
        required: true,
        items: {
            type: 'User',
        },
    })
    @IsNotEmpty()
    @IsArray()
    @ValidateNested({each: true})
    @Type(()=> CreateUserDto)
    users: CreateUserDto[];


  
  @IsOptional()
  @ValidateNested()
  @Type(() => CreateBookDto)
  book?: CreateBookDto | null;

}

// validatrenested means for all validation in creteuserdto should also work for manyuserdto