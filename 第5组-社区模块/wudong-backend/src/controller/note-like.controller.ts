import { Controller, Get, Post, Body, Query, Inject } from '@midwayjs/core';
import { NoteLikeService } from '../service/note-like.service';
import { Result } from '../common/result';

@Controller('/api/note-like')
export class NoteLikeController {
  @Inject()
  noteLikeService: NoteLikeService;

  // 切换点赞状态
  @Post('/toggle')
  async toggle(@Body('noteId') noteId: number, @Body('userId') userId: number) {
    if (!noteId || !userId) return Result.error('缺少参数');
    const data = await this.noteLikeService.toggle(Number(noteId), Number(userId));
    return Result.success(data);
  }

  // 查询是否已点赞
  @Get('/check')
  async check(@Query('noteId') noteId: number, @Query('userId') userId: number) {
    if (!noteId || !userId) return Result.error('缺少参数');
    const data = await this.noteLikeService.check(Number(noteId), Number(userId));
    return Result.success(data);
  }
}