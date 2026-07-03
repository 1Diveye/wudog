import { Configuration, App } from '@midwayjs/core';
import * as koa from '@midwayjs/koa';
import * as validate from '@midwayjs/validate';
import * as info from '@midwayjs/info';
import { join } from 'path';
import { ReportMiddleware } from './middleware/report.middleware';
import { AppDataSource } from './config/dataSource';
import * as staticFile from '@midwayjs/static-file'; // 顶部新增导入

@Configuration({
  imports: [
    koa,
    validate,
     staticFile, // 加入组件
    {
      component: info,
      enabledEnvironment: ['local'],
    },
  ],
  importConfigs: [join(__dirname, './config')],
  conflictCheck: true,
})
export class ContainerLifeCycle {
  @App()
  app: koa.Application;

  async onReady() {
    // 初始化数据库连接
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log('✅ 数据库连接成功');
    }
    this.app.useMiddleware([ReportMiddleware]);
  }
}