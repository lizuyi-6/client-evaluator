# 客户需求快速评估器 (Client Evaluator)

> AI驱动的项目需求分析和报价工具，专为杭州视界奇点科技有限公司设计

## 功能特性

- 🤖 **AI智能解析**：自动识别项目类型（网站/小程序/品牌设计/3D展示/APP）
- 📊 **功能点提取**：从需求描述中提取关键功能点
- 💰 **智能报价**：基于历史项目库匹配参考报价
- ❓ **问题生成**：自动生成待确认问题清单
- 📋 **结构化报告**：输出专业的评估报告
- 📝 **飞书集成**：自动保存到飞书多维表格

## 快速开始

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

### 使用示例

```bash
# 评估一个网站项目
node src/evaluator.js "ABC科技" "我们需要一个企业官网，要有产品展示、新闻动态、联系我们功能，风格要简约现代。"

# 评估小程序项目
node src/evaluator.js "XYZ零售" "想要一个电商小程序，包含商品浏览、购物车、微信支付、订单管理功能。"
```

## 项目结构

```
client-evaluator/
├── src/
│   └── evaluator.js          # 核心评估脚本
├── test/
│   ├── test-cases.json       # 测试用例
│   └── examples/             # 示例需求文件
├── reports/                  # 生成的报告（自动创建）
├── package.json
├── .env.example
└── README.md
```

## 飞书多维表格配置

### 1. 已创建的多维表格

- **名称**：客户需求评估库
- **Token**：`BKgDbgHcTahR1YsxC6xcW4fongh`
- **URL**：https://tcnii2lehoms.feishu.cn/base/BKgDbgHcTahR1YsxC6xcW4fongh

### 2. 数据表字段

| 字段名 | 类型 | 说明 |
|--------|------|------|
| 客户名称 | 文本 | 客户公司或个人名称 |
| 需求描述 | 文本 | 原始需求描述 |
| 项目类型 | 单选 | 网站开发/小程序/品牌设计/3D展示/APP开发/其他 |
| 预估工时 | 数字 | 预估开发/设计工时（小时） |
| 报价范围 | 文本 | 参考报价区间 |
| 状态 | 单选 | 待评估/评估中/已报价/已成交/已流失 |
| 问题清单 | 文本 | 待确认问题列表 |
| 关键功能点 | 文本 | 提取的核心功能 |
| 创建时间 | 日期 | 评估创建时间 |

### 3. 环境变量配置

```bash
# 创建 .env 文件
cp .env.example .env

# 编辑 .env，添加飞书访问令牌
FEISHU_ACCESS_TOKEN=your_access_token_here
```

## 支持的命令行选项

```
选项:
  --help, -h       显示帮助信息
  --test           运行测试示例
  --interactive    交互式输入
  --no-feishu      不保存到飞书
  --output <路径>  指定报告输出目录
```

## 程序模块说明

### RequirementParser（需求解析器）

```javascript
const { RequirementParser } = require('./src/evaluator');
const parser = new RequirementParser();

// 检测项目类型
const type = parser.detectType('需要一个小程序商城');
// 返回: '小程序'

// 提取功能点
const features = parser.extractFeatures('需要登录、支付、订单管理');
// 返回: ['用户系统', '支付功能', '内容管理']

// 生成问题清单
const questions = parser.generateQuestions('小程序', ['支付功能']);
// 返回: ['需要支持哪些支付方式？', '是否有已签约的支付服务商？', ...]
```

### PriceCalculator（报价计算器）

```javascript
const { PriceCalculator } = require('./src/evaluator');
const calc = new PriceCalculator();

const result = calc.calculate('小程序', ['支付功能', '用户系统']);
// 返回: { estimatedHours: 120, priceRange: '30000-50000', referenceProject: {...} }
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

## 评估报告示例

```
========================================
         客户需求评估报告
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
  报价范围: ¥18000-30000

❓ 待确认问题
  1. 项目的预期交付时间是什么？
  2. 是否有参考案例或竞品网站？
  3. 是否需要后台管理系统？
  4. 是否需要SEO优化？

📊 参考依据
  匹配历史项目: 企业官网 + 响应式设计
  基础报价: ¥15000-25000

========================================
```

## 历史项目参考数据

系统内置以下参考项目数据用于报价匹配：

| 项目类型 | 功能特点 | 工时 | 报价范围 |
|----------|----------|------|----------|
| 网站开发 | 企业官网 | 80h | ¥15000-25000 |
| 网站开发 | 电商网站 | 200h | ¥50000-80000 |
| 小程序 | 商城小程序 | 120h | ¥30000-50000 |
| 小程序 | 展示小程序 | 60h | ¥15000-25000 |
| 品牌设计 | Logo设计 | 40h | ¥8000-15000 |
| 品牌设计 | 全套VI | 120h | ¥30000-50000 |
| 3D展示 | 产品建模 | 100h | ¥25000-40000 |
| APP开发 | 原生双端 | 400h | ¥100000-150000 |

## 扩展开发

### 添加新的项目类型

编辑 `src/evaluator.js` 中的 `CONFIG.TYPE_KEYWORDS`：

```javascript
TYPE_KEYWORDS: {
  // ...现有类型
  'H5营销页': ['h5', '营销活动', '落地页', '推广页'],
  '数据可视化': ['大屏', 'dashboard', '数据可视化', 'bi']
}
```

### 添加新的功能关键词

编辑 `RequirementParser.extractFeatures()` 中的 `featureKeywords`：

```javascript
const featureKeywords = {
  // ...现有功能
  'AI功能': ['ai', '智能', '机器学习', 'gpt', 'llm'],
  '直播功能': ['直播', '推流', 'rtmp', 'webrtc']
};
```

### 添加历史参考项目

编辑 `CONFIG.REFERENCE_PROJECTS`：

```javascript
REFERENCE_PROJECTS: [
  // ...现有项目
  { type: 'H5营销页', features: ['营销活动', '动画效果'], hours: 40, price: '10000-15000' }
]
```

## 注意事项

1. **飞书Token**：如果需要保存到飞书，请确保设置了 `FEISHU_ACCESS_TOKEN` 环境变量
2. **报价参考**：系统提供的报价仅供参考，实际报价需要根据具体需求调整
3. **本地存储**：评估报告默认保存在 `reports/` 目录下

## 开发计划

- [ ] 集成真实AI API（OpenAI/GLM等）进行更智能的需求解析
- [ ] 支持从飞书读取历史项目进行更精准的匹配
- [ ] 添加更多项目类型和功能关键词
- [ ] 支持导出PDF格式的正式报价单
- [ ] 添加Web界面，支持在线评估

## License

MIT © Visularity
