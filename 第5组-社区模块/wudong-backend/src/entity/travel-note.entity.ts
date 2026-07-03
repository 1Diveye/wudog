import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('travel_note')
export class TravelNote {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ comment: '发布用户ID' })
  user_id: number;

  @Column({ comment: '发布人昵称' })
  nickname: string;

  @Column({ comment: '游记标题' })
  title: string;

  @Column({ type: 'text', comment: '游记正文' })
  content: string;

  @Column({ type: 'json', comment: '图片列表 JSON 数组' })
  images: string;

  @Column({ default: 0, comment: '关联话题ID' })
  topic_id: number;

  @Column({ default: 'draft', comment: '状态：draft草稿 / pending审核中 / published已发布 / rejected已驳回' })
  status: string;

  @Column({ type: 'text', default: '', comment: '驳回原因' })
  reject_reason: string;

  @Column({ default: 0, comment: '浏览量' })
  view_count: number;

  @Column({ default: 0, comment: '点赞数' })
  like_count: number;

  @Column({ default: 0, type: 'tinyint', comment: '软删除 0=正常 1=删除' })
  is_deleted: number;

  @CreateDateColumn({ comment: '发布时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}