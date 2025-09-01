/* eslint-disable prettier/prettier */
import { Posts } from 'src/post/post.entity';
import { User } from 'src/user/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';

@Entity() 
export class Comment{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    content: string

    @CreateDateColumn({type:"timestamp"})
    createdAt: Date

    @ManyToOne(() => Posts, (post) => post.comments, { onDelete: "CASCADE" })
    post: Posts

    @ManyToOne(() => User, (user) => user.comments, { onDelete: "CASCADE" })
    user: User
}