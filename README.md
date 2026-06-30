# 钱包零点击测试页面

用于在 dApp WebView 中测试自定义 Scheme 导航行为的静态页面。

## Vercel 部署

将该目录作为 Vercel 项目部署即可。静态页面会被直接托管，`api/redirect-302.js` 提供真实 HTTP 302 场景：

```text
/api/redirect-302?target=metamask%3A%2F%2Fdapp%2Fhttps%3A%2F%2Fapp.uniswap.org
```

在 Vercel 上不需要单独启动服务进程。

## 本地测试

```bash
node server.mjs
```

然后打开：

```text
http://localhost:8787
```

本地服务同样支持 `/api/redirect-302`，因此部署环境和本地环境的 URL 行为保持一致。
