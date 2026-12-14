# 心飞物控 · 设计规范（DESIGN.md）

本文件是 `itxinfei-iot-web` 的唯一视觉真源。页面只用下面的 token 与组件约定，禁止裸色值、裸间距、裸字号。

## 技术前提

Vue 2.6 + TypeScript + vue-cli + Element-UI 2.12，SCSS 编译期主题。入口 `src/main.ts` 依次引入 `normalize.css` → `@/styles/element-variables.scss` → `@/styles/index.scss`，主题改动的唯一入口是 `element-variables.scss`。

## 令牌真源

`src/styles/element-variables.scss`（色板）+ `src/styles/_variables.scss`（尺寸与布局）+ `src/styles/index.scss`（全局类）。

| 语义 | SCSS 变量 | 值 | 用途 |
|---|---|---|---|
| 品牌主色 | `$--color-primary` | `#1890ff` | 主按钮、设备在线、图表主色 |
| 成功 | `$--color-success` | `#13ce66` | 运行正常、指令下发成功 |
| 警告 | `$--color-warning` | `#FFBA00` | 阈値接近、信号弱 |
| 危险 | `$--color-danger` | `#ff4949` | 告警、离线、故障 |
| 信息 | `$--color-info` | `#5d5d5d` | 中性说明 |
| 正文 | `$--color-text-regular` | `#1f2d3d` | 表格与表单正文 |

## 间距 / 圆角 / 字号

- 间距只用 4 / 8 / 12 / 16 / 24 / 32；卡片内边距 24，看板卡片间距 16，区块之间 32。
- 圆角：按钮与输入框 4，卡片 4，标签 2，弹窗 4。
- 字号：12 辅助 / 13 紧凑 / 14 正文 / 16 区块标题 / 20 卡片数值。看板大数字若需 28 以上，先在 `_variables.scss` 建变量。

## 控件尺寸

- 表单与搜索条默认尺寸（32px）；表格内操作按钮 `size="small"`。
- 表格默认行高 46；设备列表需要展示多行状态时用 `min-height`，不写死 `height`。

## 组件约定

- **表格**：统一 `el-table` + `el-pagination`；设备与告警两张主表列宽先做预算，操作列不默认固定。
- **看板**：`views/dashboard`、`views/addDashboard` 用栅格 `el-row` / `el-col`，卡间距 16，指标数值与单位分行不混排。
- **告警等级**：严重 / 一般 / 提示 用 danger / warning / info 三档 `el-tag`，等级色全站唯一，不在单页重定义。
- **状态点**：在线 / 离线用文字 + 颜色，不用闪烁动画。
- **五态齐全**：空态、加载态、错误态、超长文本、超多数据（分页）。

## 布局

- 页面骨架：`src/layout`。业务模块：设备 `equipment`、设备数据 `data`、告警管理 `alarmManage`、告警日志 `alarmLog`、看板 `dashboard`、指纹标记 `fingerMark`、登录 `login`。
- 断点：`>=1280` 侧栏常显；`<1280` 允许折叠。

## 禁则

- 不写裸色值；颜色走 SCSS 变量或 Element 组件 `type`。
- 不用 `!important`；不新增 `/deep/`、`>>>` 穿透；模板不写静态 `style="..."`。
- 卡片不同时用 `box-shadow` 与 `1px` 描边。
- 不用渐变文字、毛玻璃、emoji 图标、左侧彩色竖条。

## 已知缺口

1. `src/styles` 下同时存在 `_variables.css` / `_variables.min.css` / `_variables.scss` 三份同名产物，改值时只改 `.scss` 并重新生成，避免三份漂移；
2. 无 28 / 32 字号变量，看板大数字目前靠内联样式，改造前先补；
3. 无独立阴影等级，浮层沿用 Element 默认。