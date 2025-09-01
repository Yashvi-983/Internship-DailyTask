/* eslint-disable prettier/prettier */
/* eslint-disable prettier/prettier */
import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '../guards/auth/auth.guard';
import { RolesGuard } from '../guards/roles/roles.guard';
import { Roles } from 'src/guards/roles/roles.decorator';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('Admin')
    async findAll(
        @Query('page') page: string = '1',
        @Query('limit') limit: string = '10',
        @Query('paginate') paginate: string = 'true',
        @Query('search') search?: string,
    ) {
        return this.userService.findAll(
            Number(page),
            Number(limit),
            search,
            paginate !== 'false',
        );
    }
}