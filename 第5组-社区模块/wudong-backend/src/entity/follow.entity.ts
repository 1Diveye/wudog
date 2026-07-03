import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('follow')
export class Follow {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ comment: '关注者用户ID' })
  user_id: number;

  @Column({ comment: '被关注用户ID' })
  followed_user_id: number;

  @Column({ default: 0, type: 'tinyint', comment: '软删除' })
  is_deleted: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}