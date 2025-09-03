/* eslint-disable prettier/prettier */
import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreatePostDto{
    @ApiProperty({ example: 'My first post', description: 'Title of the post' })
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty({ example: 'This is the content of my post', description: 'Content of the post' })
    @IsNotEmpty()
    @IsString()
    content: string;

    @ApiProperty({ example: 'draft', enum: ['draft', 'published'] })
    @IsEnum(['draft', 'published'])
    status: 'draft' | 'published'

    @IsNotEmpty()
    @IsNumber()
    userId: number;
}
//        