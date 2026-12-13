# Itxinfei (itxinfei-iot)

> Website: <https://itxinfei-iot.pages.dev/> | Repository: <https://github.com/itxinfei/itxinfei-iot>

[中文](README.md) · English

An IoT device monitoring middle platform: it watches whether devices are running and raises alerts, and deliberately carries no business functionality — business systems consume its output rather than living inside it.

## Core capabilities

1. **Message ingestion and metric parsing** — receive device messages, collect and analyse them against predefined topics and field-level metric conditions
2. **Alarm monitoring** — compare against alert levels and forward triggered alarms to other systems over webhooks
3. **GPS tracking** — location monitoring for moving devices

## Tech stack

Spring Boot, MySQL + InfluxDB + Elasticsearch, RabbitMQ + Redis, Vue.js + ECharts, Docker + Nginx

Archived course practice — kept for reference, no longer updated. Architecture, database design and message formats are in the [Chinese README](README.md).

## License

Apache License 2.0 — see [LICENSE](LICENSE).
## Contact

Questions, bug reports, cooperation and commercial licensing — reach me directly:

- Email: [itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ: 747011882 · QQ group: [661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- WeChat official account: 心飞为你飞 · scan to follow
  <img src="wechat-qr.jpg" alt="Xinfei WeChat official account QR code" width="160">
- Gitee: [gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub: [github.com/itxinfei](https://github.com/itxinfei)