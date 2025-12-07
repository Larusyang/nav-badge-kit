产品设计方案
1. 产品初始化与配置管理
1.1 用户初始化时的操作流程

用户通过 npm install 安装你的包。

在用户首次使用时，自动创建一个配置文件和文件夹来存储所有预设的外链配置数据。

实现步骤：

在用户安装 npm 包后，自动生成一个配置文件夹，例如 src/config/featuredLinks/。

配置文件可以是 JSON 格式，存放所有网站的外链配置。

示例：

通过 npm 包初始化后，创建以下文件夹和配置文件结构：

my-project/
├── node_modules/
├── src/
│   ├── config/
│   │   └── featuredLinks/
│   │       └── badgesConfig.json    # 存储所有预设的外链网站配置
│   ├── components/
│   │   └── FeaturedOn.js           # 展示 Featured On 模块的组件
├── package.json
└── tailwind.config.js


badgesConfig.json 文件：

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
  },
  "example2": {
    "href": "https://example2.com",
    "imgSrc": "https://example2.com/logo.png",
    "alt": "Example 2",
    "title": "Featured on Example 2",
    "width": "150px",
    "height": "50px",
    "target": "_blank",
    "customClass": "hover:scale-105 transition-transform"
  }
}

1.2 自动生成文件夹

你可以通过在包初始化时使用 fs 模块（Node.js 文件系统）来自动创建文件夹和配置文件。用户不需要手动操作文件夹和文件。

const fs = require('fs');
const path = require('path');

const configDir = path.join(__dirname, 'src/config/featuredLinks');
const configFile = path.join(configDir, 'badgesConfig.json');

if (!fs.existsSync(configDir)) {
  fs.mkdirSync(configDir, { recursive: true });
}

if (!fs.existsSync(configFile)) {
  const defaultConfig = {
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
  };

  fs.writeFileSync(configFile, JSON.stringify(defaultConfig, null, 2));
}

2. 使用 FeaturedOn 组件渲染外链
2.1 功能说明

用户通过传入网站名称（如 example1）作为参数来展示相应的外链。

FeaturedOn 组件会根据所传入的名称去配置文件中查找对应的外链数据，并渲染。

2.2 FeaturedOn.js 组件

在用户页面中，使用该组件时可以传入网站名（如 example1）来动态展示对应外链。

// src/components/FeaturedOn.js
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import featuredLinks from '../config/featuredLinks/badgesConfig.json';

const FeaturedOn = ({ siteName, customClass }) => {
  const [badgeData, setBadgeData] = useState(null);

  useEffect(() => {
    if (featuredLinks[siteName]) {
      setBadgeData(featuredLinks[siteName]);
    } else {
      console.error('Invalid site name provided.');
    }
  }, [siteName]);

  if (!badgeData) {
    return <p>Loading...</p>;  // 或者展示错误提示
  }

  return (
    <a href={badgeData.href} target={badgeData.target} className={`${customClass}`}>
      <img
        src={badgeData.imgSrc}
        alt={badgeData.alt}
        style={{ width: badgeData.width, height: badgeData.height }}
        className="rounded-lg"
      />
      <span className="block text-center mt-2">{badgeData.title}</span>
    </a>
  );
};

FeaturedOn.propTypes = {
  siteName: PropTypes.string.isRequired,
  customClass: PropTypes.string
};

FeaturedOn.defaultProps = {
  customClass: "hover:scale-105 transition-transform"
};

export default FeaturedOn;

2.3 渲染 FeaturedOn 组件

用户可以通过传入网站名来展示对应的外链。

// pages/index.js
import React from 'react';
import FeaturedOn from 'nav-badge-kit/src/components/FeaturedOn';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-semibold mb-8">我的网站</h1>
      <div className="featured-on-section">
        <h2 className="text-lg font-semibold mb-4">Featured On:</h2>
        <FeaturedOn siteName="example1" customClass="p-4 bg-gray-200 rounded-lg" />
        <FeaturedOn siteName="example2" customClass="p-4 bg-gray-200 rounded-lg mt-4" />
      </div>
    </div>
  );
};

export default Home;


展示效果：用户通过传入 siteName="example1" 来渲染对应的外链信息，customClass 用来传递 Tailwind 类名以支持样式自定义。

3. 自定义样式与响应式支持
3.1 默认样式

你可以为外链提供一组默认的 Tailwind 样式，确保外链在不同屏幕尺寸上都能良好显示。

/* src/styles/FeaturedOn.module.css */
.featured-on {
  @apply block text-center;
  @apply hover:scale-105 transition-transform;
}


用户可以选择覆盖这些默认样式，或者通过传入 customClass 参数自定义样式。

3.2 响应式设计

通过 Tailwind CSS 类来实现响应式设计，确保在手机、平板和桌面上都有良好的展示效果。

/* src/styles/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

.featured-on-section {
  @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4;
}

4. 功能扩展

动态更新配置文件：虽然 JSON 配置文件的方式非常简单，但可以考虑未来提供 CLI 工具，让用户能够通过命令行动态更新 badgesConfig.json，而不需要手动编辑。


总结

这个方案通过以下方式实现了你的需求：

初始化时自动生成配置文件：用户只需安装 npm 包，配置文件和文件夹会自动创建，方便管理和维护外链数据。

用户通过网站名传参：用户只需要传入网站名（例如 example1），即可展示对应的外链，简化了集成过程。

样式自定义：默认样式和 Tailwind CSS 支持，用户可以根据需求轻松调整外链模块的外观。

这种方式提供了灵活性，既可以满足静态数据管理的需求，也能通过动态配置和样式自定义满足不同用户的需求。

ChatGPT 也可能会犯错。请核查重要信息。