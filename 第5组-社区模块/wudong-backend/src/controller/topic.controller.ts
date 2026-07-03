import { Controller, Get, Post, Body, Query, Param, Inject } from '@midwayjs/core';
import { TopicService } from '../service/topic.service';
import { Result } from '../common/result';

@Controller('/api/topic')
export class TopicController {
  @Inject()
  topicService: TopicService;

  @Get('/list')
  async list(@Query('page') page = 1, @Query('pageSize') pageSize = 20, @Query('keyword') keyword = '') {
    const { list, total } = await this.topicService.list(Number(page), Number(pageSize), keyword);
    return Result.page(list, total, Number(page), Number(pageSize));
  }

  @Get('/detail/:id')
  async detail(@Param('id') id: number) {
    const data = await this.topicService.detail(Number(id));
    if (!data) return Result.error('话题不存在', 404);
    return Result.success(data);
  }

  @Post('/add')
  async add(@Body() body: any) {
    const data = await this.topicService.add(body);
    return Result.success(data);
  }

  @Post('/update')
  async update(@Body() body: any) {
    const { id, ...rest } = body;
    if (!id) return Result.error('缺少id参数');
    const data = await this.topicService.update(id, rest);
    return Result.success(data);
  }

  @Post('/delete')
  async delete(@Body('id') id: number) {
    if (!id) return Result.error('缺少id参数');
    await this.topicService.delete(id);
    return Result.success();
  }
}