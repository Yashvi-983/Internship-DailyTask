/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/require-await */
import brcypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { Comment } from 'src/comment/comment.entity';
import { Posts } from 'src/post/post.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BeforeInsert } from 'typeorm'

@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;
    
    @Column({ unique: true })
    email: string;

    @Column()
    password: string

    @Column({default:"user"})
    role: string;

    @OneToMany(() => Posts, (post) => post.user)
    posts: Posts[]

    @OneToMany(() => Comment, (comment) => comment.user)
    comments: Comment[]

    @Column()
    refreshToken: string

    @BeforeInsert()
    async hashPassword() {
        if (this.password) {
            this.password = await brcypt.hash(this.password,10)
        }
    }

    async isPasswordCorrect(password: string): Promise<boolean>{
        return await brcypt.compare(password, this.password)
    }

    async generateAccessToken(): Promise<string>{
        return jwt.sign(
            {
                id: this.id,
                email: this.email,
                name: this.name,
                role: this.role
            }, process.env.ACCESS_TOKEN!,
            {expiresIn: "15m"}
        )
    }

    async generateRefreshToken(): Promise<string>{
        return jwt.sign(
            {
                id: this.id
            }, process.env.REFRESH_TOKEN!,
            { expiresIn:"7d"}
        )
    }
}                                                                                                                                                                                                                                                       