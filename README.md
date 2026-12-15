# 🎮 Game Asset MCP

一个基于 TypeScript 和 Model Context Protocol（MCP）开发的本地游戏素材服务，为 AI Agent 提供游戏素材检索和图片获取能力。

## 项目简介

本项目旨在帮助 AI Agent 在生成小游戏时获取真实的游戏素材，减少从零绘制游戏素材的工作量。

目前已成功接入 VibeCoding Agent，并完成基于 MCP 素材的像素风小游戏生成测试。

##核心功能

* 本地游戏素材库管理
* 支持名称、分类和标签检索
* 根据素材 ID 获取 PNG 图片
* 通过 MCP STDIO 协议与客户端通信
* 支持 MCP Inspector 独立调试
* 支持与小游戏生成 Agent 集成

## 技术栈

* Node.js
* TypeScript
* MCP TypeScript SDK v2
* Zod
* JSON
* MCP Inspector

## MCP Tools

工具名称	输入参数	功能
search_assets	keyword: string	搜索游戏素材
get_asset	id: number	获取指定 PNG 图片

## 安装依赖

npm install

## 启动服务

npx tsx src/index.ts

## 使用 MCP Inspector 测试

npx @modelcontextprotocol/inspector -- node --import tsx src/index.ts

Windows PowerShell 用户可以使用 npm.cmd 和 npx.cmd 执行上述命令。

## Agent 接入

客户端通过 STDIO 方式启动本项目，并使用 MCP 协议发现和调用工具。

在 VibeCoding Agent 的接入版本中，可通过 GAME_ASSET_MCP_PATH 环境变量配置本项目所在目录。

## 应用示例

AI Agent 搜索粉色像素角色，调用图片获取工具，将图片保存至游戏目录，并生成一款使用真实素材的像素风障碍躲避小游戏。

## 素材来源

* 作者：Kenney
* 素材包：Pixel Platformer
* 来源：https://kenney.nl/assets/pixel-platformer
* 素材授权：CC0 1.0 Universal

## 后续开发计划

* 扩充角色、道具和场景素材
* 支持游戏音效
* 完善素材分类与检索
* 优化 MCP 连接管理
* 完善异常处理和自动化测试