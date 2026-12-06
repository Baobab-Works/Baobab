import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { Tweet } from "./dto/tweet.entity";
import { Repository } from "typeorm";
import { UserService } from "src/users/providers/user.services";
import { CreateTweetDto } from "./dto/create-tweet.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { HashtagService } from "src/Hashtags/HashTag.service";
import { UpdateTweetDto } from "./dto/update-tweet.dto";
import { ExceptionsHandler } from "@nestjs/core/exceptions/exceptions-handler";


@Injectable()
export class TweetService {
    constructor(
        @InjectRepository(Tweet)
        private tweetRepository: Repository<Tweet>,

        private readonly userService:UserService,

        private readonly hashtagService: HashtagService
    ) {}


    async getAllTweet (userId:number) {

        let user = await this.userService.findOneById(userId)

        if (!user) {
            throw new NotFoundException(`User with ${userId} not found`)
           
        }

         console.log(user)

        return await this.tweetRepository.find({
            where: {user:{id:userId}},
            relations: {user: true, hashtags:true}
        })

    }


    public async createTweet(createTweetDto:CreateTweetDto) {

        let User = await this.userService.findOneById(createTweetDto.userId)

        let Hashtags = []

        if(createTweetDto.Hashtags) {
            Hashtags = await this.hashtagService.findAllHashtags(createTweetDto.Hashtags)
        }

        let tweet = await this.tweetRepository.create({
            ...CreateTweetDto,
            user:User,
            hashtags:Hashtags

        })
        return this.tweetRepository.save(tweet)   
    }


    public async updateTweet (updateTweetDto:UpdateTweetDto) {
        let Hashtag = await this.hashtagService.findAllHashtags(updateTweetDto.Hashtags)

        let tweet = await this.tweetRepository.findOneBy({
            id: updateTweetDto.id
        })

        tweet.text = updateTweetDto.text || tweet.text
        tweet.image = updateTweetDto.image
        tweet.hashtags = Hashtag   
  
        return this.tweetRepository.save(tweet)
    }



    public async DeleteTweet (id:number) {
      await  this.tweetRepository.delete({
            id
        })

        return {deleted: true, id}
    }

}