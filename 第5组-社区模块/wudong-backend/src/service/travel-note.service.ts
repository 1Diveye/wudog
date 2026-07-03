import { Provide } from '@midwayjs/core';
import { Like, Repository } from 'typeorm';
import { TravelNote } from '../entity/travel-note.entity';
import { AppDataSource } from '../config/dataSource';

@Provide()
export class TravelNoteService {
  private get repo(): Repository<TravelNote> {
    return AppDataSource.getRepository(TravelNote);
  }

  async list(page: number, pageSize: number, keyword = '', status = 'published') {
    const where: any = { is_deleted: 0 };
    if (status) where.status = status;
    if (keyword) where.title = Like(`%${keyword}%`);

    const [list, total] = await this.repo.findAndCount({
      where,
      order: { created_at: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { list, total };
  }

  async detail(id: number) {
    const note = await this.repo.findOne({ where: { id, is_deleted: 0 } });
    if (note) {
      note.view_count += 1;
      await this.repo.save(note);
    }
    return note;
  }

  async add(data: Partial<TravelNote>) {
    const note = this.repo.create({
      ...data,
      status: 'pending',
      is_deleted: 0,
    });
    return await this.repo.save(note);
  }

  async update(id: number, data: Partial<TravelNote>) {
    await this.repo.update(id, data);
    return await this.detail(id);
  }

  async delete(id: number) {
    return await this.repo.update(id, { is_deleted: 1 });
  }

  async audit(id: number, status: string, rejectReason = '') {
    return await this.repo.update(id, {
      status,
      reject_reason: rejectReason,
    });
  }
}