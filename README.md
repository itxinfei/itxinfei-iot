<p align="center"><img src="docs/brand/banner.png" alt="心飞物控 · ITXINFEI IOT" width="100%"/></p>

<h1 align="center">心飞物控 · itxinfei-iot</h1>

<p align="center">
  <b>物联网设备接入与状态监控中台：MQTT 接入 · 时序数据 · 设备预警 · 监控大屏</b><br/>
  Spring Boot 4.0.10 · JDK 25 · MyBatis-Plus · Vue 3 + Element Plus · Apache-2.0 开源
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei-iot.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/admin/"><b>🖥️ 运营后台</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/mobile/"><b>📱 移动巡检</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/screen/"><b>📺 监控大屏</b></a>
</p>

<p align="center">
  <b>Cloudflare Pages</b>　
  <a href="https://itxinfei-iot.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/admin/"><b>🖥️ 运营后台</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/mobile/"><b>📱 移动巡检</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/screen/"><b>📺 监控大屏</b></a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-iot" target="_blank">Gitee</a> ·
  <a href="https://github.com/itxinfei/itxinfei-iot" target="_blank">GitHub</a> ·
  <a href="https://gitee.com/itxinfei/itxinfei-iot/releases">版本发布</a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-iot/stargazers"><img src="https://gitee.com/itxinfei/itxinfei-iot/badge/star.svg?theme=gvp" alt="star"></a>
  <a href="https://gitee.com/itxinfei/itxinfei-iot/members"><img src="https://gitee.com/itxinfei/itxinfei-iot/badge/fork.svg?theme=gvp" alt="fork"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Spring%20Boot-4.0.10-6DB33F.svg?logo=springboot&logoColor=white" alt="Spring Boot 4.0.10"/>
  <img src="https://img.shields.io/badge/JDK-25-orange.svg?logo=openjdk&logoColor=white" alt="JDK 25"/>
  <img src="https://img.shields.io/badge/Vue-3.5.46-42B883.svg?logo=vuedotjs&logoColor=white" alt="Vue 3.5.46"/>
  <img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="License Apache-2.0"/>
</p>

<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a></p>

<p align="center"><sub>在线演示为静态页面 mock，仅展示界面与交互，不连接真实设备与后端；完整功能请按「快速启动」本地运行。演示入口访问码 <code>itxinfei</code>，运营后台 / 移动巡检 / 监控大屏演示账号均为 <code>admin / 123456</code>。GitHub Pages 为备用镜像。</sub></p>

---

> **⚠️ 先说清楚：克隆下来跑不起来是正常的**
>
> 本仓库只开放源码，不含建库脚本。数据库表结构与初始化数据随商业授权 / 私有化部署交付，克隆后启动连不上数据源属于预期现象，不是文件漏传。
>
> - **只想知道长什么样** → 点上面的演示地址，静态 mock 数据，不用装任何东西。
> - **要能真跑起来** → 拿预置虚拟机镜像（数据库、缓存、注册中心、消息队列全部配好，导入即用），或走私有化交付同时获取建库脚本。
> - **只想读代码、看架构** → 完全不受影响。
>
> 联系方式见文末。

## 60 秒看懂

心飞物控（itxinfei-iot）是一个**轻量物联网设备监控中台**，面向设备接入、实时状态采集、异常预警与可视化大屏场景。后端采用「公共模块 + 服务模块」两模块结构，前端为 Vue 3 运营后台，并配套移动巡检与监控大屏两个演示端，覆盖「设备接入 → 数据存储 → 监控预警 → 多端呈现」的基础闭环。

| 维度 | 说明 |
| --- | --- |
| 定位 | 物联网设备接入与状态监控（设备管理、状态监测、预警、大屏），不承载具体行业业务流程 |
| 后端 | Spring Boot 4.0.10 + JDK 25 + MyBatis-Plus，单服务 `itxinfei-iot-server`，端口 **9093** |
| 前端 | Vue 3.5.46 + Element Plus + Pinia + ECharts，开发端口 **9092**，`/api` 代理到 9093 |
| 演示 | 运营后台 admin、移动巡检 mobile、监控大屏 screen 三端静态演示 |
| 开源 | Apache-2.0，可自由使用、修改与商用 |

> 本仓为教学 / 演示型 IoT 中台骨架，设备协议、告警规则与中间件连接需按实际硬件和部署环境补齐；生产落地还需设备认证、传输加密、权限体系与高可用部署。

## 三条主线

1. **设备接入与数据采集主线**：通过 MQTT 等方式接入设备上报数据，结合 MySQL（业务数据）、InfluxDB（时序数据）与 Elasticsearch（检索）等存储能力组织设备与遥测数据（具体依赖与连接以 `itxinfei-iot-server/pom.xml` 与 `application.yml` 为准）。
2. **监控预警与后台管理主线**：`itxinfei-iot-server` 提供设备、状态、告警等 REST 接口（当前约 7 个 Controller、5 个 Mapper），由 Vue 3 运营后台完成设备台账、状态查看与预警处置。
3. **多端呈现主线**：运营后台（admin）面向管理人员，移动巡检（mobile）面向现场巡检，监控大屏（screen）面向值守与展示；前端集成 ECharts 图表与百度地图组件用于设备分布可视化。

## 关键数字

以下为 2026-12-19 对当前工作区的结构统计（非压测数据）：

- **后端结构**：根 POM 聚合 **2 个 Maven 模块**（`itxinfei-iot-common`、`itxinfei-iot-server`）；约 **89 个 Java 文件**、**1 个启动类**（`ItxinfeiIotApplication`）、约 **7 个 Controller**、**5 个 Mapper**。
- **运行端口**：后端服务 `itxinfei-iot-server` 端口 **9093**；前端开发服务器端口 **9092**，`/api` 代理至 `http://127.0.0.1:9093`（pathRewrite 去掉 `/api` 前缀）。
- **前端技术**：`itxinfei-iot-web`（package 名 `itxinfei-iot-admin`）Vue **3.5.46**、Element Plus **2.14.9**、Pinia **4.1.0**、vue-router **5.6.0**、ECharts **4.8.x**、axios **0.19.x**、vue-baidu-map-3x **1.0.40**；`.nvmrc` 锁定 Node **24.16.0**。
- **数据脚本**：仓库根目录保留 `db-2020-09-09.sql`（约 2.3KB、**5 张表、0 条 INSERT**，为 2020 年旧建库脚本，当前表结构以代码与最新 SQL 为准）。
- **演示与素材**：`docs/demo/` 含 **admin / mobile / screen** 三端静态演示，`docs/screenshots/` 附 **4 张**界面截图，`docs/paid/` 附商业交付说明，`docs/brand/banner.png` 为项目 Banner。
- **编译验证**：2026-12-19 在本机执行 `mvn -DskipTests compile` **EXIT=0**（Lombok `Unsafe` 警告为无害提示）。
- **许可**：Apache-2.0（见 [LICENSE](LICENSE)）。

## 为什么选它

- **结构轻、上手快**：仅 common / server 两个模块，适合作为 IoT 监控中台的起步骨架，避免重型微服务的运维负担。
- **数据链路完整**：覆盖 MQTT 接入、MySQL 业务库、InfluxDB 时序库、Elasticsearch 检索等常见 IoT 存储组合（依赖以 pom 实际声明为准）。
- **三端演示齐全**：运营后台、移动巡检、监控大屏均有静态演示，便于快速理解产品形态与对外展示。
- **可视化能力**：前端集成 ECharts 图表与百度地图组件，可直接用于设备分布、实时曲线与大屏展示。
- **现代技术基线**：后端 Spring Boot 4.0.10 + JDK 25，前端 Vue 3 + Vite + Element Plus + Pinia，Node 统一 24.16.0。
- **可商用开源**：Apache-2.0 协议允许自由使用、修改与商用，商业定制与部署支持见「开源版与商业交付」。

## 界面预览

仓库自带 4 张演示截图（`docs/screenshots/`），覆盖运营后台与监控大屏：

| 运营后台（一） | 运营后台（二） |
| --- | --- |
| ![运营后台](docs/screenshots/demo-admin-01.png) | ![运营后台](docs/screenshots/demo-admin-02.png) |

| 监控大屏（一） | 监控大屏（二） |
| --- | --- |
| ![监控大屏](docs/screenshots/demo-screen-01.png) | ![监控大屏](docs/screenshots/demo-screen-02.png) |

在线静态演示（访问码 `itxinfei`，`admin / 123456`）：

- [运营后台（GitHub Pages）](https://itxinfei-iot.pages.dev/demo/admin/) · [Cloudflare 镜像](https://itxinfei-iot.pages.dev/demo/admin/)
- [移动巡检（GitHub Pages）](https://itxinfei-iot.pages.dev/demo/mobile/) · [Cloudflare 镜像](https://itxinfei-iot.pages.dev/demo/mobile/)
- [监控大屏（GitHub Pages）](https://itxinfei-iot.pages.dev/demo/screen/) · [Cloudflare 镜像](https://itxinfei-iot.pages.dev/demo/screen/)

> 在线演示为静态 mock，不连接真实设备与后端；完整界面与数据请本地启动后查看。

## 系统架构

后端为**单服务分层结构**，前端为独立 Vue 3 工程，演示站为纯静态页面。

```text
itxinfei-iot/
├── pom.xml                         根 POM（Spring Boot 4.0.10 / JDK 25 / MP 3.5.18.1）
├── itxinfei-iot-common/            公共模块（通用模型、工具、配置等）
├── itxinfei-iot-server/            服务模块（启动类 ItxinfeiIotApplication，端口 9093）
│   └── src/main/resources/         application.yml 等配置
├── itxinfei-iot-web/               Vue 3 运营后台（package 名 itxinfei-iot-admin，dev 9092）
├── docs/
│   ├── demo/                       admin / mobile / screen 三端静态演示
│   ├── screenshots/                界面截图
│   ├── paid/                       商业交付说明
│   └── brand/banner.png            项目 Banner
├── db-2020-09-09.sql               2020 年旧建库脚本（5 表、无种子数据）
└── wechat-qr.jpg                   公众号二维码
```

- **请求链路**：浏览器访问前端 dev 服务器（9092），`/api` 请求经 Vite 代理转发到后端 9093；生产环境由 Nginx 等反向代理统一入口。
- **数据存储**：设备与业务数据落 MySQL，遥测时序数据落 InfluxDB，检索能力由 Elasticsearch 提供；MQTT 消息接入由对应客户端依赖支撑（具体配置项以 `application.yml` 为准）。
- **前端工程**：`itxinfei-iot-web` 使用 Vite 构建，`npm run dev` 启动开发服务器，`npm run build` 产出静态资源；百度地图组件需自行申请地图 AK。
- **演示部署**：`docs/demo/` 由 `.github/workflows/deploy-cf-pages.yml` 部署到 GitHub Pages / Cloudflare Pages。

## 技术栈

| 类别 | 选型（以 pom.xml / package.json 实际声明为准） |
| --- | --- |
| 后端框架 | Spring Boot **4.0.10**、JDK **25** |
| 持久层 | MyBatis-Plus **3.5.18.1**、MySQL 驱动 |
| 设备接入 | MQTT 客户端依赖（具体坐标见 `itxinfei-iot-server/pom.xml`） |
| 时序 / 检索 | InfluxDB、Elasticsearch 客户端依赖 |
| 前端框架 | Vue **3.5.46**、Vite、vue-router **5.6.0**、Pinia **4.1.0** |
| UI 与图表 | Element Plus **2.14.9**、ECharts **4.8.x**、vue-baidu-map-3x **1.0.40** |
| HTTP | axios **0.19.x**（旧主线，升级需评估兼容性） |
| 运行时 | Node **24.16.0**（`.nvmrc`）、npm |
| 演示与部署 | 静态 mock 演示站、GitHub Pages + Cloudflare Pages |

> 说明：当前后端 pom 中**未声明 Redis、RabbitMQ、Netty、Sa-Token 等依赖**，早期 README 徽章中的相关表述与当前代码不一致，本文以实际依赖为准；如后续引入缓存 / 消息队列 / 鉴权，应同步更新本节。

## 快速启动

### 1. 准备中间件

按 `itxinfei-iot-server/src/main/resources/application.yml` 准备并配置 MySQL、InfluxDB、Elasticsearch 以及 MQTT Broker（如 EMQX）等连接信息；首次启动前请核对并初始化数据库表结构（仓库根目录 `db-2020-09-09.sql` 为旧脚本，仅含 5 张表且无种子数据，可能与当前实体不完全一致，部署前务必以代码实体与最新建表语句为准）。

### 2. 启动后端（端口 9093）

```bash
# 在仓库根目录执行（JDK 25、Maven 3.9+）
mvn -f pom.xml -DskipTests compile
mvn -f itxinfei-iot-server/pom.xml -DskipTests spring-boot:run
```

启动类为 `itxinfei-iot-server` 模块中的 `ItxinfeiIotApplication`，默认服务端口 **9093**。

### 3. 启动前端（端口 9092）

```bash
cd itxinfei-iot-web
npm install
npm run dev
```

开发服务器监听 **9092**，`/api` 请求代理到 `http://127.0.0.1:9093`；生产构建执行 `npm run build`，产物部署到静态服务器或 Nginx。

### 4. 访问在线演示（无需本地环境）

打开 [GitHub Pages 演示站](https://itxinfei-iot.pages.dev/) 或 [Cloudflare 镜像](https://itxinfei-iot.pages.dev/)，输入访问码 `itxinfei`，使用 `admin / 123456` 查看运营后台、移动巡检与监控大屏的静态演示；在线页面不连接真实设备与后端。

## 文档与资源

- [项目官网（GitHub Pages）](https://itxinfei-iot.pages.dev/) · [Cloudflare 镜像](https://itxinfei-iot.pages.dev/)
- [docs/demo/](docs/demo/)：admin / mobile / screen 三端静态演示站源码。
- [docs/screenshots/](docs/screenshots/)：界面截图；[docs/paid/](docs/paid/)：商业交付说明。
- [README.en.md](README.en.md)：English README；[CHANGELOG.md](CHANGELOG.md)：版本变更。
- 仓库：[Gitee](https://gitee.com/itxinfei/itxinfei-iot) · [GitHub](https://github.com/itxinfei/itxinfei-iot) · [Releases](https://gitee.com/itxinfei/itxinfei-iot/releases)。

## 上游来源与归属

本项目并非从零原创，包含源自以下公开项目的代码或设计元素（上游名称依据本地提交记录、包结构与代码特征核对）：

- **亿可控**：二次开发。该部分原始著作权归原作者所有，许可以其上游发布时附带的许可证为准（原始许可尚待核实，需人工确认后方可再许可）。

本仓 LICENSE 仅覆盖我方改写与新增的部分，不构成对上游代码的再许可。如需将上游部分用于闭源商用，请自行联系原作者取得授权；来源说明另见根目录 NOTICE。

## 边界与限制

- **教学 / 演示型骨架**：本仓提供 IoT 监控中台的基础结构与界面，设备协议解析、告警规则引擎、设备影子、OTA 等能力需按实际硬件与业务补齐，不承诺开箱即用于工业生产。
- **数据库脚本需核对**：根目录 `db-2020-09-09.sql` 为 2020 年旧脚本（5 张表、无 INSERT），当前实体与表结构可能已演进；部署前必须以代码实体、Mapper 与最新 SQL 为准，勿直接在生产库执行旧脚本。
- **中间件依赖以 pom 为准**：当前未引入 Redis / RabbitMQ 等组件，早期文档中相关徽章表述已纠正；如需缓存、消息削峰或分布式锁，应自行引入并更新配置与文档。
- **演示站为静态 mock**：`docs/demo/` 三端仅展示界面与交互，不连接真实设备、不写入数据库；完整功能以本地启动的前后端为准。
- **生产安全要求**：接入真实设备前应补齐设备身份认证、MQTT over TLS、接口鉴权与权限控制、操作审计与敏感配置加密；百度地图等第三方服务需使用合法申请的 Key。
- **无 SLA 承诺**：本项目按 Apache-2.0 协议「原样」提供，不附带可用性、性能或兼容性保证；正式商用与交付请通过商业支持渠道确认。

## 开源版与商业交付

- 本仓源码以 **Apache-2.0** 协议开源（见 [LICENSE](LICENSE)），可自由使用、修改与商用。
- 若需要在开源版基础上提供**设备协议对接、定制开发、部署实施、大屏定制或整体交付**，可参考商业交付方案：[在线查看](docs/paid/商业交付方案-iot.md) · [下载 Word 版](docs/paid/商业交付方案-iot.docx)，或邮件联系：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)。

## 授权与联系

- 开源协议：[Apache-2.0](LICENSE)。
- 作者：心飞为你飞（itxinfei）。
- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- Gitee：[gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub：[github.com/itxinfei](https://github.com/itxinfei)
- 微信公众号「心飞为你飞」，扫码关注：

<p align="center">
  <img src="wechat-qr.jpg" alt="心飞为你飞 公众号二维码" width="160">
</p>

## 常见问题（FAQ）

**1. 前端启动后接口跨域 / 404？**
前端 dev 端口为 9092，已配置 `/api` 代理到后端 9093 并去掉 `/api` 前缀；请确认后端 `itxinfei-iot-server` 已在 9093 启动，且 `application.yml` 中端口与代理目标一致。

**2. 后端启动报中间件连接失败？**
请先准备并启动 MySQL、InfluxDB、Elasticsearch 与 MQTT Broker，按 `application.yml` 中的地址、账号与库名修正配置；本仓不内置这些中间件的运行实例。

**3. 根目录的 `db-2020-09-09.sql` 能直接导入吗？**
该脚本为 2020 年旧建库脚本（5 张表、无种子数据），可能与当前代码实体不一致，仅作历史参考；建议以当前 Mapper / 实体与最新建表语句为准初始化数据库。

**4. 在线演示的账号是什么？**
访问演示站输入访问码 `itxinfei`，运营后台、移动巡检与监控大屏均使用 `admin / 123456`；演示为静态 mock，不校验真实后端。

**5. 前端为什么是 ECharts 4 与 axios 0.19？**
`itxinfei-iot-web` 沿用了较早的依赖主线（ECharts 4.8.x、axios 0.19.x），可正常构建运行；若升级到 ECharts 5/6 或新版 axios，需同步调整图表配置与拦截器写法并回归测试。

**6. 百度地图不显示？**
地图组件 `vue-baidu-map-3x` 需要在代码中配置有效的百度地图 AK（浏览器端密钥），并确保网络可访问地图服务；未配置时地图区域可能空白，不影响其他后台功能。

**7. 如何编译验证后端？**
在仓库根目录执行 `mvn -DskipTests compile`，2026-12-19 本机验证 EXIT=0（Lombok 的 `Unsafe` 警告为 JDK 25 下的无害提示）。

## 参与贡献

欢迎提交 Issue 与 Pull Request。提交前请阅读：

- [CONTRIBUTING.md](CONTRIBUTING.md)：贡献流程与提交规范；
- [SECURITY.md](SECURITY.md)：安全问题披露方式；
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)：社区行为约定；
- [CHANGELOG.md](CHANGELOG.md)：版本变更记录；
- [AGENTS.md](AGENTS.md)：仓库结构与协作约定。

所有仓库主分支统一为 `master`；提交邮箱使用 `itxinfei@gmail.com`。提交前请确保后端 `mvn -DskipTests compile` 通过、前端 `npm run build` 成功，并避免提交 `target/`、`node_modules/`、`dist/` 等构建产物。