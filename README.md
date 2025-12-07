# nav-badge-kit

React 组件库，用来快速渲染「Featured On」外链徽章。安装时会自动在你的项目中生成默认配置文件，直接通过 `siteName` 即可渲染对应徽章。

## 快速开始

1. 安装
   ```bash
   npm install nav-badge-kit
   ```
2. 安装完成后会自动在你的项目中生成 `src/config/featuredLinks/badgesConfig.json`，方便你直接修改或新增站点。
3. 在页面中引用组件：
   ```jsx
   import React from 'react';
   import { FeaturedOn } from 'nav-badge-kit';
   import 'nav-badge-kit/src/styles/featuredOn.css';

   const Home = () => (
     <div className="featured-on-section">
       <FeaturedOn siteName="example1" />
       <FeaturedOn siteName="example2" customClass="p-4 bg-gray-200 rounded-lg" />
     </div>
   );

   export default Home;
   ```

## 配置文件

- 自动生成位置：`src/config/featuredLinks/badgesConfig.json`
- 默认示例：
  ```json
  {
    "example1": {
      "href": "https://example1.com",
      "imgSrc": "https://example1.com/logo.png",
      "alt": "Example 1",
      "title": "Featured on Example 1",
      "width": "150px",
      "height": "50px",
      "target": "_blank",
      "customClass": "hover:scale-105 transition-transform"
    }
  }
  ```
- 你可以在文件里添加/修改站点，`siteName` 对应对象的 key。

## 组件 API

- `siteName` (必填): 配置中的站点 key。
- `customClass` (可选): 追加到徽章上的 class，默认 `hover:scale-105 transition-transform`。
- `config` (可选): 传入自定义配置对象，若不传则使用内置/自动生成的配置。

组件会在找不到对应站点时显示提示文本。

## 样式

- 内置基础样式文件：`nav-badge-kit/src/styles/featuredOn.css`，提供居中、圆角、悬浮放大等效果。
- 如果项目使用 Tailwind，可直接在 `customClass` 里写 Tailwind 类名；未使用 Tailwind 时也能依赖内置 CSS 正常显示。

## 手动生成配置（可选）

若需要在脚本里重新生成默认配置，可调用：
```js
import { ensureBadgesConfig } from 'nav-badge-kit';

ensureBadgesConfig(); // 会在当前工作目录下创建/保留默认配置
```

## 工作原理

- `postinstall` 钩子会使用 `INIT_CWD` 定位到运行 `npm install` 的项目根目录，自动创建 `src/config/featuredLinks/badgesConfig.json`（若不存在）。
- 组件默认读取包内配置；如果你在项目里修改了自动生成的配置，可直接导入该 JSON 并通过 `config` prop 传入以覆盖。
