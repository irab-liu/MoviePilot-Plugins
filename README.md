# MoviePilot V3 插件仓库

本仓库包含多个适用于 MoviePilot V3 的插件。

---

## 📦 插件列表

### 1. 猫眼发现 (MaoyanDianYing)

**版本**：v3.0.13

**描述**：猫眼网播【电视剧+网剧】热度 TOP30 剧集订阅情况，一键订阅。

**功能**：
- 自动抓取猫眼网播热度 TOP30 剧集
- 展示 TMDB 海报和演员信息
- 支持一键订阅功能
- 支持定时自动刷新（可配置间隔）
- 详情页展示订阅/入库状态
- 开启通知：根据自动刷新间隔推送今日新增影片，已推送不重复推送并附订阅状态
- 通知每条附【已订阅】/【未订阅】状态（基于媒体库判断）
- 可选「使用图文消息推送」：改用企业微信图文消息(mpnews)发送，复用宿主企业微信应用凭证，正文含评分/首播/集数/类型/主演/简介，失败自动回退
- 带季数片名（如「问心2」）自动剥离季数后缀识别，并按该季开播日判定今日上新
- 清理缓存（分类统计）并重新抓取功能（TMDB识别错误时使用）

**配置**：
- 启用/禁用插件
- 自动刷新间隔（1/2/3/6/12/24 小时）

---

### 2. 猫眼TOP30探索 (MaoyanTop30)

**版本**：v2.1.4

**描述**：猫眼TOP30探索：猫眼综艺接口异常暂无法获取数据，电视剧电影不受影响，综艺恢复要等猫眼接口修复。

**功能**：
- 将猫眼网播热度榜作为探索数据源
- 通过 TMDB 搜索获取标准媒体身份
- 注册为 MoviePilot 探索数据源
- 支持在探索页面浏览猫眼 TOP30 剧集
- 支持定时自动刷新（可配置间隔）

**配置**：
- 启用/禁用插件
- 自动刷新间隔（1/2/3/6/12/24 小时）

---

### 3. 绿联云反馈监控 (ugnasfeedback)

**版本**：v1.0.0

**描述**：通过账号密码自动登录或手动Cookie登录绿联云官网，获取「我的反馈」分类（公测反馈/需求反馈）的信息与状态并推送通知。

**功能**：
- 支持账号密码自动登录或手动Cookie登录
- 获取「我的反馈」分类（公测反馈/需求反馈）
- 监控反馈状态变化并推送通知
- 支持历史记录保留天数配置

**配置**：
- 启用/禁用插件
- 登录方式（账号密码/Cookie）
- 历史保留天数

---

### 4. 订阅提醒v3 (IrabSubscribeReminder)

**版本**：v1.0.7

**描述**：推送当天订阅更新内容。（v3兼容版）

**功能**：
- 自动推送当天订阅剧集更新
- 详情页以表格形式展示更新内容（序号/类型/名称/更新集数）

---

### 5. Agent 定时任务管理 (AgentTaskManager)

**版本**：v1.0.5

**描述**：可视化查看、启停、编辑、删除 MoviePilot 的 Agent 自主定时任务，并查看运行历史。

**功能**：
- 任务列表：查看 Agent 自主定时任务
- 启停、立即执行、编辑、删除任务
- 查看运行历史
- 多用户隔离：非管理员仅可见自己的任务

---

## 📥 安装方式

1. 在 MoviePilot 后台 → 插件市场 → 搜索插件名称
2. 点击安装并配置

或手动下载 Release 包上传安装。

---

## 📋 版本历史

### MaoyanDianYing
- v3.0.13：更新插件图标
- v3.0.12：修复旧缓存缺背景图导致通知图仍为竖版
- v3.0.11：通知图改为背景图优先、海报兜底，与官方通知取图规则一致
- v3.0.10：新增 AppPage 全页暴露，修复插件全页组件加载失败与详情弹窗层级
- v3.0.9：修复官方 App 原生端海报空白：get-cache 返回完整 http(s) 海报地址
- v3.0.8：修复同名新旧剧 TMDB 识别错误：同名候选按首播日期选最新，并失效旧识别缓存
- v3.0.7：新增官方 App 发现页推荐榜单
- v3.0.6：修复企微图文 token 过期复用、上传无响应重试与推送结果日志
- v3.0.5：今日上新推送改为以猫眼「上线首日」为准，TMDB 日期仅作兜底
- v3.0.4：详情页改为宿主弹窗，适配 MoviePilot-App 原生关闭与侧滑返回
- v3.0.2：更新tmdbapi，提高识别率
- v3.0.1：修复已知问题
- v3.0.0：适配 MoviePilotLite 移动端，原“猫眼热度榜”插件正式更名“猫眼发现”
- v2.1.0：新增 MoviePilotLite 移动端榜单页（Vuetify JSON）
- v2.0.4：修改mpnews 正文样式
- v2.0.3：修复图文推送 access_token 过期（42001）不重试导致整条降级的问题——精确复用宿主 token 真实过期时间、上传素材也支持失效重试；图片域名改读宿主 TMDB_IMAGE_DOMAIN；取图失败日志增强便于排查
- v2.0.2：与 v2.0.1 功能相同——新增「使用图文消息推送」开关（改发企业微信图文消息 mpnews，复用宿主企微应用凭证，正文含评分/首播/集数/类型/主演/简介，推送失败自动回退），修复带季数片名（如「问心2」）识别失败并按该季开播日判定今日上新；因 v2.0.1 已被回退，此版本重新发布
- v2.0.1：新增「使用图文消息推送」开关：改发企业微信图文消息(mpnews)，复用宿主企微应用凭证，正文含评分/首播/集数/类型/主演/简介，推送失败自动回退；修复带季数片名（如「问心2」）识别失败——剥离季数后缀重搜，并按该季开播日判定今日上新
- v2.0.0：支持集成至发现页导航，自适应响应式卡片排版，优化TMDB直接检索，修复宿主报错问题
- v1.2.2：订阅归属用户名改为"猫眼热度"，多用户环境可按用户名区分自动订阅
- v1.2.1：修复海报/开播日期脏缓存不重查、手动刷新触发今日上新提醒、手机版设置页栅格布局+下拉框描边
- v1.2.0：修改通知触发条件，根据定时抓取到的数据提醒，已推送不重复推送并附订阅状态，TMDB 搜索缓存 7 天有效期，清理缓存支持分类统计并同步清理通知记录
- v1.1.2：新增提醒和清理缓存功能，tmdb识别错误时可点击清理缓存，刷新功能是增量如果有识别错误不会矫正
- v1.1.1：增加定时自动刷新功能，可配置刷新间隔
- v1.1.0：新增海报点击打开媒体详情页功能
- v1.0.6：修复媒体库状态检查异常处理，增强日志诊断
- v1.0.0：首次发布

### MaoyanTop30
- v2.1.4：更新插件图标
- v2.1.3：猫眼综艺接口异常暂无法获取数据，电视剧电影不受影响，综艺恢复要等猫眼接口修复。
- v2.1.2：猫眼电影、综艺接口异常暂无法获取数据
- v1.1.1：增加定时自动刷新功能，可配置刷新间隔
- v1.0.0：首次发布

### ugnasfeedback
- v1.0.0：首次发布：绿联云反馈监控，支持公测反馈和需求反馈的状态追踪与通知。

### IrabSubscribeReminder
- v1.0.7：详情页改为表格形式：序号/类型/名称/更新集数

### AgentTaskManager
- v1.0.5：使用全新版本号强制刷新前端缓存
- v1.0.2：移除 AppPage 暴露，三端统一回退 Page 加载；Config 改为 emit('save') 交给宿主保存
- v1.0.1：改回宿主 Vuetify 组件渲染；按钮不再因状态禁用，改由后端拦截提示
- v1.0.0：初始版本：任务列表、启停、立即执行、编辑、删除、运行历史

---

## 🔗 下载链接

- [MaoyanDianYing v3.0.13](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.13)
- [MaoyanDianYing v3.0.12](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.12)
- [MaoyanDianYing v3.0.11](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.11)
- [MaoyanDianYing v3.0.10](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.10)
- [MaoyanDianYing v3.0.9](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.9)
- [MaoyanDianYing v3.0.8](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.8)
- [MaoyanDianYing v3.0.7](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.7)
- [MaoyanDianYing v3.0.6](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.6)
- [MaoyanDianYing v3.0.5](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.5)
- [MaoyanDianYing v3.0.4](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.4)
- [MaoyanDianYing v3.0.2](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.2)
- [MaoyanDianYing v3.0.1](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.1)
- [MaoyanDianYing v3.0.0](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v3.0.0)
- [MaoyanDianYing v2.1.0](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v2.1.0)
- [MaoyanDianYing v2.0.4](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v2.0.4)
- [MaoyanDianYing v2.0.3](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v2.0.3)
- [MaoyanDianYing v2.0.2](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v2.0.2)
- [MaoyanDianYing v2.0.1](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v2.0.1)
- [MaoyanDianYing v2.0.0](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v2.0.0)
- [MaoyanDianYing v1.2.2](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanDianYing_v1.2.2)
- [MaoyanTop30 v2.1.4](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanTop30_v2.1.4)
- [MaoyanTop30 v2.1.3](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanTop30_v2.1.3)
- [MaoyanTop30 v2.1.2](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanTop30_v2.1.2)
- [MaoyanTop30 v2.1.1](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanTop30_v2.1.1)
- [MaoyanTop30 v1.1.1](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/MaoyanTop30_v1.1.1)
- [ugnasfeedback v1.0.0](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/ugnasfeedback_v1.0.0)
- [IrabSubscribeReminder v1.0.7](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/IrabSubscribeReminder_v1.0.7)
- [AgentTaskManager v1.0.5](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/AgentTaskManager_v1.0.5)
- [AgentTaskManager v1.0.1](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/AgentTaskManager_v1.0.1)
- [AgentTaskManager v1.0.0](https://github.com/irab-liu/MoviePilot-Plugins/releases/tag/AgentTaskManager_v1.0.0)

---

## 📝 作者

**irab** - [GitHub](https://github.com/irab-liu)
