import { Controller, Post, Inject } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import { IncomingForm } from 'formidable';
import { join } from 'path';
import { mkdirSync, existsSync } from 'fs';
import { Result } from '../common/result';

@Controller('/api/upload')
export class UploadController {
  @Inject()
  ctx: Context;

  @Post('/image')
  async uploadImage() {
    const uploadDir = join(__dirname, '../../public/upload');
    // 自动创建上传目录
    if (!existsSync(uploadDir)) {
      mkdirSync(uploadDir, { recursive: true });
    }

    const form = new IncomingForm({
      uploadDir,
      keepExtensions: true, // 保留文件后缀
      maxFileSize: 5 * 1024 * 1024, // 限制5MB
    });

    return new Promise((resolve, reject) => {
      form.parse(this.ctx.req, (err, fields, files) => {
        if (err) return reject(err);
        const file = Array.isArray(files.file) ? files.file[0] : files.file;
        if (!file) return resolve(Result.error('未找到上传文件'));

        // 返回可访问的图片路径
        const url = `/static/upload/${file.newFilename}`;
        resolve(Result.success({ url }));
      });
    });
  }
}