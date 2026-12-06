import { Module } from "@nestjs/common";
import { TypeORMError } from "typeorm";
import { HashTag } from "./HashTag.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Hash } from "crypto";
import { HashtagController } from "./Hashtag.Controller";
import { HashtagService } from "./HashTag.service";


@Module({
    imports: [TypeOrmModule.forFeature([HashTag])],    
    controllers: [HashtagController],
    providers: [HashtagService],
    exports:[HashtagService]
})
export class HashtagsModule {

}