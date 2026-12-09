---
title: 文档知识库
description: 文档向量知识库的构建、检索与评估笔记
---

# 文档知识库

记录把文档采集、解析、切分、向量化和检索串联成可运行知识库的过程。

## 项目目标

建立一条可增量更新的文档知识库流水线，保留原文来源、版本和访问权限，并支持带引用的检索与问答。

## 架构：四个阶段，一条分叉

```text
一、数据模型与入口
  document     文档模型：一份文档由哪五层信息构成，哪些必须留
    → ingestion    采集与准入：先建账（身份 / 版本 / 主本 / 权限），再拆解

二、入库流水线
  parsing      文档解析：结构树 + 三套坐标系，锚点在这里定，也在这里丢
    → cleaning     清洗：规范化与样本剔除，约束是删完之后还能定位
        ├─ 微观：chunking      切分：检索单元（child）与生成单元（parent）
        └─ 宏观：doc-card      文档卡片：文档级索引（身份 / 范围 / 目录树）
              ↓ 两路在存储层汇合

三、索引与存储
  embedding    向量化与混合索引：稠密 / 稀疏 / 精确三路，版本在写入那一刻冻结

四、在线服务与闭环
  retrieval        检索、重排与组装：产出的是证据集，不是 top-k
    → agent-interface  Agent 接口：把检索做成工具，而不是答案
      → evaluation       效果评估：分层指标、失败归因与发布门禁
```

分叉点值得单独看清：切分和文档卡片**不是前后两步，而是同一份清洗产物的两个下游**——一个处理片段（微观），一个处理整份文件（宏观）。先做哪个都不会错，但知道它们并列，才不会误以为「切完块之后才轮到卡片」。

## 每个阶段定什么

| 阶段 | 这一环定下的东西 | 出错的代价 | 在哪一篇 |
| --- | --- | --- | --- |
| 模型 | 保留清单、字段契约、三层检索单元 | 信息边界定错，后面全部受限 | [文档模型](/projects/knowledge-base/document) |
| 入口 | 准入分类、`doc_id` 与版本线、主本、ACL | 身份建错不可补，越权窗口也无法追认 | [采集与准入](/projects/knowledge-base/ingestion) |
| 编译 | 锚点、偏移、边界、上下文指针、卡片 | 定位一次性，切分错则检索上限已定 | [解析](/projects/knowledge-base/parsing)、[清洗](/projects/knowledge-base/cleaning)、[切分](/projects/knowledge-base/chunking)、[文档卡片](/projects/knowledge-base/doc-card) |
| 索引 | 相似性标准、度量、索引结构、写入幂等 | 向量坏了不报错，只会「慢慢变不准」 | [向量化](/projects/knowledge-base/embedding) |
| 服务 | 证据集形状、重排、预算、引用编号 | 引用真实但结论错，最难自查 | [检索](/projects/knowledge-base/retrieval)、[Agent 接口](/projects/knowledge-base/agent-interface)、[效果评估](/projects/knowledge-base/evaluation) |

## 三篇容易混的：模型、入口、解析

这三篇都在「文档进来」附近，界线用一句话划清：

| 篇目 | 只回答 | 不回答 |
| --- | --- | --- |
| [文档模型](/projects/knowledge-base/document) | 一份文档由哪些信息构成，哪些值得留下 | 怎么得到它们 |
| [采集与准入](/projects/knowledge-base/ingestion) | 这份文件该不该进、算哪一份、哪一版、谁能看 | 正文里写了什么 |
| [解析](/projects/knowledge-base/parsing) | 正文怎么变成结构、文本与锚点 | 文件归谁、算不算现行版 |

## 变更影响面：总控速查表

增量更新不单独成篇，因为它不是另一套流程，而是这些字段和版本号按时间顺序再执行一次。真正要判断的只有一个问题：**这次改动，影响面多大。** 判据是两个指纹——文本指纹 `content_hash`（算在索引文本上）与结构指纹（标题树 hash）。

| 变更 | 要重做什么 |
| --- | --- |
| 错别字、标点、排版 | 重洗重切该段，重算对应向量；卡片不动 |
| 条款措辞调整 | 重算受影响的 chunk，卡片只重做 `summary` |
| 增删章节 | 该节重切，后续 `ordinal` 与 `chunk_id` 重排，卡片重做 `toc` + `summary` |
| 改适用对象、版本号 | 不重算向量，只重做卡片的 `scope` / `identity`，换 `doc_version` |
| 改 ACL、密级 | **不重算任何向量**，只改元数据 |
| 换 embedding 模型 | 全库重算 + 新索引 |
| 换切分参数 | 全库重切 + 重算，历史引用按 `chunking_version` 退回 |

判据不是 hash，而是**这个字段进没进索引文本**。完整表与推导在[向量化](/projects/knowledge-base/embedding)篇末尾；卡片的失效判定在[文档卡片](/projects/knowledge-base/doc-card)；`chunk_id` 的确定性与重切影响面在[切分](/projects/knowledge-base/chunking)；评测集与文档版本的绑定在[效果评估](/projects/knowledge-base/evaluation)。

## 笔记

### 一、数据模型与入口

- [文档模型：保留什么，由检索视角决定](/projects/knowledge-base/document)
- [文档采集与准入：在拆解之前，先把账建对](/projects/knowledge-base/ingestion)

### 二、入库流水线

- [文档解析：给每段知识一个数字身份](/projects/knowledge-base/parsing)
- [文档清洗：干净，且清完还能定位](/projects/knowledge-base/cleaning)
- [文本切分：切在哪里，比切多长更重要](/projects/knowledge-base/chunking)
- [文档卡片：文档级索引](/projects/knowledge-base/doc-card)

### 三、索引与存储

- [向量化：把「像不像」提前定死](/projects/knowledge-base/embedding)

### 四、在线服务与闭环

- [检索与重排：top-k 不是答案，证据集才是](/projects/knowledge-base/retrieval)
- [Agent 接口：把检索做成工具，而不是答案](/projects/knowledge-base/agent-interface)
- [效果评估：先定位，再打分](/projects/knowledge-base/evaluation)

## 待补笔记

- [x] 明确文档类型、查询场景与知识库边界（准入分类见采集篇，查询分层见评估篇）
- [x] 设计文档解析和清洗规则
- [x] 确定切分粒度与元数据字段
- [x] 定义文档卡片与三层上下文
- [x] 明确 embedding 选型标准与索引边界（具体方案待评测集定）
- [x] 设计检索、重排与引用返回流程
- [x] 建立评测集、分层指标与回归门禁
- [ ] 多模态元素：架构图、流程图、带印章的截图怎么进索引与引用
- [ ] 跨文档交叉引用：正文里的「除第 5.4 条另有规定外」怎么变成可跳转的指针
