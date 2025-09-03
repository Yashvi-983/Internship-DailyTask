/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Comment } from './comment.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CommentService {
    constructor(@InjectRepository(Comment) private commentRepository: Repository<Comment>) { }
    
    // async deleteone(id: number): Promise<{ message: string }>{
    //     const deleted = await this.commentRepository.delete(id)
    //     if (deleted.affected === 0) throw new NotFoundException('Comment not found')
    //     return {message: 'Comment Deleted.'}
    // }
    async softDeleteComment(id: number): Promise<{message: string}> {
        const comment = await this.commentRepository.findOne({ where: { id }, relations: ['user'] })
        if(!comment) throw new NotFoundException('Comment not found')
        await this.commentRepository.softDelete(comment);
        return { message: 'Comment deleted successfully.'}
    }

    async restoreComment(commentId: number): Promise<{ message : string}> {
        const restored = await this.commentRepository.restore(commentId)
        if (restored.affected === 0) throw new NotFoundException('Comment not found.')
        return {message: 'Comment restored successfully'}
    }
}
//                                                                         