# 瓦当纹样如何排到每一道檐

**实景有连续同纹、间隔数枚再现和孤立换纹。没有证据支持全塔按同一周期轮换。** 四层南檐连续 36 枚都能辨出盘曲厚弧。二层东南檐从南端数，第 28 到 33 枚连续回折，再有五枚盘曲，接着一枚回折、一枚盘曲。这里的“连续”只描述拍摄时能看到的当面。

[梁思成《山西应县佛宫寺辽释迦木塔》](https://www.aisixiang.com/data/98146.html)记有“木塔的瓦全部为青瓦，大小约有三种。筒瓦径约十五公分，陇中至中约三十公分。瓦当作龙纹或连花。”这段记录没有给出现状逐垄次序。下表按外观把可见当面分成回折和盘曲两类，不凭轮廓判定纹样题材、模具件数、年代或维修批次。实景三维和视频可以核对檐角、遮挡及层位，细纹主要依靠原尺寸照片。

## 观测与边界

以面对该坡的左端为起点，自 1 编号，角瓦、角部封头和滴水另计。S 为南，SE 为东南，E 为东，SW 为西南。0 为副阶，1 至 5 为五层明层。18 张照片有 781 个标记点，其中 479 个可判纹类，按坡面和序号合并后有 353 处，121 处在多张照片上能辨认。同年不同角度只能帮助读图。2008、2013、2020 三组拍摄不能证明今天完全未变。

| 檐段 | 影像估数 | 可辨位置 | 回折纹序号，按实拍 | 模型普通瓦当数 |
| --- | ---: | ---: | --- | ---: |
| S0 | 51 | 14 | 未认出 | 49 |
| S1 | 42 | 31 | 7、10、14、30 | 42 |
| SW1 | 42 | 17 | 未认出 | 42 |
| S2 | 42 | 39 | 5、6、7、17、21、27、30、39、40 | 40 |
| SE2 | 40 | 31 | 7、8、14、15、16、20、21、28、29、30、31、32、33、39 | 40 |
| E2 | 40 | 9 | 7 | 40 |
| SW2 | 42 | 26 | 13 | 40 |
| S3 | 37 | 36 | 25、26、30、31 | 38 |
| SE3 | 38 | 24 | 15、17、28、29、30、31 | 38 |
| SW3 | 38 | 28 | 6、11、12、15、31、32、37、38 | 38 |
| S4 | 36 | 36 | 未认出 | 36 |
| SE4 | 35 | 17 | 23 | 36 |
| SW4 | 36 | 16 | 17、22、23 | 36 |
| S5 | 30 | 16 | 未认出 | 31 |
| SE5 | 29 | 13 | 19 | 31 |

- [二层东南近看](https://shijia-ten.vercel.app/#compare/petals/row)中，左侧盘曲厚弧的下缘有残纹。右侧是第 39 枚，回折纹旁有一圈清晰的珠状起伏。用 61 号照片从南端起数，74 号核前段，217 号从角瓦倒数复看后段。第 28 枚来自 2013 年全坡，2020 年特写只拍到第 29 枚起。
- [二层南檐](https://shijia-ten.vercel.app/#compare/so2)的第 5、21、27、39 枚内折尚清楚，外圈浅。52 与 69 号在不同角度下可复核这四处。三层南檐 52 与 70 号支持两对回折相隔三枚，其中一枚细纹不清。
- [西南二层](https://shijia-ten.vercel.app/#compare/sw2)从西端角瓦后起数。82 号照片拍到第 13 枚较完整的回折纹和外珠圈。第 5 枚歪斜，外圈不全。76 号远景曾按盘曲读，82 号可见几道回折线，单列浅圈回折候选，排除在可辨统计之外。同一照片的西南三层第 6、11、12 枚与 90 号吻合。
- [四层南檐](https://shijia-ten.vercel.app/#compare/so4)的同纹长段见 73 号。外圈磨浅与模纹不同分别记录。珠数、隐蔽的缺口和浮雕高度只作视觉近似。17 秒附近的筒瓦端部有窄暗痕，52 号也能看到，不能据此确定钉制或通孔。
- 副阶和一层南面近照不含两端，一层以第 25、26 枚的两道斜弧和门间定位，允许一垄误差。西南角和五层的斜视缩短明显，未看清的点留空。表格中的“未认出”只涵盖已读的局部。

## 有无固定间隔

用 `node scripts/seal-layout.mjs --spacing` 按实拍编号复算。每对瓦当至少在一张原片上同时可辨。同一对即使有多幅照片也只算一次。排除跨坡、候选、缺读端点和按模型垄数换算的重复位置。

- 相邻可辨的 246 对中，盘曲接盘曲 183 对，回折接回折 21 对，两个方向的换纹各 21 对。若只保留至少两张原片都能同时读清的相邻组合，共 80 对，其中 21 对换纹。
- 若当面严格按长度 `d` 循环，则同坡上编号差 `d` 的两枚必须同类。检查 1 到 12 垄的每个间距，即使要求至少两张原片共同覆盖，仍各有反例。例如相差两垄时 76 对中有 27 对异纹，相差十一垄时 49 对中有 22 对异纹。
- 这些计数没有按坡长或方位加权。不能据此判断全塔某类纹样的占比，也未排除局部规律、分期铺瓦或维修的影响。

## 如何复核

[原片坐标](../scripts/seal-observations.json)里的文件名对应下列 Wikimedia Commons 原图。按 EXIF 方向展开，左上为原点，横向向右、纵向向下，单位为像素。每一条从 first 开始，centres、marks 一一对应。R 表示回折，C 表示盘曲，问号表示遮挡、过曝或不能确认。candidates 单列部分纹线可见的推拟，不能替代已辨读位置，也不计入可辨数。softRim 记录较浅外圈。visibleUpper、visibleLower 记录保留较多纹饰的半圈。不依据高光颜色区分模纹。

[各坡估数](../scripts/eave-observations.json)与[两档模型](../src/eave-rows.json)各自独立。两端角瓦固定，实拍长度 n、模型长度 m，实拍第 i 枚对应的模型序号为 `round(i × (m + 1) / (n + 1))`。例如南三层第 25、26 和 30、31 枚落到模型第 26、27 和 31、32 枚。南面二层有两对同类标记分别合并到同一模型位置，异类冲突则停止生成。有 351 个模型位置对应判读，其中 112 处与旧网页的纹类不一致。剩下 1,537 处没有可确认的纹类。西南二层第 5 枚按候选推拟。保留西北四层第九枚独立暗缺口，其他未辨位置用较浅的盘曲近似，不外推新规则。

运行 `node scripts/seal-layout.mjs` 检查登记数据和 [网页定位表](../src/seal-layout.json)。修改读数后加 `--write` 重建定位表。小写 r、c 表示浅圈，L 和 U 分别保留下弧和上弧。运行 `npm run check:parts` 核对两档装配的扇面顶点、编号、方位、转角封头和西北缺口。纹样在网页加载装配时按实例朝向选择，直接用通用软件单开离线 GLB 看不到这些逐向校正。

[浮雕烘焙](../scripts/bake-seal.py)分开保存陶胎颜色、浮雕法线和粗糙度。轮廓以可辨的厚弧、折线和珠间凹处为准，保留少量消去大范围明暗的表面细节。换光比较控制正面和斜面，不把日影或视频白平衡画进底色。几何边缘仍为原有圆盘，没有据此推断浮雕的实测剖面。

## 原片

林高志（2008）和 ScareCriterion12（2020）为 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。Zhangzhugang（2013）为 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。以下是编号记录所用的原片链接。衍生纹理和实景裁片的授权见[署名说明](../THIRD_PARTY_NOTICES.txt)。

- 47　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-43-06.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-43-06.jpg)　5472 × 3648
- 49　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-43-09.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-43-09.jpg)　5472 × 3648
- 50　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-43-11.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-43-11.jpg)　5472 × 3648
- 52　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-44-19.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-44-19.jpg)　5472 × 3648
- 60　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-48-58.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-48-58.jpg)　5472 × 3648
- 61　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-49-41.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-49-41.jpg)　5472 × 3648
- 62　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-50-04.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-50-04.jpg)　5472 × 3648
- 69　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-25.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-25.jpg)　5472 × 3648
- 70　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-28.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-28.jpg)　5472 × 3648
- 73　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-43.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-43.jpg)　5472 × 3648
- 74　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-46.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-54-46.jpg)　5472 × 3648
- 76　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-56-16.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-56-16.jpg)　5472 × 3648
- 82　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-59-00.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-59-00.jpg)　3648 × 5472
- 89　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-01-52.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-01-52.jpg)　5472 × 3648
- 90　[Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-02-09.jpg](https://commons.wikimedia.org/wiki/File:Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-02-09.jpg)　5472 × 3648
- 127　[中國山西太原古蹟395.jpg](https://commons.wikimedia.org/wiki/File:中國山西太原古蹟395.jpg)　2000 × 3008
- 128　[中國山西太原古蹟396.jpg](https://commons.wikimedia.org/wiki/File:中國山西太原古蹟396.jpg)　2000 × 3008
- 217　[应县木塔2020_(6).jpg](https://commons.wikimedia.org/wiki/File:应县木塔2020_%286%29.jpg)　5408 × 3489
