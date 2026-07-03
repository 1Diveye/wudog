import { Provide } from '@midwayjs/core';
import { Repository } from 'typeorm';
import { Comment } from '../entity/comment.entity';
import { AppDataSource } from '../config/dataSource';

@Provide()
export class CommentService {
  private get repo(): Repository<Comment> {
    return AppDataSource.getRepository(Comment);
  }

  async listByNoteId(noteId: number, page: number, pageSize: number) {
    const [list, total] = await this.repo.findAndCount({
      where: { note_id: noteId, is_deleted: 0 },
      order: { created_at: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { list, total };
  }

  async detail(id: number) {
    return await this.repo.findOne({ where: { id, is_deleted: 0 } });
  }

  async add(data: Partial<Comment>) {
    const comment = this.repo.create({ ...data, is_deleted: 0 });
    return await this.repo.save(comment);
  }

  async delete(id: number) {
    return await this.repo.update(id, { is_deleted: 1 });
  }
}