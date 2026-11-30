# 九宫姓名笔划查询 — 复刻版

本站是 [九宫姓名笔划查询（9name）](https://jblin0213.github.io/9name/) 的**字节级复刻副本**，用于**个人学习研究**。

- **原站**：https://jblin0213.github.io/9name/
- **原项目**：https://github.com/jblin0213/9name （作者：jblin0213）
- **复刻说明**：`index.html` 与原站 MD5 完全一致（`d31309d97d6ac9d27e2eda24ee71fa49`），内嵌字库 `DB`（4843 字）、简繁映射 `S2T`（3882 条）及五格排盘算法 `calcGrids()` 均完整保留。

## 版权与用途声明

本副本仅用于个人学习与技术研究，不代表原作者立场，不用于任何商业用途。站点全部权利归原作者 jblin0213 所有。若原作者认为本副本不宜公开，可联系仓库持有人删除。

## 目录结构

```
index.html          主页面（含内嵌字库与排盘逻辑）
banner.png          首页横幅
icon-192.png        PWA 图标
manifest.json       PWA 配置
env/index.html      环境/名人资料子页
compass/index.html  罗盘子页
docs/               使用结构还原 skill 生成的页面结构分析
```

## 本地运行

```bash
cd 9name_clone
python -m http.server 8765 --bind 127.0.0.1
```

浏览器打开 http://127.0.0.1:8765/

## 部署到 GitHub Pages

1. 将本目录内容推送到目标仓库的 `main` 分支。
2. 仓库 Settings → Pages → Build and deployment：Source 选 `Deploy from a branch`，Branch 选 `main` / `/(root)`，保存。
3. 访问 `https://<用户名>.github.io/<仓库名>/`。
