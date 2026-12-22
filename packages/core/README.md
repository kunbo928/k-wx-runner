# @kunbo928/k-wx-runner-core

[k-wx-runner](https://github.com/kunbo928/k-wx-runner) 的开发服务器和浏览器端运行时。

一般不用直接安装：命令行用 [`k-wx-runner`](https://www.npmjs.com/package/k-wx-runner)，在 Playwright 中测试用
[`@kunbo928/k-wx-runner-playwright`](https://www.npmjs.com/package/@kunbo928/k-wx-runner-playwright)。以下情况把它加为开发依赖：

- setup 文件要类型提示：`import { defineSetup } from '@kunbo928/k-wx-runner-core/setup'`，见
  [启动前准备（setup）](https://kunbo928.github.io/k-wx-runner/setup)
- 不用 fixture、直接使用测试 API：`/// <reference types="@kunbo928/k-wx-runner-core/test-api" />` 为
  `window.__wxa_test_api__` 提供类型，见 [测试 API](https://kunbo928.github.io/k-wx-runner/test-api)
- 在 Node 里启动开发服务器：

```ts
import { DevServer } from '@kunbo928/k-wx-runner-core';

const server = new DevServer({ projectPath: './dist/dev/mp-weixin', port: 3000, watch: false });
const url = await server.start();
// …
await server.close();
```
