/* eslint-disable prettier/prettier */
import { Posts } from 'src/post/post.entity';
import { User } from 'src/user/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, DeleteDateColumn } from 'typeorm';

@Entity() 
export class Comment{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    content: string

    @CreateDateColumn({type:"timestamp"})
    createdAt: Date

    @DeleteDateColumn({ type: 'timestamp', nullable: true })
    deletedAt?: Date; 

    @ManyToOne(() => Posts, (post) => post.comments, { onDelete: "CASCADE" })
    post: Posts

    @ManyToOne(() => User, (user) => user.comments, { onDelete: "CASCADE" })
    user: User
}