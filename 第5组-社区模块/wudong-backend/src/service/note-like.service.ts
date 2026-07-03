import { Provide } from '@midwayjs/core';
import { Repository } from 'typeorm';
import { NoteLike } from '../entity/note-like.entity';
import { TravelNote } from '../entity/travel-note.entity';
import { AppDataSource } from '../config/dataSource';

@Provide()
export class NoteLikeService {
  private get likeRepo(): Repository<NoteLike> {
    return AppDataSource.getRepository(NoteLike);
  }

  private get noteRepo(): Repository<TravelNote> {
    return AppDataSource.getRepository(TravelNote);
  }

  async toggle(noteId: number, userId: number) {
    const existing = await this.likeRepo.findOne({
      where: { note_id: noteId, user_id: userId, is_deleted: 0 },
    });

    if (existing) {
      await this.likeRepo.update(existing.id, { is_deleted: 1 });
      await this.noteRepo.decrement({ id: noteId }, 'like_count', 1);
      return { liked: false };
    } else {
      const like = this.likeRepo.create({
        note_id: noteId,
        user_id: userId,
        is_deleted: 0,
      });
      await this.likeRepo.save(like);
      await this.noteRepo.increment({ id: noteId }, 'like_count', 1);
      return { liked: true };
    }
  }

  async check(noteId: number, userId: number) {
    const existing = await this.likeRepo.findOne({
      where: { note_id: noteId, user_id: userId, is_deleted: 0 },
    });
    return { liked: !!existing };
  }
}