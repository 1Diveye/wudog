import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('topic')
export class Topic {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ comment: '话题名称' })
  name: string;

  @Column({ comment: '话题封面图' })
  cover_image: string;

  @Column({ type: 'text', comment: '话题描述' })
  description: string;

  @Column({ default: 0, comment: '排序号，数字越小越靠前' })
  sort: number;

  @Column({ default: 0, type: 'tinyint', comment: '软删除' })
  is_deleted: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}