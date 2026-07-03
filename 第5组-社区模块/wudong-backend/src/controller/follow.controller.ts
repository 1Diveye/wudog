import { Controller, Get, Post, Body, Query, Inject } from '@midwayjs/core';
import { FollowService } from '../service/follow.service';
import { Result } from '../common/result';

@Controller('/api/follow')
export class FollowController {
  @Inject()
  followService: FollowService;

  @Post('/toggle')
  async toggle(@Body('userId') userId: number, @Body('followedUserId') followedUserId: number) {
    if (!userId || !followedUserId) return Result.error('缺少参数');
    const data = await this.followService.toggle(Number(userId), Number(followedUserId));
    return Result.success(data);
  }

  @Get('/check')
  async check(@Query('userId') userId: number, @Query('followedUserId') followedUserId: number) {
    if (!userId || !followedUserId) return Result.error('缺少参数');
    const data = await this.followService.check(Number(userId), Number(followedUserId));
    return Result.success(data);
  }

  @Get('/my-following')
  async myFollowing(
    @Query('userId') userId: number,
    @Query('page') page = 1,
    @Query('pageSize') pageSize = 20
  ) {
    if (!userId) return Result.error('缺少userId参数');
    const { list, total } = await this.followService.myFollowing(
      Number(userId),
      Number(page),
      Number(pageSize)
    );
    return Result.page(list, total, Number(page), Number(pageSize));
  }
}