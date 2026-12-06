import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import exp from "constants";
import { HashTag } from "./HashTag.entity";
import { In, Repository } from "typeorm";
import { CreateHashtagDto } from "./dto/Hashtag.dto";



@Injectable()
export class HashtagService {
    constructor(
        @InjectRepository(HashTag)
        private readonly hashTagRepository:Repository<HashTag>
    ) {}    


    public async createHahTAg(createHashTagDto:CreateHashtagDto) {

        let Hashtag = await this.hashTagRepository.create({...createHashTagDto})

        return this.hashTagRepository.save(Hashtag)

    }

    public async findAllHashtags (hashtags:number[]) {
        return await this.hashTagRepository.find({
            where:{id: In(hashtags)}
        })
    }

    public async DeleteHashTag(id:number) {
       await this.hashTagRepository.delete({
            id
        })

        return {deleted:true, id}

    }
}