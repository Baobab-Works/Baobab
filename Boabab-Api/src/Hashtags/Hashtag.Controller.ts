

import { Body, Controller, Delete, Param, ParseIntPipe, Post } from "@nestjs/common";
import { HashtagService } from "./HashTag.service";
import { CreateHashtagDto } from "./dto/Hashtag.dto";



@Controller('create-tags')
export class HashtagController {
    constructor(
        private readonly hashtagService:HashtagService
    ) {}

    @Post()
    public createHashtag (@Body() createHashtagDto:CreateHashtagDto) {
        return this.hashtagService.createHahTAg(createHashtagDto)
    }

    @Delete(':id')
    public deleteHashtag(@Param(':id', ParseIntPipe) id:number) {
        return this.hashtagService.DeleteHashTag(id)

    }

    
}