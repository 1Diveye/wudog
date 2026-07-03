import { MidwayConfig } from '@midwayjs/core';
import { TravelNote } from '../entity/travel-note.entity';
import { Comment } from '../entity/comment.entity';
import { Topic } from '../entity/topic.entity';
import { Follow } from '../entity/follow.entity';
import { NoteLike } from '../entity/note-like.entity';

const config: MidwayConfig = {
  keys: 'wudong-community-2026',
  koa: {
    port: 3000,
  },
  typeorm: {
    dataSource: {
      default: {
        type: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: 'Zhou1sb!',
        database: 'wudong_community',
        synchronize: false,
        logging: false,
        entities: [TravelNote, Comment, Topic, Follow, NoteLike],
      },
    },
  },
  
  staticFile: {
  dirs: {
    default: {
      prefix: '/static',
      dir: process.cwd() + '/public', // 改成项目根目录的 public
      dynamic: true, // 加上这行，允许动态加载
    },
  },
},
};

export default config;