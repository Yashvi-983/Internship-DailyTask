/* eslint-disable prettier/prettier */
/* eslint-disable no-useless-catch */
/* eslint-disable prettier/prettier */
import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Posts } from './post.entity';
import { Repository } from 'typeorm';
import { CreatePostDto } from 'src/dto/post.dto';
import { UpdatePostDto } from 'src/dto/updatePost.dto';
import { CreateCommentDto } from 'src/dto/comment.dto';
import { Comment } from 'src/comment/comment.entity';
import { User } from 'src/user/user.entity';

@Injectable()
export class PostService {
    constructor(@InjectRepository(Posts) private postRepository: Repository<Posts>, @InjectRepository(Comment) private commentRepository: Repository<Comment>, @InjectRepository(User) private userRepository: Repository<User>) { }

    // async create(data: Partial<CreatePostDto>): Promise<Posts>{
    //     const post = this.postRepository.create(data)
    //     const saved = await this.postRepository.save(post)
    //     return saved
    // }
    async create(data: CreatePostDto & { userId: number }): Promise<Posts> {
        const post = this.postRepository.create({
            ...data,
            user: { id: data.userId },
        });
        return await this.postRepository.save(post);
    }

    async getposts(): Promise<Posts[]> {
        return this.postRepository.find()
    }

    async update(id: number, userId: number, data: Partial<UpdatePostDto>): Promise<Posts> {
        const post = await this.postRepository.findOne({ where: { id }, relations: ['user'] })
        if (!post) {
            throw new NotFoundException('Post not found!!')
        }
        if (post.user.id !== userId) {
            throw new ForbiddenException('You can only update your own posts.')
        }

        Object.assign(post, data)
        return this.postRepository.save(post)
    }

        async getallpost(
        page = 1,
        limit = 10,
        search?: string,
        paginate = true,
    ) {
        const query = this.postRepository.createQueryBuilder('post');
    
        if (search) {
            query.where('post.title LIKE:search OR post.content LIKE:search', {
                search: `%${search}%`,
            });
        } 
        if (paginate) {
        query.skip((page - 1) * limit).take(limit);
        }
        const [data, total] = await query.getManyAndCount();
        return { data, total, page, limit };
    }

    async deletepost(id: number): Promise<{ message: string }> {
        const deleted = await this.postRepository.delete(id)
        if (deleted.affected === 0) throw new NotFoundException('Post not found!!')
        return { message: 'Post Deleted.' }
    }

    async addcomment(postId: number, userId: number, data: Partial<CreateCommentDto>) {
        const post = await this.postRepository.findOne({ where: { id: postId } });
        if (!post) throw new NotFoundException('Post not found');

        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('User not found');

        const comment = this.commentRepository.create({
            content: data.content,
            post,
            user,
        });
        const saved = await this.commentRepository.save(comment);
        return {
            id: saved.id,
            content: saved.content,
            createdAt: saved.createdAt,
            userId: user.id,
            postId: post.id,
        };
    }
}   
//                 