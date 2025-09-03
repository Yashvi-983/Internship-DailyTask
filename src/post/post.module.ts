/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Posts } from './post.entity';
import { Comment } from 'src/comment/comment.entity';
import { User } from 'src/user/user.entity';
import { CacheModule } from '@nestjs/cache-manager'

@Module({
  imports: [
    TypeOrmModule.forFeature([Posts, Comment, User]), CacheModule.register({ ttl: 60, max:100})
  ],
  providers: [PostService],
  controllers: [PostController]
})
export class PostModule {}
