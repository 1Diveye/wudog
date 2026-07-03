import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('comment')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ comment: '关联游记ID' })
  note_id: number;

  @Column({ comment: '评论用户ID' })
  user_id: number;

  @Column({ comment: '评论人昵称' })
  nickname: string;

  @Column({ type: 'text', comment: '评论内容' })
  content: string;

  @Column({ default: 0, type: 'tinyint', comment: '软删除' })
  is_deleted: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}