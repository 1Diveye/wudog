const { Bootstrap } = require('@midwayjs/bootstrap');

// 直接注入全局配置，绕开配置文件加载
Bootstrap.configure({
  keys: 'wudong123456789',
  koa: {
    port: 7001,
  },
});

Bootstrap.run();