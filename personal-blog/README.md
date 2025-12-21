# 个人博客

一个精美的个人博客网站，包含博客、壁纸、Live2D板娘等功能。

## 功能特点

- 📝 **博客功能**：支持博客文章列表、分类筛选、搜索和评论功能
- 🖼️ **壁纸功能**：精选壁纸展示、分类筛选、预览和下载
- 🎨 **Live2D板娘**：交互式Live2D角色，支持鼠标跟随和点击交互
- 🌓 **主题切换**：支持浅色/深色主题切换，自动适应系统偏好
- 📱 **响应式设计**：适配移动端和桌面端
- ⚡ **性能优化**：代码简洁，加载快速
- 🚀 **易于部署**：支持GitHub Pages一键部署

## 技术栈

- **前端**：HTML5 + CSS3 + JavaScript
- **UI框架**：Tailwind CSS
- **图标库**：Font Awesome
- **其他**：Live2D SDK（可选）

## 项目结构

```
personal-blog/
├── css/                 # 样式文件
├── js/                  # JavaScript文件
├── images/              # 图片资源
│   ├── wallpapers/      # 壁纸图片
│   └── blog/            # 博客图片
├── blogs/               # 博客文章（Markdown格式）
├── live2d/              # Live2D模型文件
├── index.html           # 首页
├── blog.html            # 博客列表页
├── blog-detail.html     # 博客详情页
├── wallpaper.html       # 壁纸页
├── about.html           # 关于页
├── 404.html             # 404页面
└── README.md            # 项目说明
```

## 快速开始

### 本地开发

1. 克隆项目：
   ```bash
   git clone https://github.com/yourusername/personal-blog.git
   ```

2. 进入项目目录：
   ```bash
   cd personal-blog
   ```

3. 使用本地服务器打开项目：
   ```bash
   # 使用Python
   python -m http.server 8000
   
   # 使用Node.js
   npx serve .
   
   # 使用PHP
   php -S localhost:8000
   ```

4. 在浏览器中访问：
   ```
   http://localhost:8000
   ```

### 部署到GitHub Pages

1. 将项目推送到GitHub仓库

2. 在GitHub仓库设置中，开启GitHub Pages功能，选择main分支

3. 等待自动部署完成，访问博客网址：
   ```
   https://yourusername.github.io/personal-blog
   ```

## 自定义配置

### 主题配置

- 修改`tailwind.config.js`文件可以自定义主题颜色和样式
- 修改`css/style.css`文件可以添加自定义样式

### 内容管理

- 在`blogs/`目录下添加Markdown格式的博客文章
- 在`images/wallpapers/`目录下添加壁纸图片
- 在`live2d/`目录下添加Live2D模型文件

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request！

## 致谢

- [Tailwind CSS](https://tailwindcss.com/)
- [Font Awesome](https://fontawesome.com/)
- [Live2D](https://www.live2d.com/)
