/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Comment } from './comment.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CommentService {
    constructor(@InjectRepository(Comment) private commentRepository: Repository<Comment>) { }
    
    async deleteone(id: number): Promise<{ message: string }>{
        const deleted = await this.commentRepository.delete(id)
        if (deleted.affected === 0) throw new NotFoundException('Comment not found')
        return {message: 'Comment Deleted.'}
    }
}
//                                                                         