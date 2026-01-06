#!/bin/bash
# Vue项目运行脚本

echo "🚀 街角的暖光 Vue.js版本启动脚本"
echo "=================================="

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未检测到Node.js，请先安装Node.js"
    echo "下载链接: https://nodejs.org/"
    exit 1
fi

# 检查npm是否可用
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: npm未安装"
    exit 1
fi

echo "✅ Node.js版本: $(node --version)"
echo "✅ npm版本: $(npm --version)"
echo ""

# 进入项目目录
cd "c:\Users\22129\Desktop\demo1\cafe-vue"

echo "📦 安装项目依赖..."
npm install

echo ""
echo "🔧 编译项目中..."
echo ""

# 启动开发服务器
echo "🌐 启动开发服务器..."
echo "访问地址: http://localhost:8080"
echo "按 Ctrl+C 停止服务器"
echo ""

npm run serve