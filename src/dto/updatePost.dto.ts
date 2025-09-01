/* eslint-disable prettier/prettier */
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdatePostDto {
    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsString()
    content?: string;

    @IsOptional()
    @IsEnum(['draft', 'published'])
    status?: 'draft' | 'published';
}
