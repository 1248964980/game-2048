// server/middleware/trailing-slash.ts
export default defineEventHandler((event) => {
    const path = event.path;
    
    // 排除静态资源、API 路由、根路径和已带斜杠的路径
    const shouldSkip = 
      // 根路径直接放行（/ 本身已有斜杠）
      path === '/' ||
      // 路径末尾已有斜杠
      path.endsWith('/') ||
      // 排除静态资源（可根据你的实际静态资源后缀扩展）
      /\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$/.test(path) ||
      // 排除 API 路由（如果有）
      path.startsWith('/api/');
  
    if (!shouldSkip) {
      // 构建带尾部斜杠的新 URL
      const newPath = `${path}/`;
      // 获取查询参数（保留原有的 query 参数）
      const query = getQuery(event);
      const queryString = new URLSearchParams(query as Record<string, string>).toString();
      const fullUrl = `${newPath}${queryString ? `?${queryString}` : ''}`;
      
      // 301 永久重定向（SEO 友好）
      return sendRedirect(event, fullUrl, 301);
    }
  });