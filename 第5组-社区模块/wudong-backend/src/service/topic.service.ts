import { Provide } from '@midwayjs/core';
import { Like, Repository } from 'typeorm';
import { Topic } from '../entity/topic.entity';
import { AppDataSource } from '../config/dataSource';

@Provide()
export class TopicService {
  private get repo(): Repository<Topic> {
    return AppDataSource.getRepository(Topic);
  }

  async list(page: number, pageSize: number, keyword = '') {
    const where: any = { is_deleted: 0 };
    if (keyword) where.name = Like(`%${keyword}%`);

    const [list, total] = await this.repo.findAndCount({
      where,
      order: { sort: 'ASC', created_at: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { list, total };
  }

  async detail(id: number) {
    return await this.repo.findOne({ where: { id, is_deleted: 0 } });
  }

  async add(data: Partial<Topic>) {
    const topic = this.repo.create({ ...data, is_deleted: 0 });
    return await this.repo.save(topic);
  }

  async update(id: number, data: Partial<Topic>) {
    await this.repo.update(id, data);
    return await this.detail(id);
  }

  async delete(id: number) {
    return await this.repo.update(id, { is_deleted: 1 });
  }
}