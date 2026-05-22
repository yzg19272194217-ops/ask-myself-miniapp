# 问问自己

一个基于微信小程序开发的自我提问与记录工具，内置 500 个适合书写和思考的问题，支持随机抽题、分类浏览、收藏问题、写下回答和历史记录查看。

## 功能特点

- 随机展示问题
- 按分类浏览问题库
- 收藏喜欢的问题
- 写下自己的回答
- 本地保存历史记录
- 删除单条记录
- 清空全部记录
- 无需登录，无需后端，数据保存在本地

## 问题分类

目前内置 500 个问题，分为 4 类：

- 情感关系
- 自我成长
- 生活回忆
- 想象遗憾

## 技术栈

- 微信小程序原生开发
- TypeScript
- WXML
- WXSS
- 本地缓存 wx.setStorageSync / wx.getStorageSync

## 页面结构

```text
miniprogram/
├── pages/
│   ├── index/      首页随机问题
│   ├── question/   问题库
│   ├── favorite/   收藏
│   ├── answer/     写回答
│   └── history/    历史记录
├── utils/
│   └── questions.ts
├── app.json
├── app.ts
└── app.wxss