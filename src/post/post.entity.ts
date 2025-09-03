/* eslint-disable prettier/prettier */
import { Comment } from 'src/comment/comment.entity';
import { User } from 'src/user/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, DeleteDateColumn } from 'typeorm';

@Entity()
export class Posts{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string

    @Column()
    content: string

    @Column({ type:"enum", enum:['draft', 'published'], default: 'draft'})
    status: 'draft' | 'published'

    @CreateDateColumn({ type: "timestamp" })
    createdAt: Date
    
    @UpdateDateColumn({ type: "timestamp" })
    updatedAt: Date

    @DeleteDateColumn({ type: 'timestamp', nullable: true })
    deletedAt?: Date;

    @ManyToOne(() => User, (user) => user.posts, { onDelete: "CASCADE" })
    user: User

    @OneToMany(() => Comment, (comment) => comment.post, { cascade: true })
    comments: Comment[]
}