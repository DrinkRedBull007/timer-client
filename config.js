// 环境配置
const CONFIG = {
  // 开发环境
  development: {
    SERVER_URL: 'http://localhost:3000',
    ENABLE_DEBUG: true
  },
  // 生产环境（部署后修改为你的服务器地址）
  production: {
    // 默认使用当前域名（如果前后端同域）
    // 或者指定你的 Render/Railway 服务器地址：
    // SERVER_URL: 'https://timer-server-xxx.onrender.com'
    SERVER_URL: window.location.origin.includes('github.io') 
      ? 'https://timer-server-demo.onrender.com'  // 修改为你的实际地址
      : window.location.origin,
    ENABLE_DEBUG: false
  }
};

// 自动检测环境
const ENV = window.location.hostname === 'localhost' || 
            window.location.hostname === '127.0.0.1' 
            ? 'development' 
            : 'production';

// 导出配置
window.TIMER_CONFIG = CONFIG[ENV];
window.TIMER_ENV = ENV;

console.log(`[配置] 当前环境: ${ENV}`, window.TIMER_CONFIG);
