<p align="center"><img src="docs/brand/banner.png" alt="心飞物控 · ITXINFEI IOT" width="100%"/></p>

<div align="center">

> 官网：<https://itxinfei-iot.pages.dev/> ｜ 仓库：<https://gitee.com/itxinfei/itxinfei-iot> · <https://github.com/itxinfei/itxinfei-iot>

# 💡 心飞物控
**物联网设备监控中台**
*实时监测设备运行状态，提供预警能力，不涉及业务功能*

<!-- 技术栈滚动徽章 -->
<div style="white-space: nowrap; overflow-x: auto; padding: 10px 0;">
<img alt="后端框架" src="https://img.shields.io/badge/后端-Spring%20Boot-orange">
<img alt="数据库" src="https://img.shields.io/badge/数据库-MySQL%20+%20InfluxDB%20+%20ES-blueviolet">
<img alt="中间件" src="https://img.shields.io/badge/中间件-RabbitMQ%20+%20Redis-yellowgreen">
<img alt="前端" src="https://img.shields.io/badge/前端-Vue.js%20+%20ECharts-blue">
<img alt="部署环境" src="https://img.shields.io/badge/部署-Docker%20+%20Nginx-lightgrey">
<a href="https://gitee.com/itxinfei/itxinfei-iot/stargazers"><img alt="star" src="https://gitee.com/itxinfei/itxinfei-iot/badge/star.svg?theme=gvp"></a>
</div>

<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a></p>

<p align="center"><sub>演示站为静态 mock 数据，不对接真实设备；入口访问码 <code>itxinfei</code>（Cloudflare 与 GitHub Pages 一致），运营后台 / 巡检端 / 监控大屏三端演示账号均为 <code>admin / 123456</code> 已预填，登录页直接点「登录」即可。完整后端需按「启动命令」本地部署。GitHub Pages 为备用镜像。</sub></p>
</div>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-iot/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-iot/demo/admin/"><b>🖥 运营后台演示</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-iot/demo/mobile/"><b>📱 巡检端演示</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-iot/demo/screen/"><b>📊 监控大屏演示</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-iot.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/admin/"><b>🖥 运营后台演示</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/mobile/"><b>📱 巡检端演示</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/screen/"><b>📊 监控大屏演示</b></a>
</p>

---

## 🌐 演示地址

- 在线演示：<https://itxinfei-iot.pages.dev/demo/>（访问码 itxinfei）

---

## 📌 项目概述
### 核心功能
1. **报文数据采集与指标解析**
- 接收设备报文消息，通过预定义主题和字段指标过滤条件进行数据收集与分析

2. **报警监控**
- 对比告警级别数据，触发时通过 Webhook 将告警透传到其他系统

3. **GPS定位监控**
- 采集设备GPS定位信息，提供设备位置查询功能

4. **数据看板**
- 提供丰富的自定义数据可视化看板

### 痛点与解法

| 你关心的 | 这套怎么解 |
|---|---|
| 设备指标数据量大，关系库扛不住时序写入 | InfluxDB 专存指标时序数据，MySQL 只存预制基础数据 |
| 设备地理位置检索慢 | ElasticSearch 存地理位置，做快速空间检索 |
| 告警要透传到别的系统，各写各的对接 | 对比告警级别触发后，统一走 Webhook 透传 |
| 高频访问拖慢数据库 | Redis 缓存高频数据 |

---

## 🌐 技术背景
### 物联网架构解析
**物联网**（Internet of Things, IoT）是继计算机、互联网之后信息技术的第三次革命，具备以下特征：
- **感知层**：RFID、传感器等设备
- **网络传输层**：M2M通信、无线网络
- **应用层**：智能识别、定位、监管


### 关键概念
| 技术 | 说明 |
|------|------|
| **两化融合** | 信息化与工业化的深度结合 |
| **M2M** | Machine to Machine 设备间通信 |
| **RFID** | 非接触式数据通信，用于识别与追踪 |
| **传感网** | 多领域交叉学科，实现物理世界动态感知 |

---

## 📐 系统架构
### 业务架构

系统包含六大功能模块：
1. 图形监控
2. 数据详情展示
3. 看板管理
4. 设备管理
5. 报警管理
6. 系统管理

### 技术架构

### 数据存储方案
| 数据类型 | 存储方案 | 特性说明 |
|---------|----------|---------|
| 预制数据 | MySQL | 基础信息存储 |
| 指标数据 | InfluxDB | 时序数据存储 |
| 地理位置 | ElasticSearch | 快速空间检索 |
| 缓存数据 | Redis | 提升高频访问性能 |

## 关键数字

以下来自上文模块清单与存储表，是工程结构与版本统计，不是性能压测数据：

- **6 大功能模块**：图形监控、数据详情、看板管理、设备管理、报警管理、系统管理
- **4 类存储**：MySQL（预制）/ InfluxDB（时序指标）/ ElasticSearch（地理位置）/ Redis（缓存）
- **4 项核心能力**：报文采集与指标解析、报警监控、GPS 定位监控、数据看板
- **3 个工程模块**：`itxinfei-iot-common` / `itxinfei-iot-server` / `itxinfei-iot-web`

---

## 🗂️ 数据库设计
### MySQL 表结构
#### 1. 管理员表 `tb_admin`
| 字段 | 类型 | 说明 |
|------|------|------|
| id | int | 主键 |
| login_name | varchar(50) | 登录账号 |
| password | varchar(60) | 密码 |
| type | tinyint | 类型（1:超级管理员 2:普通用户） |
| board | varchar(50) | 看板列表 |

#### 2. 指标配置表 `tb_quota`
| 字段 | 类型 | 说明 |
|------|------|------|
| name | varchar(50) | 指标名称 |
| subject | varchar(50) | 报文主题 |
| value_key | varchar(50) | 指标值字段 |
| webhook | varchar(1000) | 告警回调地址 |

#### 3. 报警配置表 `tb_alarm`
| 字段 | 类型 | 说明 |
|------|------|------|
| name | varchar(50) | 报警指标名称 |
| quota_id | int | 关联指标ID |
| operator | varchar(10) | 运算符 |
| threshold | int | 报警阈值 |
| level | int | 报警级别（1:一般 2:严重） |

---
### 🔗 项目链接 & 社区支持
![微信公众号二维码](wechat-qr.jpg)

🚀 项目地址：[https://gitee.com/itxinfei/itxinfei-iot](https://gitee.com/itxinfei/itxinfei-iot)

👥 QQ交流群：[661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0&jump_from=webapi&authKey=QHSRnxQvu+h5S3AXGn/DSHrVPiFQAYEk6bSlCE1lS276SFjQAUagV4FG7bHf0OSM)

📧 邮箱支持：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)

## 启动命令

后端为多模块 Maven 工程，前端为独立 Web 工程（命令取自仓库内的 `pom.xml` 与 `itxinfei-iot-web/package.json`）：

```bash
mvn clean install                    # 根目录构建 common + server
# 启动 itxinfei-iot-server（Spring Boot 主类）
cd itxinfei-iot-web && npm install && npm run dev   # 前端开发服务
```

数据库初始化脚本见根目录 `db-2020-09-09.sql`，服务地址与中间件连接在 `config.txt` 配置。

## 界面截图

> 以下为仓库自带在线演示站（`docs/demo/`，静态演示数据，不对接真实后端）的真实运行截图，2026-12-15 用 Chrome 实拍，未做修饰。

<div align="center">
<img src="docs/screenshots/demo-admin-01.png" alt="运营后台 · 工作台" width="100%">
</div>

<p align="center"><sub>运营后台 · 工作台</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-02.png" alt="运营后台 · 设备台账" width="100%">
</div>

<p align="center"><sub>运营后台 · 设备台账</sub></p>

<div align="center">
<img src="docs/screenshots/demo-screen-01.png" alt="设备监控大屏 · 设备总览" width="100%">
</div>

<p align="center"><sub>设备监控大屏 · 设备总览</sub></p>

<div align="center">
<img src="docs/screenshots/demo-screen-02.png" alt="设备监控大屏 · 告警与离线" width="100%">
</div>

<p align="center"><sub>设备监控大屏 · 告警与离线</sub></p>

## 边界

- 这是设备监控中台，只做状态监测、指标解析、告警透传与 GPS 定位，**不涉及业务功能**。
- 演示站为静态页面，数据为示例，不连真实设备。
- 未做生产级压测与安全审计，接真实设备前请自行补齐。

## License

本项目基于 Apache-2.0 开源协议发布，详见 [LICENSE](LICENSE)。

## 联系

心飞系列项目之一，持续维护与迭代；有问题欢迎直接交流：

- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ：747011882 · QQ 群：[661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- 微信公众号：心飞为你飞
- Gitee：[gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub：[github.com/itxinfei](https://github.com/itxinfei)

## 商业交付方案

本仓源码以 Apache-2.0 协议开源，可自由修改与商用，不收授权费。若需要在此基础上部署上线、按你的业务改造，或由我方承担交付，请先看方案：

- [在线查看方案](docs/paid/商业交付方案-iot.md)　|　[下载 Word 版](docs/paid/商业交付方案-iot.docx)
- 咨询与报价：itxinfei@gmail.com
