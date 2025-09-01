/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, Request, UseGuards } from '@nestjs/common';
import { Posts } from './post.entity';
import { CreatePostDto } from 'src/dto/post.dto';
import { PostService } from './post.service';
import { AuthGuard } from 'src/guards/auth/auth.guard';
import { RolesGuard } from 'src/guards/roles/roles.guard';
import { Roles } from 'src/guards/roles/roles.decorator';
import { UpdatePostDto } from 'src/dto/updatePost.dto';
import { Comment } from 'src/comment/comment.entity';
import { CreateCommentDto } from 'src/dto/comment.dto';

@Controller('posts')
export class PostController {
    constructor(private readonly postService: PostService) { }

    @Post()
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('Author')        
    create(@Body() dto: CreatePostDto, @Req() req): Promise<Posts> {
        const userId = req.user.id;
        return this.postService.create({...dto, userId})
    }

    @Get()
    getpost(): Promise<Posts[]>{
        return this.postService.getposts()
    }

    @Put(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('Author')
    updatepost( @Param('id') id: number ,@Body() dto: UpdatePostDto, @Request() req): Promise<Posts>{
        const userId = req.user.id;
        return this.postService.update(id, userId ,dto)
    }

    @Get()
    async getPosts(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('search') search?: string,
    @Query('paginate') paginate: string = 'true',
    ) {
        return this.postService.getallpost(
        Number(page),
        Number(limit),
        search,
        paginate !== 'false',
    );
    }

    @Delete(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('Admin', 'Author')
    async deleteone(@Param('id') id: number){
        return this.postService.deletepost(id)
    }

    @Post(':id/comments')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('Author', 'Reader')
    addComment(
        @Param('id') postId: number,
        @Body() dto: CreateCommentDto,
        @Req() req: any
    ) {
        const userId = req.user.id; 
        return this.postService.addcomment(postId, userId, dto);
    }
}                                                                                                                                          