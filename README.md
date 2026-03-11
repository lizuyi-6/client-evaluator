<div align="center">
  <img src="docs/banner.svg" alt="Client Evaluator Banner" width="100%">
</div>

<div align="center">
  
  [![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/lizuyi-6/client-evaluator)
  [![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
  [![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org)
  [![Made by Visularity](https://img.shields.io/badge/made%20by-Visularity-purple.svg)](https://visularity.cn)
  
</div>

<p align="center">
  <b>AI驱动的项目需求分析和智能报价工具</b><br>
  <sub>专为杭州视界奇点科技有限公司设计</sub>
</p>

---

## 📑 目录

- [✨ 功能特性](#-功能特性)
- [🚀 快速开始](#-快速开始)
- [📊 工作流程](#-工作流程)
- [🏗️ 架构设计](#️-架构设计)
- [📁 项目结构](#-项目结构)
- [💡 使用示例](#-使用示例)
- [🔧 配置说明](#-配置说明)
- [📈 API 文档](#-api-文档)
- [🎯 开发计划](#-开发计划)

---

## ✨ 功能特性

<table>
<tr>
<td width="50%">

### 🤖 AI 智能解析
自动识别项目类型：
- 🌐 网站开发
- 📱 小程序
- 🎨 品牌设计
- 🎮 3D展示
- 📲 APP开发

</td>
<td width="50%">

### 📊 功能点提取
从需求描述中智能提取：
- 核心功能模块
- 技术需求
- 集成需求
- 特殊要求

</td>
</tr>
<tr>
<td width="50%">

### 💰 智能报价
基于历史项目库匹配：
- 参考报价区间
- 工时预估
- 风险评估

</td>
<td width="50%">

### 📋 飞书集成
自动化数据管理：
- 多维表格存储
- 团队协作
- 进度追踪

</td>
</tr>
</table>

---

## 🚀 快速开始

### 安装

```bash
cd projects/client-evaluator
npm install
```

### 基础用法

```bash
# 方式1：命令行参数
node src/evaluator.js "客户名称" "需求描述文本"

# 方式2：从文件读取
node src/evaluator.js "客户名称" ./requirements.txt

# 方式3：交互式
npm run interactive

# 方式4：运行测试示例
npm test
```

---

## 📊 工作流程

```mermaid
flowchart TB
    A[📝 客户需求输入] --> B{需求类型判断}
    B -->|文本输入| C[直接解析]
    B -->|文件输入| D[读取文件]
    B -->|交互式| E[引导输入]
    
    C --> F[RequirementParser]
    D --> F
    E --> F
    
    F --> G[🔍 项目类型识别]
    G --> H[📌 功能点提取]
    H --> I[❓ 问题生成]
    
    I --> J[PriceCalculator]
    J --> K[⏱️ 工时估算]
    K --> L[💰 报价计算]
    
    L --> M[📋 评估报告生成]
    M --> N{是否保存到飞书?}
    N -->|是| O[💾 写入多维表格]
    N -->|否| P[📄 本地保存]
    
    O --> Q[✅ 完成]
    P --> Q
```

---

## 🏗️ 架构设计

```mermaid
graph LR
    subgraph 输入层
        A1[命令行参数]
        A2[文件输入]
        A3[交互式输入]
    end
    
    subgraph 核心层
        B1[RequirementParser<br/>需求解析器]
        B2[PriceCalculator<br/>报价计算器]
        B3[ClientEvaluator<br/>主评估器]
    end
    
    subgraph 数据层
        C1[历史项目库]
        C2[配置管理]
        C3[报告存储]
    end
    
    subgraph 集成层
        D1[飞书多维表格]
        D2[本地文件系统]
    end
    
    A1 --> B3
    A2 --> B3
    A3 --> B3
    
    B3 --> B1
    B3 --> B2
    
    B1 --> C1
    B2 --> C1
    B3 --> C2
    B3 --> C3
    
    C3 --> D2
    B3 --> D1
```

---

## 📁 项目结构

```
client-evaluator/
├── 📂 src/
│   └── 📄 evaluator.js          # 核心评估脚本
├── 📂 test/
│   ├── 📄 test-cases.json       # 测试用例
│   └── 📂 examples/             # 示例需求文件
├── 📂 reports/                  # 生成的报告（自动创建）
├── 📂 docs/                     # 文档和资源
├── 📄 package.json
├── 📄 .env.example
└── 📄 README.md
```

---

## 💡 使用示例

### 命令行调用

```bash
# 评估一个网站项目
node src/evaluator.js "ABC科技" "我们需要一个企业官网，要有产品展示、新闻动态、联系我们功能，风格要简约现代。"

# 评估小程序项目
node src/evaluator.js "XYZ零售" "想要一个电商小程序，包含商品浏览、购物车、微信支付、订单管理功能。"
```

### 输出示例

```
========================================
         📋 客户需求评估报告
========================================

📋 基本信息
  客户名称: ABC科技
  评估时间: 2026/3/11 16:20:00
  当前状态: 待评估

🎯 项目分析
  项目类型: 网站开发
  
  关键功能点:
    • 内容管理
    • 搜索功能
    • 数据统计

⏱️  工时与报价
  预估工时: 92 小时
  报价范围: ¥18,000 - ¥30,000

❓ 待确认问题
  1. 项目的预期交付时间是什么？
  2. 是否有参考案例或竞品网站？
  3. 是否需要后台管理系统？
  4. 是否需要SEO优化？

📊 参考依据
  匹配历史项目: 企业官网 + 响应式设计
  基础报价: ¥15,000 - ¥25,000

========================================
```

<details>
<summary>📸 查看更多报告截图示意</summary>

### 电商小程序评估

```
========================================
         📋 客户需求评估报告
========================================

📋 基本信息
  客户名称: XYZ零售
  评估时间: 2026/3/11 17:45:00
  当前状态: 待评估

🎯 项目分析
  项目类型: 小程序
  
  关键功能点:
    • 商品展示
    • 购物车系统
    • 支付集成
    • 订单管理

⏱️  工时与报价
  预估工时: 120 小时
  报价范围: ¥30,000 - ¥50,000

========================================
```

</details>

---

## 🔧 配置说明

### 飞书多维表格配置

| 项目 | 信息 |
|------|------|
| **名称** | 客户需求评估库 |
| **Token** | `BKgDbgHcTahR1YsxC6xcW4fongh` |
| **URL** | [打开多维表格](https://tcnii2lehoms.feishu.cn/base/BKgDbgHcTahR1YsxC6xcW4fongh) |

### 数据表字段

| 字段名 | 类型 | 说明 |
|--------|------|------|
| 客户名称 | 文本 | 客户公司或个人名称 |
| 需求描述 | 文本 | 原始需求描述 |
| 项目类型 | 单选 | 网站开发/小程序/品牌设计/3D展示/APP开发/其他 |
| 预估工时 | 数字 | 预估开发/设计工时（小时） |
| 报价范围 | 文本 | 参考报价区间 |
| 状态 | 单选 | 待评估/评估中/已报价/已成交/已流失 |

### 环境变量

```bash
# 创建 .env 文件
cp .env.example .env

# 编辑 .env
FEISHU_ACCESS_TOKEN=your_access_token_here
```

---

## 📈 API 文档

### RequirementParser（需求解析器）

```javascript
const { RequirementParser } = require('./src/evaluator');
const parser = new RequirementParser();

// 检测项目类型
const type = parser.detectType('需要一个小程序商城');
// → '小程序'

// 提取功能点
const features = parser.extractFeatures('需要登录、支付、订单管理');
// → ['用户系统', '支付功能', '内容管理']

// 生成问题清单
const questions = parser.generateQuestions('小程序', ['支付功能']);
// → ['需要支持哪些支付方式？', '是否有已签约的支付服务商？', ...]
```

### PriceCalculator（报价计算器）

```javascript
const { PriceCalculator } = require('./src/evaluator');
const calc = new PriceCalculator();

const result = calc.calculate('小程序', ['支付功能', '用户系统']);
// → { estimatedHours: 120, priceRange: '30000-50000', referenceProject: {...} }
```

### ClientEvaluator（主评估器）

```javascript
const { ClientEvaluator } = require('./src/evaluator');
const evaluator = new ClientEvaluator();

// 单条评估
const report = await evaluator.evaluate('客户名', '需求描述');

// 批量评估
const reports = await evaluator.batchEvaluate([
  { clientName: '客户A', description: '...' },
  { clientName: '客户B', description: '...' }
]);
```

---

## 📊 历史项目参考数据

| 项目类型 | 功能特点 | 工时 | 报价范围 |
|----------|----------|------|----------|
| 🌐 网站开发 | 企业官网 | 80h | ¥15,000-25,000 |
| 🌐 网站开发 | 电商网站 | 200h | ¥50,000-80,000 |
| 📱 小程序 | 商城小程序 | 120h | ¥30,000-50,000 |
| 📱 小程序 | 展示小程序 | 60h | ¥15,000-25,000 |
| 🎨 品牌设计 | Logo设计 | 40h | ¥8,000-15,000 |
| 🎨 品牌设计 | 全套VI | 120h | ¥30,000-50,000 |
| 🎮 3D展示 | 产品建模 | 100h | ¥25,000-40,000 |
| 📲 APP开发 | 原生双端 | 400h | ¥100,000-150,000 |

---

## 🎯 开发计划

- [ ] 🔮 集成真实AI API（OpenAI/GLM等）进行更智能的需求解析
- [ ] 📚 支持从飞书读取历史项目进行更精准的匹配
- [ ] 🏷️ 添加更多项目类型和功能关键词
- [ ] 📄 支持导出PDF格式的正式报价单
- [ ] 🖥️ 添加Web界面，支持在线评估

---

## 📄 License

MIT © [Visularity](https://visularity.cn)

---

<div align="center">
  
  **[⬆ 回到顶部](#-目录)**
  
  Made with ❤️ by Visularity Team
  
</div>
