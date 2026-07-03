import { Provide } from '@midwayjs/core';
import { Repository } from 'typeorm';
import { Follow } from '../entity/follow.entity';
import { AppDataSource } from '../config/dataSource';

@Provide()
export class FollowService {
  private get repo(): Repository<Follow> {
    return AppDataSource.getRepository(Follow);
  }

  async toggle(userId: number, followedUserId: number) {
    const existing = await this.repo.findOne({
      where: { user_id: userId, followed_user_id: followedUserId, is_deleted: 0 },
    });

    if (existing) {
      await this.repo.update(existing.id, { is_deleted: 1 });
      return { followed: false };
    } else {
      const follow = this.repo.create({
        user_id: userId,
        followed_user_id: followedUserId,
        is_deleted: 0,
      });
      await this.repo.save(follow);
      return { followed: true };
    }
  }

  async check(userId: number, followedUserId: number) {
    const existing = await this.repo.findOne({
      where: { user_id: userId, followed_user_id: followedUserId, is_deleted: 0 },
    });
    return { followed: !!existing };
  }

  async myFollowing(userId: number, page: number, pageSize: number) {
    const [list, total] = await this.repo.findAndCount({
      where: { user_id: userId, is_deleted: 0 },
      order: { created_at: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { list, total };
  }
}