# 九宫姓名笔划查询 — 复刻版

本站是 [九宫姓名笔划查询（9name）](https://jblin0213.github.io/9name/) 的**字节级复刻副本**，用于**个人学习研究**。

- **原站**：https://jblin0213.github.io/9name/
- **原项目**：https://github.com/jblin0213/9name （作者：jblin0213）
- **复刻说明**：基于原站 `index.html` 完整复刻，内嵌字库 `DB`（4843 字）、简繁映射 `S2T`（3882 条）及五格排盘算法 `calcGrids()` 均完整保留。

## 本地改动（相对原站）

1. **出生年份支持「民国／公元」切换**：输入区新增纪年切换控件（第一人、第二人各自独立）。选择公元时输入 4 位年份，内部自动减 1911 转为民国年参与原有计算，所有排盘/流年结果与原站口径完全一致。切换会清空年份输入并更新校验范围（民国 1–120 / 公元 1912–2031）、输入框长度与结果显示；模式选择记入 localStorage。名人快查带入生日时按当前模式转换显示。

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
