import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('note_like')
export class NoteLike {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ comment: '游记ID' })
  note_id: number;

  @Column({ comment: '点赞用户ID' })
  user_id: number;

  @Column({ default: 0, type: 'tinyint', comment: '软删除' })
  is_deleted: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}