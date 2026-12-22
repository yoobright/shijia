# 佛宫寺释迦塔 · 应县木塔三维图录

![应县木塔三维模型](assets/poster.webp)

在浏览器中环看全塔，逐层查看斗栱、匾额、窗棂、栱眼壁彩画和首层壁画。可切换南立面、半剖和素模，或将模型与同机位实景叠合。页面的资料说明列出主要测绘依据和照片来源。

## 本地查看

仓库根目录包含可以直接部署的静态站点。克隆后在根目录运行以下命令，无需安装前端依赖。

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

用支持 WebGL 2 的浏览器打开 [全塔](http://127.0.0.1:3000/)、[三层彩画](http://127.0.0.1:3000/#mural-se) 或 [二层转角](http://127.0.0.1:3000/#joint)。直接双击 HTML 文件会受浏览器本地资源访问限制。

在「塔内」展开「大佛」，可从[南面全像](http://127.0.0.1:3000/#buddha)切到[面部与双耳](http://127.0.0.1:3000/#buddha-face)、[斜侧手势](http://127.0.0.1:3000/#buddha-side)和[北面背影](http://127.0.0.1:3000/#buddha-back)。独立资源 `assets/buddha.glb` 与一层共用坐标，以米为单位，包含原上传模型修整后的佛身、重建的双耳与莲座。通高、像高、膝宽、头高和莲座对边宽取自[王南等（2021）表 1](https://doi.org/10.12329/20969368.2021.02010)。耳廓和手势按照片推拟，莲座彩画为摹绘，座下小型雕塑从略。

在「塔内」展开「内壁」，可查看六面坐佛、南北门额和南门洞两壁。沿[东北回廊](http://127.0.0.1:3000/#corridor-ne)可看两道土墙与砖脚，另可转到北门的[东侧折壁](http://127.0.0.1:3000/#return-ne)、[西侧折壁](http://127.0.0.1:3000/#return-nw)或[南壁残画](http://127.0.0.1:3000/#corridor-s)。也可以直接打开[东南壁](http://127.0.0.1:3000/#wall-se)、[内槽南门](http://127.0.0.1:3000/#gate-s)与[南门洞西壁](http://127.0.0.1:3000/#passage-w)。

在「塔内」展开「藻井」，可从[仰视全井](http://127.0.0.1:3000/#coffer)切到[井心](http://127.0.0.1:3000/#coffer-heart)、[正面花格](http://127.0.0.1:3000/#coffer-grid)或[转角方格](http://127.0.0.1:3000/#coffer-corner)。[图录](interior.html#ceiling)附实景、测绘出处及估绘范围。

部署时保留根目录的 HTML、`catalog.js`、`catalog.css`、`THIRD_PARTY_NOTICES.txt` 和整个 `assets/` 目录。文件通过相对路径加载，可部署在子目录下。使用 GitHub Pages 时可选 `main` 分支的根目录。

## Vercel 部署

以仓库根目录作为 Vercel 项目根目录。`vercel.json` 指定构建命令 `npm run build` 和输出目录 `public`。构建会把入口、各图录、脚本、样式、许可和完整的 `assets/` 复制到 `public/`，这个目录由构建生成，无需提交。新增独立图录时，在 `scripts/build.mjs` 的 `pages` 中登记文件名。

## 修改与验证

编辑 `src/` 中的 HTML 模板、样式和 JavaScript 模块。使用 Node.js 20 或更新版本构建前端。

```sh
npm ci
npm run build
npm run check:parts
```

- `build` 生成根目录的入口、脚本、样式及 `assets/cover-worker.js`。独立的实景图录是静态 HTML，可直接编辑。
- `check:parts` 在临时目录中用现有完整模型、首屏缩略贴图和彩画切片重建分块，逐项比对清单和文件。校验不改动发布目录。
- 首屏加载 `assets/overview.glb.gz`。近景按当前楼层和可见构件选择 68 个几何分块中的一部分，按需读取 `details/` 和 `murals/` 贴图。完整模型 `assets/yingxian.glb.gz` 供用户主动下载。

## 资料与署名

本图录为测绘数据和实景照片支持的数字重建。具体取舍见网页内的资料说明。图录版式与交互参考[华林寺大殿](https://github.com/yoobright/hualin)。

首层壁画的测绘数据、摄影资料和补绘范围见[首层内壁](interior.html)。匾额与碑刻的照片来源及许可见[摄影署名](photoglyphs.html)。其余照片和衍生图的作者、原图链接及许可见各图版和网页资料说明。使用相关素材时请遵守各项许可。软件和字体许可见 [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt)。
