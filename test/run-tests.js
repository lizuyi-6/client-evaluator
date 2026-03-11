#!/usr/bin/env node
/**
 * 客户需求快速评估器 - 测试脚本
 */

const { ClientEvaluator, RequirementParser, PriceCalculator, ReportGenerator, CONFIG } = require('../src/evaluator');

// 颜色输出
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function pass(msg) {
  console.log(`${colors.green}  ✅ ${msg}${colors.reset}`);
}

function fail(msg) {
  console.log(`${colors.red}  ❌ ${msg}${colors.reset}`);
}

function info(msg) {
  console.log(`${colors.blue}  ℹ️  ${msg}${colors.reset}`);
}

async function runTests() {
  console.log('🧪 运行单元测试...\n');
  
  const parser = new RequirementParser();
  const calc = new PriceCalculator();
  const evaluator = new ClientEvaluator();
  const generator = new ReportGenerator();
  
  let passed = 0;
  let failed = 0;
  
  // ============================================
  // 测试1: 项目类型识别
  // ============================================
  console.log(`${colors.yellow}测试1: 项目类型识别${colors.reset}`);
  
  const typeTestCases = [
    { input: '需要一个企业官网', expected: '网站开发' },
    { input: '想要一个微信小程序商城', expected: '小程序' },
    { input: '需要设计logo和名片', expected: '品牌设计' },
    { input: '要做3D产品展示', expected: '3D展示' },
    { input: '开发一个iOS APP', expected: 'APP开发' },
    { input: '需要一个H5营销活动页面', expected: 'H5营销页' },
    { input: '想要一个AI智能客服系统', expected: 'AI应用' }
  ];
  
  for (const tc of typeTestCases) {
    const result = parser.detectType(tc.input);
    if (result === tc.expected) {
      pass(`"${tc.input}" → ${result}`);
      passed++;
    } else {
      fail(`"${tc.input}" → ${result} (期望: ${tc.expected})`);
      failed++;
    }
  }
  
  // ============================================
  // 测试2: 功能点提取
  // ============================================
  console.log(`\n${colors.yellow}测试2: 功能点提取${colors.reset}`);
  
  const desc = '需要用户登录、微信支付、订单管理、数据统计功能';
  const features = parser.extractFeatures(desc);
  info(`输入: "${desc}"`);
  info(`提取功能: ${features.join(', ')}`);
  
  if (features.includes('用户系统') && features.includes('支付功能') && features.includes('订单管理')) {
    pass('功能点提取正常');
    passed++;
  } else {
    fail('功能点提取异常');
    failed++;
  }
  
  // ============================================
  // 测试3: 报价计算
  // ============================================
  console.log(`\n${colors.yellow}测试3: 报价计算${colors.reset}`);
  
  const priceResult = calc.calculate('小程序', ['支付功能', '用户系统', '订单管理']);
  info(`项目类型: 小程序`);
  info(`功能点: 支付功能, 用户系统, 订单管理`);
  info(`预估工时: ${priceResult.estimatedHours}小时`);
  info(`报价范围: ¥${priceResult.priceRange}`);
  
  if (priceResult.estimatedHours > 0 && priceResult.priceRange.includes('-')) {
    pass('报价计算正常');
    passed++;
  } else {
    fail('报价计算异常');
    failed++;
  }
  
  // ============================================
  // 测试4: 复杂度系数
  // ============================================
  console.log(`\n${colors.yellow}测试4: 复杂度系数${colors.reset}`);
  
  const simpleResult = calc.calculate('网站开发', ['用户系统'], CONFIG.COMPLEXITY.simple, CONFIG.URGENCY.normal);
  const complexResult = calc.calculate('网站开发', ['用户系统'], CONFIG.COMPLEXITY.complex, CONFIG.URGENCY.normal);
  
  info(`简单项目工时: ${simpleResult.estimatedHours}h, 价格: ¥${simpleResult.finalPrice}`);
  info(`复杂项目工时: ${complexResult.estimatedHours}h, 价格: ¥${complexResult.finalPrice}`);
  
  if (complexResult.estimatedHours > simpleResult.estimatedHours && complexResult.finalPrice > simpleResult.finalPrice) {
    pass('复杂度系数正常生效');
    passed++;
  } else {
    fail('复杂度系数异常');
    failed++;
  }
  
  // ============================================
  // 测试5: 紧急度加价
  // ============================================
  console.log(`\n${colors.yellow}测试5: 紧急度加价${colors.reset}`);
  
  const normalResult = calc.calculate('小程序', ['用户系统'], CONFIG.COMPLEXITY.normal, CONFIG.URGENCY.normal);
  const urgentResult = calc.calculate('小程序', ['用户系统'], CONFIG.COMPLEXITY.normal, CONFIG.URGENCY.urgent);
  const veryUrgentResult = calc.calculate('小程序', ['用户系统'], CONFIG.COMPLEXITY.normal, CONFIG.URGENCY.veryUrgent);
  
  info(`正常: ¥${normalResult.finalPrice}`);
  info(`加急: ¥${urgentResult.finalPrice} (x${CONFIG.URGENCY.urgent.factor})`);
  info(`特急: ¥${veryUrgentResult.finalPrice} (x${CONFIG.URGENCY.veryUrgent.factor})`);
  
  if (urgentResult.finalPrice > normalResult.finalPrice && veryUrgentResult.finalPrice > urgentResult.finalPrice) {
    pass('紧急度加价正常生效');
    passed++;
  } else {
    fail('紧急度加价异常');
    failed++;
  }
  
  // ============================================
  // 测试6: 时间线生成
  // ============================================
  console.log(`\n${colors.yellow}测试6: 时间线生成${colors.reset}`);
  
  const timeline = calc.generateTimeline(120, '网站开发');
  info(`总工时: 120小时`);
  info(`工作日: ${timeline.totalWorkDays}天`);
  info(`自然日: ${timeline.totalCalendarDays}天`);
  info(`阶段数: ${Object.keys(timeline.phases).length}`);
  info(`里程碑数: ${timeline.milestones.length}`);
  
  if (timeline.totalWorkDays > 0 && timeline.totalCalendarDays >= timeline.totalWorkDays) {
    pass('时间线生成正常');
    passed++;
  } else {
    fail('时间线生成异常');
    failed++;
  }
  
  // ============================================
  // 测试7: 完整评估流程
  // ============================================
  console.log(`\n${colors.yellow}测试7: 完整评估流程${colors.reset}`);
  
  const report = await evaluator.evaluate('测试客户', '需要一个电商网站，包含商品展示、购物车、支付功能');
  info(`客户: ${report.clientName}`);
  info(`类型: ${report.projectType}`);
  info(`功能: ${report.features.join(', ')}`);
  info(`工时: ${report.estimatedHours}`);
  info(`报价: ¥${report.priceRange}`);
  info(`问题数: ${report.questions.length}`);
  
  if (report.projectType && report.estimatedHours && report.questions.length > 0 && report.timeline) {
    pass('完整评估流程正常');
    passed++;
  } else {
    fail('完整评估流程异常');
    failed++;
  }
  
  // ============================================
  // 测试8: 问题生成
  // ============================================
  console.log(`\n${colors.yellow}测试8: 问题生成${colors.reset}`);
  
  const questions = parser.generateQuestions('小程序', ['支付功能']);
  info(`生成问题数: ${questions.length}`);
  if (questions.length > 0) {
    info(`示例问题: ${questions[0]}`);
  }
  
  if (questions.length >= 3) {
    pass('问题生成正常');
    passed++;
  } else {
    fail('问题生成异常');
    failed++;
  }
  
  // ============================================
  // 测试9: H5营销页评估
  // ============================================
  console.log(`\n${colors.yellow}测试9: H5营销页评估${colors.reset}`);
  
  const h5Report = await evaluator.evaluate('营销客户', '需要一个H5营销活动页面，要有动画效果、抽奖游戏、分享裂变功能');
  info(`类型: ${h5Report.projectType}`);
  info(`功能: ${h5Report.features.join(', ')}`);
  info(`工时: ${h5Report.estimatedHours}小时`);
  info(`报价: ¥${h5Report.priceRange}`);
  
  if (h5Report.projectType === 'H5营销页' && h5Report.features.length >= 2) {
    pass('H5营销页评估正常');
    passed++;
  } else {
    fail(`H5营销页评估异常 (类型: ${h5Report.projectType})`);
    failed++;
  }
  
  // ============================================
  // 测试10: AI应用评估
  // ============================================
  console.log(`\n${colors.yellow}测试10: AI应用评估${colors.reset}`);
  
  const aiReport = await evaluator.evaluate('AI客户', '需要一个智能客服系统，接入GPT-4大模型，有知识库检索功能');
  info(`类型: ${aiReport.projectType}`);
  info(`功能: ${aiReport.features.join(', ')}`);
  info(`工时: ${aiReport.estimatedHours}小时`);
  info(`报价: ¥${aiReport.priceRange}`);
  
  if (aiReport.projectType === 'AI应用' && aiReport.features.length >= 1) {
    pass('AI应用评估正常');
    passed++;
  } else {
    fail(`AI应用评估异常 (类型: ${aiReport.projectType})`);
    failed++;
  }
  
  // ============================================
  // 测试11: 参考项目匹配
  // ============================================
  console.log(`\n${colors.yellow}测试11: 参考项目匹配${colors.reset}`);
  
  const refProject = parser.matchReferenceProject('小程序', ['微信登录', '商品管理', '购物车', '支付功能']);
  if (refProject) {
    info(`匹配项目: ${refProject.type}`);
    info(`功能: ${refProject.features.join(', ')}`);
    info(`工时: ${refProject.hours}h`);
    info(`报价: ¥${refProject.price}`);
    pass('参考项目匹配正常');
    passed++;
  } else {
    fail('参考项目匹配异常');
    failed++;
  }
  
  // ============================================
  // 测试12: 报告格式化
  // ============================================
  console.log(`\n${colors.yellow}测试12: 报告格式化${colors.reset}`);
  
  const textReport = generator.formatText(report);
  const mdReport = generator.formatMarkdown(report);
  
  if (textReport.includes('客户需求评估报告') && mdReport.includes('# 客户需求评估报告')) {
    pass('报告格式化正常');
    passed++;
  } else {
    fail('报告格式化异常');
    failed++;
  }
  
  // ============================================
  // 总结
  // ============================================
  console.log('\n' + '='.repeat(50));
  console.log(`${colors.green}测试结果: ${passed} 通过${colors.reset}`);
  if (failed > 0) {
    console.log(`${colors.red}          ${failed} 失败${colors.reset}`);
  }
  console.log('='.repeat(50));
  
  return failed === 0;
}

// 运行测试
runTests().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  console.error('测试出错:', err);
  process.exit(1);
});
