import { Controller, Get, Post, Body, Query, Param, Inject } from '@midwayjs/core';
import { CommentService } from '../service/comment.service';
import { Result } from '../common/result';

@Controller('/api/comment')
export class CommentController {
  @Inject()
  commentService: CommentService;

  @Get('/list/:noteId')
  async list(
    @Param('noteId') noteId: number,
    @Query('page') page = 1,
    @Query('pageSize') pageSize = 20
  ) {
    const { list, total } = await this.commentService.listByNoteId(
      Number(noteId),
      Number(page),
      Number(pageSize)
    );
    return Result.page(list, total, Number(page), Number(pageSize));
  }

  @Get('/detail/:id')
  async detail(@Param('id') id: number) {
    const data = await this.commentService.detail(Number(id));
    if (!data) return Result.error('评论不存在', 404);
    return Result.success(data);
  }

  @Post('/add')
  async add(@Body() body: any) {
    const data = await this.commentService.add(body);
    return Result.success(data);
  }

  @Post('/delete')
  async delete(@Body('id') id: number) {
    if (!id) return Result.error('缺少id参数');
    await this.commentService.delete(id);
    return Result.success();
  }
}