<p align="center"><img src="docs/brand/banner.png" alt="ITXINFEI IOT" width="100%"/></p>

<h1 align="center">ITXINFEI IoT · Device Monitoring Middle Platform</h1>

<p align="center">
  <b>Real-time device status monitoring, metric parsing, alarm forwarding and GPS tracking — a monitoring middle platform with no business functionality of its own</b><br/>
  3 engineering modules, 89 Java files, 27 frontend pages, 5 tables; Spring Boot 4.0.10 + Spring Cloud 2025.1.5 + JDK 25
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-iot/"><b>🌐 Home</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-iot/demo/admin/"><b>🖥 Admin Demo</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-iot/demo/mobile/"><b>📱 Inspection Demo</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-iot/demo/screen/"><b>📊 Monitoring Screen Demo</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-iot.pages.dev/"><b>🌐 Home</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/admin/"><b>🖥 Admin Demo</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/mobile/"><b>📱 Inspection Demo</b></a> ·
  <a href="https://itxinfei-iot.pages.dev/demo/screen/"><b>📊 Monitoring Screen Demo</b></a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-iot" target="_blank">Gitee</a> ·
  <a href="https://github.com/itxinfei/itxinfei-iot" target="_blank">GitHub</a> ·
  <a href="https://gitee.com/itxinfei/itxinfei-iot/releases">Releases</a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-iot/stargazers"><img src="https://gitee.com/itxinfei/itxinfei-iot/badge/star.svg?theme=gvp" alt="star"></a>
  <a href="https://gitee.com/itxinfei/itxinfei-iot/members"><img src="https://gitee.com/itxinfei/itxinfei-iot/badge/fork.svg?theme=gvp" alt="fork"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <b>English</b></p>

<p align="center"><sub>The demos are static mock data and do not connect to real devices. Entry code <code>itxinfei</code> (identical on Cloudflare and GitHub Pages); the admin / inspection / monitoring-screen portals all use <code>admin / 123456</code>, prefilled — just click login. A full backend deployment follows "Startup commands". GitHub Pages is the backup mirror.</sub></p>

---

**ITXINFEI IoT (心飞物控)** is an IoT device monitoring middle platform: it watches whether devices are running and raises alerts, and deliberately carries no business functionality — business systems consume its output rather than living inside it.

## Core capabilities

1. **Message ingestion and metric parsing** — receive device messages, collect and analyse them against predefined topics and field-level metric filter conditions
2. **Alarm monitoring** — compare against alert levels and forward triggered alarms to other systems over Webhooks
3. **GPS tracking** — collect device GPS positions and provide location queries
4. **Data dashboards** — rich, customizable data visualization boards

### Pain points & solutions

| What you care about | How this solves it |
|---|---|
| High-volume device metrics overwhelm a relational DB for time-series writes | InfluxDB stores time-series metrics; MySQL only stores preconfigured base data |
| Slow geographic device search | Elasticsearch stores locations for fast spatial search |
| Alerts forwarded to different systems with separate integrations | After level comparison, alarms are uniformly forwarded via Webhook |
| High-frequency access slows the database | Redis caches hot data |

## Technical background

### IoT architecture

The Internet of Things (IoT) is the third revolution of information technology after computers and the Internet, with three layers:

- **Perception layer**: RFID, sensors and other devices
- **Network transmission layer**: M2M communication, wireless networks
- **Application layer**: intelligent recognition, positioning and supervision

### Key concepts

| Term | Meaning |
|------|---------|
| Integration of informatization and industrialization | Deep combination of information technology and industry |
| M2M | Machine-to-Machine communication between devices |
| RFID | Contactless data communication for identification and tracking |
| Sensor network | A cross-disciplinary field enabling dynamic perception of the physical world |

## System architecture

### Business architecture

The system contains six functional modules:

1. Graphical monitoring
2. Data detail display
3. Dashboard management
4. Device management
5. Alarm management
6. System management

### Data storage scheme

| Data type | Storage | Characteristics |
|---------|----------|---------|
| Preconfigured data | MySQL | Base information storage |
| Metric data | InfluxDB | Time-series data storage |
| Geographic location | Elasticsearch | Fast spatial search |
| Cache data | Redis | High-frequency access performance |

## Key numbers

The figures below come from the module list and storage design; they are engineering structure and version statistics, not load-test results:

- **6 functional modules**: graphical monitoring, data details, dashboards, device management, alarm management, system management
- **4 storage engines**: MySQL (preconfigured) / InfluxDB (time-series metrics) / Elasticsearch (geolocation) / Redis (cache)
- **4 core capabilities**: message ingestion & metric parsing, alarm monitoring, GPS tracking, data dashboards
- **3 engineering modules**: `itxinfei-iot-common` / `itxinfei-iot-server` / `itxinfei-iot-web`; **89 Java files**, **27 Vue pages**, **5 MySQL tables** in `db-2020-09-09.sql`

## Database design

### MySQL tables

**Admin table `tb_admin`**: `id` (int PK), `login_name` (varchar 50), `password` (varchar 60), `type` (tinyint, 1 super admin / 2 normal user), `board` (varchar 50, dashboard list).

**Metric config table `tb_quota`**: `name`, `subject` (message topic), `value_key` (metric field), `webhook` (alarm callback URL).

**Alarm config table `tb_alarm`**: `name`, `quota_id` (related metric), `operator`, `threshold`, `level` (1 normal / 2 severe).

## Startup commands

The backend is a multi-module Maven project and the frontend is a separate web project (commands taken from the repo's `pom.xml` and `itxinfei-iot-web/package.json`):

```bash
mvn clean install                    # build common + server from the root
# Start itxinfei-iot-server (Spring Boot main class)
cd itxinfei-iot-web && npm install && npm run dev   # frontend dev server
```

The database initialization script is `db-2020-09-09.sql` at the root; service addresses and middleware connections are configured in `config.txt`.

## Interface screenshots

> The following are real screenshots of the repo's bundled online demo (`docs/demo/`, static mock data, no real backend), captured with Chrome on 2026-12-15 without retouching.

<div align="center">
<img src="docs/screenshots/demo-admin-01.png" alt="Admin console · Workbench" width="100%">
</div>

<p align="center"><sub>Admin console · Workbench</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-02.png" alt="Admin console · Device ledger" width="100%">
</div>

<p align="center"><sub>Admin console · Device ledger</sub></p>

<div align="center">
<img src="docs/screenshots/demo-screen-01.png" alt="Monitoring screen · Device overview" width="100%">
</div>

<p align="center"><sub>Monitoring screen · Device overview</sub></p>

<div align="center">
<img src="docs/screenshots/demo-screen-02.png" alt="Monitoring screen · Alarms and offline devices" width="100%">
</div>

<p align="center"><sub>Monitoring screen · Alarms and offline devices</sub></p>

## Boundaries

- This is a device monitoring middle platform: status monitoring, metric parsing, alarm forwarding and GPS positioning only; it does **not** implement business functionality.
- The demo site is static pages with sample data and does not connect to real devices.
- No production-grade load testing or security audit has been done; complete your own verification before connecting real devices.

## License

Released under the Apache License 2.0; see [LICENSE](LICENSE).

## Contact

One of the ITXINFEI series projects, continuously maintained and iterated:

- Email: [itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ: 747011882 · QQ group: [661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- WeChat official account: 心飞为你飞
- Gitee: [gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub: [github.com/itxinfei](https://github.com/itxinfei)
