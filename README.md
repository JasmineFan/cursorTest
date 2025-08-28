项目名称：React + TypeScript + MUI + ECharts + Cesium/Resium 标准化模板

一、特性概览
- 使用 Vite 构建，React 19 + TypeScript 5
- UI：MUI（主题已配置）
- 图表：ECharts（示例折线图）
- 3D：Cesium + Resium（示例地球、定位到北京）
- 路由：React Router，含受保护路由与登录页
- 状态：Zustand（本地 token mock）
- 工具：Axios、dayjs、zod、notistack（全局 Snackbar）
- 质量：ESLint + Prettier

二、快速开始
1. 安装依赖
   npm install
2. 本地开发
   npm run dev
3. 生产构建
   npm run build
4. 本地预览
   npm run preview

三、Cesium 配置
- 已启用 vite-plugin-cesium，并在入口引入 widgets.css。
- 如需访问 Cesium Ion 资源，请在环境中设置 VITE_CESIUM_ION_TOKEN。

四、目录结构（部分）
- index.html：应用入口 HTML
- vite.config.ts：Vite 与 Cesium 插件配置
- tsconfig.json / tsconfig.node.json：TypeScript 配置
- src/main.tsx：应用入口，集成主题、路由、错误边界
- src/modules/app：App、布局、主题、错误边界
- src/modules/auth：登录页、受保护路由、简单鉴权状态
- src/modules/dashboard：ECharts 示例
- src/modules/globe：Cesium/Resium 示例
- src/modules/shared：Axios 客户端、日志工具

五、脚本说明
- npm run dev：启动本地开发服务器
- npm run build：生产构建（清理 dist 后打包）
- npm run preview：本地预览构建产物
- npm run lint：ESLint 检查 src 下 ts/tsx 文件
- npm run format：使用 Prettier 格式化代码

六、编码规范与最佳实践
- 使用最新 TS/JS 语法并开启 strict 与若干质量检查
- 模块化设计：以业务域划分 modules（app/auth/dashboard/globe/shared 等）
- 类型提示：对公共 API 与组件 Props 进行显式类型声明
- 错误处理与日志：提供 ErrorBoundary 与 logger 工具，Axios 全局拦截
- UI 一致性：统一主题、全局样式与组件库

七、常见问题
1. Cesium 黑屏或贴图加载失败
   - 确认网络可访问 Cesium 静态资源与 Ion 服务；必要时配置代理。
   - 设置 VITE_CESIUM_ION_TOKEN 并在代码中使用。
2. ECharts 尺寸异常
   - 容器需有固定高度；窗口尺寸变化需调用 chart.resize（模板已处理）。

八、后续扩展建议
- 接入真实后端鉴权接口，替换本地 token mock
- 引入 react-query/SWR 进行数据获取与缓存
- 加入 i18n、单元测试（Vitest/RTL）与端到端测试（Playwright）


