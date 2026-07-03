import { Controller, Get, Post, Body, Query, Param, Inject } from '@midwayjs/core';
import { TravelNoteService } from '../service/travel-note.service';
import { Result } from '../common/result';

@Controller('/api/travel-note')
export class TravelNoteController {
  @Inject()
  travelNoteService: TravelNoteService;

  // 分页列表
  @Get('/list')
  async list(
    @Query('page') page = 1,
    @Query('pageSize') pageSize = 20,
    @Query('keyword') keyword = '',
    @Query('status') status = 'published'
  ) {
    const { list, total } = await this.travelNoteService.list(
      Number(page),
      Number(pageSize),
      keyword,
      status
    );
    return Result.page(list, total, Number(page), Number(pageSize));
  }

  // 详情
  @Get('/detail/:id')
  async detail(@Param('id') id: number) {
    const data = await this.travelNoteService.detail(Number(id));
    if (!data) return Result.error('游记不存在', 404);
    return Result.success(data);
  }

  // 新增
  @Post('/add')
  async add(@Body() body: any) {
    const data = await this.travelNoteService.add(body);
    return Result.success(data);
  }

  // 更新
  @Post('/update')
  async update(@Body() body: any) {
    const { id, ...rest } = body;
    if (!id) return Result.error('缺少id参数');
    const data = await this.travelNoteService.update(id, rest);
    return Result.success(data);
  }

  // 软删除
  @Post('/delete')
  async delete(@Body('id') id: number) {
    if (!id) return Result.error('缺少id参数');
    await this.travelNoteService.delete(id);
    return Result.success();
  }
  
 // 游记审核（管理后台用）
  @Post('/audit')
  async audit(@Body() body: any) {
    const { id, status, rejectReason } = body;
    if (!id || !status) return Result.error('缺少参数');
    if (!['published', 'rejected'].includes(status)) {
      return Result.error('状态值不合法');
    }
    await this.travelNoteService.audit(id, status, rejectReason || '');
    return Result.success();
  }

}