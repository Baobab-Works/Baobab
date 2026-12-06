import { Module } from "@nestjs/common";
import { TweetController } from "../tweet.controller";
import { TweetService } from "../tweet.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Tweet } from "./tweet.entity";
import { UsersModule } from "src/users/users.module";
import { HashtagsModule } from "src/Hashtags/Hashtags.module";


  @Module({
        imports: [TypeOrmModule.forFeature([Tweet]),UsersModule,HashtagsModule],
        controllers: [TweetController],
        providers: [TweetService,],

    })
export class TweetModule {}