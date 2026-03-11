#!/usr/bin/env node
/**
 * 客户需求快速评估器 v2.0
 * AI驱动的项目需求分析和报价工具
 */

// ============================================
// 配置常量
// ============================================
const CONFIG = {
  // 项目类型关键词
  TYPE_KEYWORDS: {
    '网站开发': ['网站', '官网', '企业站', '展示站', '门户网站', '博客', 'wordpress', 'web', 'homepage', 'site', '网页'],
    '小程序': ['小程序', '微信小程序', '支付宝小程序', 'uniapp', 'mp', 'miniprogram', '公众号'],
    '品牌设计': ['品牌', 'logo', 'vi', '视觉识别', '标志', '画册', '海报', '包装', 'branding', 'design', '商标'],
    '3D展示': ['3d', 'vr', 'ar', '虚拟', '三维', '建模', '全景', '虚拟看房', 'vr看房'],
    'APP开发': ['app', '应用', '安卓', 'android', 'ios', 'iphone', '手机应用', '原生应用', 'flutter', 'rn', 'react native'],
    'H5营销页': ['h5', '营销页', '落地页', '活动页', '推广页', '宣传页', 'landing page', 'campaign', '营销活动'],
    'AI应用': ['ai', '人工智能', '大模型', 'llm', 'gpt', 'chatgpt', 'claude', '智能客服', 'rag', 'agent', '机器学习', '深度学习', '智能对话']
  },

  // 项目基础工时（小时）
  BASE_HOURS: {
    '网站开发': 80,
    '小程序': 100,
    '品牌设计': 60,
    '3D展示': 120,
    'APP开发': 300,
    'H5营销页': 30,
    'AI应用': 150
  },

  // 功能点工时
  FEATURE_HOURS: {
    // 通用功能
    '用户系统': 16,
    '内容管理': 24,
    '支付功能': 24,
    '消息通知': 12,
    '数据统计': 20,
    '多语言': 24,
    '搜索功能': 12,
    // 网站功能
    '响应式设计': 16,
    'SEO优化': 12,
    '文章系统': 16,
    '产品展示': 12,
    '在线表单': 8,
    '在线客服': 16,
    // 小程序功能
    '微信登录': 8,
    '分享功能': 8,
    '地理位置': 12,
    '扫码功能': 8,
    '社交互动': 16,
    // APP功能
    '推送通知': 16,
    '离线功能': 20,
    '生物识别': 16,
    '文件上传下载': 16,
    '即时通讯': 64,
    // 电商功能
    '商品管理': 24,
    '购物车': 16,
    '订单管理': 24,
    '优惠券促销': 20,
    '物流跟踪': 16,
    '评价系统': 12,
    // 品牌设计功能
    'Logo设计': 16,
    'VI设计': 48,
    '宣传物料': 12,
    '包装设计': 24,
    '品牌策略': 40,
    // H5营销页功能
    '动效设计': 16,
    '游戏化': 24,
    '分享裂变': 16,
    '数据收集': 12,
    // AI功能
    'LLM集成': 40,
    '知识库RAG': 48,
    '智能体Agent': 64,
    '语音识别': 32,
    '图像识别': 40
  },

  // 功能关键词映射
  FEATURE_KEYWORDS: {
    // 通用
    '用户系统': ['登录', '注册', '账号', '用户系统', '会员', 'auth', '用户管理'],
    '内容管理': ['后台', '管理', 'cms', '发布', '编辑', '内容管理', '管理系统'],
    '支付功能': ['支付', '付款', '订单', '购买', '收银', 'payment', 'alipay', 'wechat pay', '微信支付', '支付宝'],
    '消息通知': ['消息', '通知', '短信', '邮件', '推送', 'notification'],
    '数据统计': ['统计', '分析', '数据', '报表', '图表', 'analytics', '数据分析'],
    '多语言': ['多语言', '国际化', '英文', '中英文', 'i18n', '多语种'],
    '搜索功能': ['搜索', '检索', '查询', '查找', 'search'],
    // 网站
    '响应式设计': ['响应式', '手机适配', '移动端', '自适应', 'responsive'],
    'SEO优化': ['seo', '搜索引擎', '优化', '排名', '收录'],
    '文章系统': ['文章', '新闻', '资讯', '博客', 'blog'],
    '产品展示': ['产品', '案例', '作品', '展示', 'portfolio'],
    '在线表单': ['留言', '表单', '反馈', '联系', 'form'],
    '在线客服': ['客服', '在线咨询', '聊天', 'chat'],
    // 小程序
    '微信登录': ['微信登录', '一键登录', '授权登录'],
    '分享功能': ['分享', '转发', '朋友圈'],
    '地理位置': ['定位', '地图', '附近', 'lbs', 'location'],
    '扫码功能': ['扫码', '二维码', '扫一扫', 'qr'],
    '社交互动': ['评论', '点赞', '收藏', '关注', '社交'],
    // APP
    '推送通知': ['推送', 'push', '消息推送'],
    '离线功能': ['离线', '缓存', '本地存储', 'offline'],
    '生物识别': ['指纹', '面容', '人脸', '生物识别', 'touch id', 'face id'],
    '文件上传下载': ['上传', '下载', '文件', '云存储'],
    '即时通讯': ['聊天', 'im', '即时通讯', '私信', '通讯'],
    // 电商
    '商品管理': ['商品', '产品', 'sku', '库存', '上下架'],
    '购物车': ['购物车', '加购', 'cart'],
    '订单管理': ['订单', '下单', '订单系统', 'order'],
    '优惠券促销': ['优惠券', '促销', '折扣', '满减', '营销'],
    '物流跟踪': ['物流', '快递', '配送', '跟踪', '发货'],
    '评价系统': ['评价', '评论', '好评', '星级', '评分'],
    // 品牌设计
    'Logo设计': ['logo', '标志', '商标', '图形', '标识'],
    'VI设计': ['vi', '视觉识别', '品牌手册', '品牌规范'],
    '宣传物料': ['海报', '单页', '画册', '宣传册', '手册'],
    '包装设计': ['包装', '礼盒', '产品包装', '瓶贴'],
    '品牌策略': ['策略', '定位', '品牌故事', 'slogan', '广告语'],
    // H5营销页
    '动效设计': ['动画', '动效', '特效', '交互', 'animation'],
    '游戏化': ['游戏', '抽奖', '转盘', 'h5游戏', '互动游戏'],
    '分享裂变': ['裂变', '邀请', '分享有礼', '分销'],
    '数据收集': ['收集', '问卷', '调研', '信息收集'],
    // AI
    'LLM集成': ['大模型', 'gpt', 'claude', 'llm', 'ai对话', '智能对话'],
    '知识库RAG': ['知识库', 'rag', '向量库', 'embedding', '检索增强'],
    '智能体Agent': ['agent', '智能体', '工作流', 'workflow', '自动化'],
    '语音识别': ['语音', '识别', 'tts', 'asr', '语音合成'],
    '图像识别': ['图像', '识别', 'cv', '视觉', 'ocr']
  },

  // 时薪（元/小时）
  HOURLY_RATE: {
    '网站开发': 250,
    '小程序': 300,
    '品牌设计': 200,
    '3D展示': 300,
    'APP开发': 350,
    'H5营销页': 250,
    'AI应用': 400
  },

  // 复杂度系数
  COMPLEXITY: {
    simple: { factor: 0.7, name: '简单' },
    normal: { factor: 1.0, name: '标准' },
    complex: { factor: 1.5, name: '复杂' },
    veryComplex: { factor: 2.0, name: '非常复杂' }
  },

  // 紧急度系数
  URGENCY: {
    normal: { factor: 1.0, name: '正常' },
    urgent: { factor: 1.2, name: '加急' },
    veryUrgent: { factor: 1.5, name: '特急' }
  },

  // 参考项目库
  REFERENCE_PROJECTS: [
    { type: '网站开发', features: ['响应式设计', '产品展示'], hours: 80, price: '15000-25000' },
    { type: '网站开发', features: ['内容管理', '文章系统', 'SEO优化'], hours: 120, price: '25000-40000' },
    { type: '网站开发', features: ['用户系统', '支付功能', '商品管理', '购物车', '订单管理'], hours: 200, price: '50000-80000' },
    { type: '小程序', features: ['微信登录', '产品展示'], hours: 60, price: '15000-25000' },
    { type: '小程序', features: ['微信登录', '商品管理', '购物车', '支付功能', '订单管理'], hours: 120, price: '30000-50000' },
    { type: '小程序', features: ['用户系统', '社交互动', '地理位置', '消息通知'], hours: 160, price: '40000-60000' },
    { type: '品牌设计', features: ['Logo设计'], hours: 16, price: '3000-5000' },
    { type: '品牌设计', features: ['Logo设计', 'VI设计'], hours: 64, price: '15000-30000' },
    { type: '品牌设计', features: ['Logo设计', 'VI设计', '宣传物料', '包装设计'], hours: 120, price: '30000-50000' },
    { type: '3D展示', features: ['产品建模'], hours: 100, price: '25000-40000' },
    { type: '3D展示', features: ['VR场景', '交互'], hours: 200, price: '50000-80000' },
    { type: 'APP开发', features: ['用户系统', '推送通知'], hours: 200, price: '60000-100000' },
    { type: 'APP开发', features: ['用户系统', '支付功能', '即时通讯', '社交互动'], hours: 400, price: '100000-150000' },
    { type: 'H5营销页', features: ['动效设计'], hours: 24, price: '6000-10000' },
    { type: 'H5营销页', features: ['动效设计', '游戏化', '分享裂变'], hours: 48, price: '12000-20000' },
    { type: 'AI应用', features: ['LLM集成'], hours: 80, price: '20000-35000' },
    { type: 'AI应用', features: ['LLM集成', '知识库RAG'], hours: 150, price: '40000-60000' },
    { type: 'AI应用', features: ['LLM集成', '知识库RAG', '智能体Agent'], hours: 250, price: '60000-100000' }
  ]
};

// ============================================
// 需求解析器
// ============================================
class RequirementParser {
  /**
   * 检测项目类型
   * @param {string} input - 需求描述
   * @returns {string} - 项目类型
   */
  detectType(input) {
    const text = input.toLowerCase();
    const scores = {};

    for (const [type, keywords] of Object.entries(CONFIG.TYPE_KEYWORDS)) {
      scores[type] = 0;
      for (const keyword of keywords) {
        const regex = new RegExp(keyword, 'gi');
        const matches = text.match(regex);
        if (matches) {
          scores[type] += matches.length;
        }
      }
    }

    // 找出最高分的类型
    let maxScore = 0;
    let maxType = '网站开发'; // 默认

    for (const [type, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score;
        maxType = type;
      }
    }

    return maxType;
  }

  /**
   * 提取功能点
   * @param {string} input - 需求描述
   * @returns {Array<string>} - 功能点列表
   */
  extractFeatures(input) {
    const text = input.toLowerCase();
    const features = [];

    for (const [feature, keywords] of Object.entries(CONFIG.FEATURE_KEYWORDS)) {
      for (const keyword of keywords) {
        if (text.includes(keyword.toLowerCase())) {
          if (!features.includes(feature)) {
            features.push(feature);
          }
          break;
        }
      }
    }

    return features;
  }

  /**
   * 检测复杂度
   * @param {string} input - 需求描述
   * @returns {Object} - 复杂度信息
   */
  detectComplexity(input) {
    const text = input.toLowerCase();
    
    const complexKeywords = ['复杂', '定制', '特殊', '对接', '接口', '第三方', '集成', '高级', '自定义'];
    const simpleKeywords = ['简单', '基础', '模板', '快速', '标准', '套用'];
    
    let complexScore = 0;
    for (const kw of complexKeywords) {
      if (text.includes(kw)) complexScore++;
    }
    
    for (const kw of simpleKeywords) {
      if (text.includes(kw)) complexScore--;
    }

    if (complexScore >= 3) return CONFIG.COMPLEXITY.veryComplex;
    if (complexScore >= 1) return CONFIG.COMPLEXITY.complex;
    if (complexScore <= -1) return CONFIG.COMPLEXITY.simple;
    return CONFIG.COMPLEXITY.normal;
  }

  /**
   * 检测紧急度
   * @param {string} input - 需求描述
   * @returns {Object} - 紧急度信息
   */
  detectUrgency(input) {
    const text = input.toLowerCase();
    
    if (text.includes('特急') || text.includes(' asap') || text.includes('今晚') || text.includes('马上') || text.includes('今天')) {
      return CONFIG.URGENCY.veryUrgent;
    }
    if (text.includes('急') || text.includes('加急') || text.includes('尽快') || text.includes('本周') || text.includes('下周')) {
      return CONFIG.URGENCY.urgent;
    }
    return CONFIG.URGENCY.normal;
  }

  /**
   * 生成问题清单
   * @param {string} projectType - 项目类型
   * @param {Array<string>} features - 已识别功能
   * @returns {Array<string>} - 问题列表
   */
  generateQuestions(projectType, features) {
    const questions = [];

    // 通用问题
    questions.push('项目的预期交付时间是什么？');
    questions.push('是否有参考案例或竞品可以分享？');
    questions.push('预算范围大概是多少？');

    // 根据项目类型添加特定问题
    if (projectType === '网站开发') {
      questions.push('大概需要多少个页面？');
      questions.push('是否需要后台管理系统？');
      questions.push('是否需要SEO优化？');
      if (features.includes('支付功能')) {
        questions.push('需要支持哪些支付方式？');
      }
    }

    if (projectType === '小程序') {
      questions.push('您是否有企业资质？（小程序上架需要企业认证）');
      questions.push('是否需要支付功能？');
      if (features.includes('社交互动')) {
        questions.push('是否需要内容审核机制？');
      }
    }

    if (projectType === 'APP开发') {
      questions.push('需要支持哪些平台？（iOS/Android/双端）');
      questions.push('是否需要协助应用商店上架？');
      questions.push('是否需要原生开发还是可以用跨平台方案？');
    }

    if (projectType === '品牌设计') {
      questions.push('您的品牌/公司属于什么行业？');
      questions.push('目标受众是谁？');
      questions.push('设计物料主要应用于哪些场景？（线上/线下/印刷等）');
    }

    if (projectType === '3D展示') {
      questions.push('需要展示的产品/场景是什么？');
      questions.push('是否需要VR/AR功能？');
      questions.push('是否需要用户交互功能？');
    }

    if (projectType === 'H5营销页') {
      questions.push('这个H5页面的主要营销目的是什么？');
      questions.push('是否需要设计分享裂变机制？');
      questions.push('预计的流量规模是多少？');
    }

    if (projectType === 'AI应用') {
      questions.push('有偏好的AI模型吗？（GPT-4/Claude/国内大模型等）');
      questions.push('是否有需要接入的专属知识库或数据？');
      questions.push('对响应速度有什么要求？');
    }

    // 售后问题
    questions.push('项目交付后，是否需要长期的技术维护支持？');

    return questions;
  }

  /**
   * 匹配参考项目
   * @param {string} projectType - 项目类型
   * @param {Array<string>} features - 功能点
   * @returns {Object|null} - 最匹配的参考项目
   */
  matchReferenceProject(projectType, features) {
    const candidates = CONFIG.REFERENCE_PROJECTS.filter(p => p.type === projectType);
    
    if (candidates.length === 0) return null;

    // 计算每个候选项目的匹配分数
    let bestMatch = null;
    let bestScore = 0;

    for (const candidate of candidates) {
      const matchCount = features.filter(f => candidate.features.includes(f)).length;
      const score = matchCount / candidate.features.length;
      
      if (score > bestScore) {
        bestScore = score;
        bestMatch = candidate;
      }
    }

    return bestMatch || candidates[0];
  }
}

// ============================================
// 报价计算器
// ============================================
class PriceCalculator {
  /**
   * 计算工时和报价
   * @param {string} projectType - 项目类型
   * @param {Array<string>} features - 功能点
   * @param {Object} complexity - 复杂度
   * @param {Object} urgency - 紧急度
   * @returns {Object} - 计算结果
   */
  calculate(projectType, features, complexity = CONFIG.COMPLEXITY.normal, urgency = CONFIG.URGENCY.normal) {
    // 基础工时
    const baseHours = CONFIG.BASE_HOURS[projectType] || 80;
    
    // 功能点工时
    let featureHours = 0;
    const featureDetails = [];
    
    for (const feature of features) {
      const hours = CONFIG.FEATURE_HOURS[feature] || 8;
      featureHours += hours;
      featureDetails.push({ feature, hours });
    }

    // 总工时 = 基础工时 + 功能工时（取较大值，避免重复计算）
    let totalHours = Math.max(baseHours, featureHours);
    
    // 应用复杂度系数
    totalHours = Math.round(totalHours * complexity.factor);
    
    // 计算价格
    const hourlyRate = CONFIG.HOURLY_RATE[projectType] || 250;
    let basePrice = totalHours * hourlyRate;
    
    // 应用紧急度加价
    const finalPrice = Math.round(basePrice * urgency.factor);
    
    // 报价区间（±20%）
    const minPrice = Math.round(finalPrice * 0.85 / 100) * 100;
    const maxPrice = Math.round(finalPrice * 1.15 / 100) * 100;
    
    return {
      estimatedHours: totalHours,
      baseHours,
      featureHours,
      featureDetails,
      hourlyRate,
      basePrice,
      complexity: complexity.name,
      complexityFactor: complexity.factor,
      urgency: urgency.name,
      urgencyFactor: urgency.factor,
      finalPrice,
      priceRange: `${minPrice}-${maxPrice}`,
      minPrice,
      maxPrice
    };
  }

  /**
   * 生成时间线预估
   * @param {number} totalHours - 总工时
   * @param {Object} projectType - 项目类型
   * @returns {Object} - 时间线信息
   */
  generateTimeline(totalHours, projectType) {
    // 按每天8小时计算工作日
    const workDays = Math.ceil(totalHours / 8);
    
    // 不同阶段的占比
    let phases;
    
    if (projectType === '品牌设计') {
      phases = {
        '需求沟通': 0.1,
        '方案设计': 0.3,
        '修改调整': 0.25,
        '定稿交付': 0.1
      };
    } else if (projectType === 'H5营销页') {
      phases = {
        '需求沟通': 0.1,
        '设计制作': 0.35,
        '动效开发': 0.25,
        '测试上线': 0.1
      };
    } else if (projectType === 'AI应用') {
      phases = {
        '需求分析': 0.1,
        '架构设计': 0.15,
        '核心开发': 0.35,
        '模型调优': 0.2,
        '测试部署': 0.1
      };
    } else {
      phases = {
        '需求分析': 0.1,
        'UI设计': 0.2,
        '开发实现': 0.4,
        '测试调试': 0.15,
        '部署上线': 0.1
      };
    }

    const timeline = {};
    let cumulativeDays = 0;
    
    for (const [phase, ratio] of Object.entries(phases)) {
      const days = Math.max(1, Math.round(workDays * ratio));
      const startDay = cumulativeDays + 1;
      const endDay = cumulativeDays + days;
      timeline[phase] = {
        days,
        startDay,
        endDay,
        description: this.getPhaseDescription(phase, projectType)
      };
      cumulativeDays = endDay;
    }

    return {
      totalWorkDays: workDays,
      totalCalendarDays: Math.round(workDays * 1.4), // 考虑周末
      phases: timeline,
      milestones: this.generateMilestones(timeline)
    };
  }

  /**
   * 获取阶段描述
   */
  getPhaseDescription(phase, projectType) {
    const descriptions = {
      '需求沟通': '深入了解客户需求，确认项目范围',
      '需求分析': '详细分析功能需求，制定技术方案',
      '方案设计': '提供设计初稿，收集反馈意见',
      'UI设计': '设计界面原型和视觉稿',
      '设计制作': '完成页面设计和素材准备',
      '开发实现': '编写代码，实现各项功能',
      '核心开发': '开发核心业务逻辑和接口',
      '动效开发': '实现页面动画和交互效果',
      '模型调优': '优化AI模型性能和准确率',
      '修改调整': '根据反馈进行修改完善',
      '测试调试': '全面测试，修复问题',
      '测试上线': '完成测试，准备上线部署',
      '部署上线': '部署到生产环境，完成交付',
      '定稿交付': '确认最终方案，交付源文件'
    };
    return descriptions[phase] || phase;
  }

  /**
   * 生成里程碑
   */
  generateMilestones(timeline) {
    const milestones = [];
    const phaseNames = Object.keys(timeline);
    
    // 第一个里程碑：需求确认
    milestones.push({
      name: '需求确认',
      day: timeline[phaseNames[0]].endDay,
      description: '完成需求文档确认'
    });
    
    // 中间里程碑：设计确认/开发完成
    if (phaseNames.length >= 3) {
      const midPhase = phaseNames[Math.floor(phaseNames.length / 2)];
      milestones.push({
        name: '阶段评审',
        day: timeline[midPhase].endDay,
        description: '完成中期评审'
      });
    }
    
    // 最后里程碑：交付
    const lastPhase = phaseNames[phaseNames.length - 1];
    milestones.push({
      name: '项目交付',
      day: timeline[lastPhase].endDay,
      description: '项目完成交付'
    });

    return milestones;
  }
}

// ============================================
// 报告生成器
// ============================================
class ReportGenerator {
  /**
   * 生成评估报告
   * @param {string} clientName - 客户名称
   * @param {string} description - 需求描述
   * @param {Object} analysis - 分析结果
   * @returns {Object} - 报告对象
   */
  generate(clientName, description, analysis) {
    const now = new Date();
    
    return {
      clientName,
      description,
      projectType: analysis.projectType,
      features: analysis.features,
      estimatedHours: analysis.priceResult.estimatedHours,
      priceRange: analysis.priceResult.priceRange,
      minPrice: analysis.priceResult.minPrice,
      maxPrice: analysis.priceResult.maxPrice,
      complexity: analysis.complexity.name,
      urgency: analysis.urgency.name,
      questions: analysis.questions,
      referenceProject: analysis.referenceProject,
      timeline: analysis.timeline,
      createdAt: now.toISOString(),
      status: '待评估'
    };
  }

  /**
   * 格式化为文本报告
   * @param {Object} report - 报告对象
   * @returns {string} - 文本报告
   */
  formatText(report) {
    const lines = [];
    
    lines.push('========================================');
    lines.push('         客户需求评估报告');
    lines.push('========================================');
    lines.push('');
    
    // 基本信息
    lines.push('📋 基本信息');
    lines.push(`  客户名称: ${report.clientName}`);
    lines.push(`  评估时间: ${new Date(report.createdAt).toLocaleString('zh-CN')}`);
    lines.push(`  当前状态: ${report.status}`);
    lines.push('');
    
    // 项目分析
    lines.push('🎯 项目分析');
    lines.push(`  项目类型: ${report.projectType}`);
    lines.push('');
    
    if (report.features.length > 0) {
      lines.push('  关键功能点:');
      for (const f of report.features) {
        lines.push(`    • ${f}`);
      }
    } else {
      lines.push('  关键功能点: （未识别到具体功能）');
    }
    lines.push('');
    
    // 工时与报价
    lines.push('⏱️  工时与报价');
    lines.push(`  预估工时: ${report.estimatedHours} 小时`);
    lines.push(`  复杂度: ${report.complexity}`);
    lines.push(`  紧急度: ${report.urgency}`);
    lines.push(`  报价范围: ¥${report.priceRange}`);
    lines.push('');
    
    // 时间线
    if (report.timeline) {
      lines.push('📅 项目时间线');
      lines.push(`  预估工期: ${report.timeline.totalWorkDays} 工作日（约 ${report.timeline.totalCalendarDays} 自然日）`);
      lines.push('');
      lines.push('  阶段安排:');
      for (const [phase, info] of Object.entries(report.timeline.phases)) {
        lines.push(`    • ${phase}: 第${info.startDay}-${info.endDay}天 (${info.days}天)`);
      }
      lines.push('');
      lines.push('  关键里程碑:');
      for (const m of report.timeline.milestones) {
        lines.push(`    ✓ 第${m.day}天: ${m.name} - ${m.description}`);
      }
      lines.push('');
    }
    
    // 待确认问题
    lines.push('❓ 待确认问题');
    for (let i = 0; i < report.questions.length; i++) {
      lines.push(`  ${i + 1}. ${report.questions[i]}`);
    }
    lines.push('');
    
    // 参考依据
    if (report.referenceProject) {
      lines.push('📊 参考依据');
      lines.push(`  匹配历史项目: ${report.referenceProject.type}`);
      lines.push(`  功能特点: ${report.referenceProject.features.join(', ')}`);
      lines.push(`  参考工时: ${report.referenceProject.hours}h`);
      lines.push(`  参考报价: ¥${report.referenceProject.price}`);
      lines.push('');
    }
    
    lines.push('========================================');
    
    return lines.join('\n');
  }

  /**
   * 生成Markdown报告
   * @param {Object} report - 报告对象
   * @returns {string} - Markdown内容
   */
  formatMarkdown(report) {
    const lines = [];
    
    lines.push(`# 客户需求评估报告`);
    lines.push('');
    lines.push(`**客户名称**: ${report.clientName}`);
    lines.push('');
    lines.push(`**评估时间**: ${new Date(report.createdAt).toLocaleString('zh-CN')}`);
    lines.push('');
    lines.push(`**当前状态**: ${report.status}`);
    lines.push('');
    
    lines.push('## 项目分析');
    lines.push('');
    lines.push(`**项目类型**: ${report.projectType}`);
    lines.push('');
    
    if (report.features.length > 0) {
      lines.push('**关键功能点**:');
      lines.push('');
      for (const f of report.features) {
        lines.push(`- ${f}`);
      }
    }
    lines.push('');
    
    lines.push('## 工时与报价');
    lines.push('');
    lines.push(`| 项目 | 数值 |`);
    lines.push(`|------|------|`);
    lines.push(`| 预估工时 | ${report.estimatedHours} 小时 |`);
    lines.push(`| 复杂度 | ${report.complexity} |`);
    lines.push(`| 紧急度 | ${report.urgency} |`);
    lines.push(`| 报价范围 | ¥${report.priceRange} |`);
    lines.push('');
    
    if (report.timeline) {
      lines.push('## 项目时间线');
      lines.push('');
      lines.push(`**预估工期**: ${report.timeline.totalWorkDays} 工作日（约 ${report.timeline.totalCalendarDays} 自然日）`);
      lines.push('');
      lines.push('### 阶段安排');
      lines.push('');
      lines.push(`| 阶段 | 时间 | 天数 | 描述 |`);
      lines.push(`|------|------|------|------|`);
      for (const [phase, info] of Object.entries(report.timeline.phases)) {
        lines.push(`| ${phase} | 第${info.startDay}-${info.endDay}天 | ${info.days}天 | ${info.description} |`);
      }
      lines.push('');
      lines.push('### 关键里程碑');
      lines.push('');
      for (const m of report.timeline.milestones) {
        lines.push(`- **第${m.day}天**: ${m.name} - ${m.description}`);
      }
      lines.push('');
    }
    
    lines.push('## 待确认问题');
    lines.push('');
    for (let i = 0; i < report.questions.length; i++) {
      lines.push(`${i + 1}. ${report.questions[i]}`);
    }
    lines.push('');
    
    if (report.referenceProject) {
      lines.push('## 参考依据');
      lines.push('');
      lines.push(`- **匹配项目**: ${report.referenceProject.type}`);
      lines.push(`- **功能特点**: ${report.referenceProject.features.join(', ')}`);
      lines.push(`- **参考工时**: ${report.referenceProject.hours}h`);
      lines.push(`- **参考报价**: ¥${report.referenceProject.price}`);
    }
    
    return lines.join('\n');
  }
}

// ============================================
// 主评估器
// ============================================
class ClientEvaluator {
  constructor() {
    this.parser = new RequirementParser();
    this.calculator = new PriceCalculator();
    this.generator = new ReportGenerator();
  }

  /**
   * 评估单个需求
   * @param {string} clientName - 客户名称
   * @param {string} description - 需求描述
   * @returns {Object} - 评估报告
   */
  async evaluate(clientName, description) {
    // 1. 项目类型识别
    const projectType = this.parser.detectType(description);
    
    // 2. 功能点提取
    const features = this.parser.extractFeatures(description);
    
    // 3. 复杂度和紧急度检测
    const complexity = this.parser.detectComplexity(description);
    const urgency = this.parser.detectUrgency(description);
    
    // 4. 计算报价和工时
    const priceResult = this.calculator.calculate(projectType, features, complexity, urgency);
    
    // 5. 生成时间线
    const timeline = this.calculator.generateTimeline(priceResult.estimatedHours, projectType);
    
    // 6. 匹配参考项目
    const referenceProject = this.parser.matchReferenceProject(projectType, features);
    
    // 7. 生成问题清单
    const questions = this.parser.generateQuestions(projectType, features);
    
    // 8. 生成报告
    const report = this.generator.generate(clientName, description, {
      projectType,
      features,
      complexity,
      urgency,
      priceResult,
      timeline,
      referenceProject,
      questions
    });

    return report;
  }

  /**
   * 批量评估
   * @param {Array} items - 客户需求列表
   * @returns {Array} - 评估报告列表
   */
  async batchEvaluate(items) {
    const reports = [];
    for (const item of items) {
      const report = await this.evaluate(item.clientName, item.description);
      reports.push(report);
    }
    return reports;
  }
}

// ============================================
// 命令行接口
// ============================================
async function main() {
  const args = process.argv.slice(2);
  
  // 帮助
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
客户需求快速评估器 v2.0

用法:
  node evaluator.js <客户名称> <需求描述>    评估客户需求
  node evaluator.js --test                   运行测试
  node evaluator.js --help                   显示帮助

示例:
  node evaluator.js "ABC科技" "需要一个企业官网，要有后台管理"
  node evaluator.js "XYZ零售" "想要一个电商小程序，包含购物车和支付功能"
`);
    return;
  }

  // 测试模式
  if (args.includes('--test')) {
    require('../test/run-tests');
    return;
  }

  // 正常评估
  if (args.length < 2) {
    console.log('请提供客户名称和需求描述');
    console.log('用法: node evaluator.js <客户名称> <需求描述>');
    process.exit(1);
  }

  const clientName = args[0];
  const description = args.slice(1).join(' ');
  
  const evaluator = new ClientEvaluator();
  const report = await evaluator.evaluate(clientName, description);
  
  console.log(new ReportGenerator().formatText(report));
}

// 导出模块
module.exports = {
  ClientEvaluator,
  RequirementParser,
  PriceCalculator,
  ReportGenerator,
  CONFIG
};

// 如果是直接运行
if (require.main === module) {
  main().catch(console.error);
}
