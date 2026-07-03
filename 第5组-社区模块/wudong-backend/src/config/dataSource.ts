import { DataSource } from 'typeorm';
import { TravelNote } from '../entity/travel-note.entity';
import { Comment } from '../entity/comment.entity';
import { Topic } from '../entity/topic.entity';
import { Follow } from '../entity/follow.entity';
import { NoteLike } from '../entity/note-like.entity';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'Zhou1sb!',
  database: 'wudong_community',
  synchronize: false,
  logging: false,
  entities: [TravelNote, Comment, Topic, Follow, NoteLike],
});