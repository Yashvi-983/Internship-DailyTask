/* eslint-disable prettier/prettier */
import { Controller, Delete, Param, UseGuards } from '@nestjs/common';
import { CommentService } from './comment.service';
import { AuthGuard } from 'src/guards/auth/auth.guard';
import { RolesGuard } from 'src/guards/roles/roles.guard';
import { Roles } from 'src/guards/roles/roles.decorator';

@Controller('comments')
export class CommentController {
    constructor(private readonly commentService: CommentService) { }
    
    @Delete(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('Admin', 'Author')
    async deletecomment(@Param('id') id: number) {
        return this.commentService.deleteone(id)
    }
}
