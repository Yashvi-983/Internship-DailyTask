/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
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
    constructor(
        @InjectRepository(Posts) private postRepository: Repository<Posts>,
        @InjectRepository(Comment) private commentRepository: Repository<Comment>,
        @InjectRepository(User) private userRepository: Repository<User>
    ) { }

    //create posts
    async create(data: CreatePostDto & { userId: number }): Promise<Posts> {
        const post = this.postRepository.create({
            ...data,
            user: { id: data.userId },
        });
        return await this.postRepository.save(post);
    }

    // update posts
    async update(id: number, userId: number, data: Partial<UpdatePostDto>): Promise<Omit<Posts, 'user'>> {
        const post = await this.postRepository.findOne({ where: { id }, relations: ['user'] })
        if (!post) {
            throw new NotFoundException('Post not found!!')
        }
        if (post.user.id !== userId) {
            throw new ForbiddenException('You can only update your own posts.')
        }

        Object.assign(post, {
            ...data,
            status:data.status
        })
        const saved = await this.postRepository.save(post)
        const { user, ...rest } = saved
        return rest
    }

    async findOneWithComments(id: number): Promise<Posts | null> {
        return this.postRepository.findOne({
            where: { id },
            relations: ['comments'],
        });
    }


    // soft delete on posts                                                                                                                                                                                  
    async softdelete(id: number): Promise<{ message : string}> {
        const post = await this.postRepository.findOne({ where: { id }, relations: ['user'] })
        if (!post) throw new NotFoundException('post not found')
        await this.postRepository.softRemove(post);
        return { message: 'Post deleted successfully.' }
    }

    // restore posts
    async restorePost(postId: number): Promise<{message: string}>{
        const restored = await this.postRepository.restore(postId)
        if (restored.affected === 0) throw new NotFoundException('Post not found')
        return {message:'Post restored successfully'}
    }

    //add comments on post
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

    // search post by title or content with pagination
    async findAll(
        page = 1,
        limit = 10,
        search?: string,
        paginate = true,
    ): Promise<{ data: Posts[]; total: number; page: number; limit: number }> {
        const query = this.postRepository.createQueryBuilder('post');

        if (search) {
            query.where('post.title LIKE :search OR post.content LIKE :search', {
                search: `%${search}%`,
            });
        }

        if (paginate) {
            query.skip((page - 1) * limit).take(limit);   
        }
        query.orderBy('post.id', 'DESC');
        const [data, total] = await query.getManyAndCount();
        return { data, total, page, limit };
    }
}                                                                                                                               