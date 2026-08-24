# Recruiting Intelligence Lab

一个独立、脱敏、可公开体验的招聘工作流作品集项目。它包含三分钟招聘案例与 V1.3 Public Showcase，用来展示 Shawn Xu 如何通过 AI 辅助原型开发，把业务经验转化为可运行、可测试、可解释的系统。

> 在线体验：[recruiting-intelligence-lab-shawn.netlify.app](https://recruiting-intelligence-lab-shawn.netlify.app)

## 项目速览

- **Problem**：招聘寻访涉及 JD 理解、约束提取、搜索策略和候选人判断，多处依赖重复操作与缺少证据标准的人工判断。
- **Workflow**：JD 理解 → 规则人工审核 → 搜索策略 → 模拟检索 → 人才分组 → 证据评估 → Human-in-the-loop 最终复核。
- **My Role**：负责问题定义、需求拆解、业务规则、证据标准、安全边界、调试和验收；Codex 辅助 React / TypeScript 实现与测试。
- **Result**：交付可免登录访问的三分钟 Demo 与 V1.3 展示版，并用自动化测试覆盖关键状态、公共路由和公开源码安全边界。
- **Boundary**：全部使用合成数据和预生成 AI 输出，不连接真实招聘平台、数据库、模型 API 或实习公司系统，不替代招聘决策。

## 简历介绍

独立识别招聘寻访中的重复性工作，通过 AI 辅助原型开发构建招聘工作流，将 JD 理解、搜索策略和候选人证据评估串联为可交互 Demo。

## 体验入口

- `/`：案例背景、个人职责、原版实现流程与 V1.0–V1.3 迭代
- `/demo`：约三分钟的招聘工作流体验
- `/v13`：V1.3 脱敏交互展示版

两个交互入口均使用虚构岗位“海外 SaaS 销售负责人”和完全合成的公司、候选人资料。三分钟 Demo 包含：

1. 阅读 JD
2. 生成岗位理解
3. 审核搜索策略
4. 运行模拟搜索
5. 查看高匹配与待验证人才
6. 查看评分证据与信息缺口

V1.3 展示进一步呈现配置 AI 后的岗位分析、规则 v1→v2、自适应搜索战役、人工安全门、浏览器扩展原运行机制与候选人证据快照。实际搜索按钮始终禁用。

所有“AI 输出”都是为公开演示稳定性准备的预生成结果。项目不接收 API Key，不连接真实 AI、招聘平台、数据库或公司系统。

## 我与 AI 的分工

Shawn Xu 主导问题识别、需求拆解、流程与约束设计、证据规则、调试和验收。AI 用于协助实现草案、补充边缘情形、加速代码迭代与测试编写。

## 从业务观察到公开作品

这个仓库不是任何实习公司系统的开源副本，也没有复制原项目的代码、数据、配置或 Git 历史。它保留的是从真实招聘工作中提炼的方法，并重新实现为：

- 独立代码库与全新提交历史
- 完全合成的案例数据
- 固定、可重复的演示输出
- 明确的人工复核点和安全边界
- 可从公开链接免登录访问的作品集网站

## 技术实现

- React 19 + TypeScript
- Next.js App Router API 兼容层（vinext）
- 本地静态 `DemoScenario` 与 `V13Scenario`，无业务后端 API
- 纯前端状态机；刷新后回到初始状态
- Vitest + Testing Library
- Netlify 静态托管

## 本地运行

需要 Node.js `>=22.13.0`。

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`，或直接访问 `/demo`、`/v13`。

## 验证命令

```bash
npm test
npm run typecheck
npm run lint
npm run build:static
npm run test:rendered
```

测试覆盖两个 Demo 的状态顺序、规则版本、策略批准、重新开始、候选人分组、评分证据、三条公共路由和公开源码安全扫描。

## 隐私与安全

- 不收集或保存访客数据
- 不提供文件上传和自由文本输入
- 不加载真实候选人、公司或实习数据
- 不发送产品级网络请求
- 不包含 API Key 或内部系统地址
- 不提供真实搜索 action、外部人才链接或浏览器持久化

详见 [PRIVACY.md](./PRIVACY.md) 与 [设计决策](./docs/design-decisions.md)。

## 目录

```text
app/          页面与全局视觉系统
components/   三分钟 Demo 与 V1.3 展示组件
data/         完全合成的 DemoScenario / V13Scenario
lib/          两套状态机与分组逻辑
tests/        状态、页面与安全测试
public/       图标与社交分享图
```

## License

[MIT](./LICENSE)
