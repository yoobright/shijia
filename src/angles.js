// 实景叠合机位。每组共用同一画幅，文件为 {prefix 或 id}-{real,model}.webp。
// size 是下方局部坐标的基准 [宽, 高]，可填原图像素，也可用 [100,100] 按百分比定位。
// 画幅比例由实际图片决定。spots 从左上角起算，右、下为正。
// 每项为 [名称, 中心X, 中心Y, 可见宽度, 可见高度（可省略）, 局部说明（可省略）]。
// credit 支持署名和许可的 HTML 链接，caption 与局部说明只填纯文本。
// 副阶、一至五层。每行依次为出挑和起翘，单位米。
const eaveMeasures = [
  [2.952, .523], [4.088, .335], [3.703, .364],
  [3.267, .255], [2.919, .416], [2.852, .500]
]
export function photo(author,file,terms,edition,crop=false) {
  const label = terms === 'by-sa' ? 'CC BY-SA' : 'CC BY'
  const ref = (url,txt)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${txt}</a>`
  return '摄影 © ' + ref('https://commons.wikimedia.org/wiki/File:'+file,author) +
    (crop?'，裁边':'，缩放') + '及叠合图采用 ' + ref('https://creativecommons.org/licenses/'+terms+'/'+edition+'/',label+' '+edition) + '。'
}
export const angles = [
  {
    id: 'air', label: '航拍', title: '西南侧航拍',
    size: [1440, 1980], full:'全塔',
    caption: '沿瓦垄往上看，浅色的收口与深灰瓦坡在这里分开。可拖动分界线比较屋面进深。',
    credit: photo('Charlie fong','Pagoda_of_Fogong_Temple_at_Dust.jpg','by-sa','4.0',true),
    spots: [
      ['塔顶', 720, 481, 806, 414, '五层保留实测槫位，外檐较缓，往脊槫逐段变陡。'],
      ['中段', 723, 937, 804, 483, '依剖面及航拍估读，三、四层主坡的平均坡角约为 25°、27°。'],
      ['下檐', 724, 1473, 1038, 567, '对照副阶和一层正檐。两道屋面的上缘分别收在塔身和暗层墙脚。']
    ]
  },
  {
    id: 'side', label: '斜侧', title: '北偏东斜看',
    size: [1152, 2048],
    caption: '从转角向两侧看，屋面、平座和栏杆依次错开。上下对照三、四层的瓦口。',
    credit: photo('Felix Filnkoessl','DSC08457_(48292912946).jpg','by-sa','2.0'),
    spots: [
      ['上檐', 557, 438, 754, 553, '五层中段平缓，临近角部再扬起。四层檐角下方能看到平座的板沿。'],
      ['平座', 550, 888, 787, 515, '每面三根短柱与下方挑头对齐。板沿、栏板和圆形扶手分别建模。'],
      ['副阶', 521, 1320, 845, 395, '沿转角看两道檐线。副阶进深较大，翼角抬升也更明显。']
    ]
  },
  {
    id: 'up', label: '仰视', title: '西南塔角仰视',
    size: [1920, 1280],
    caption: '沿画面中央的角梁向上看，比较六道翼角的起翘，以及瓦口向两侧延伸的曲线。',
    credit: photo('marroyo12','DSF9361-18_(24674014287).jpg','by','2.0'),
    spots: [
      ['翼角', 1014, 264, 1040, 510, '三层起翘最缓，四、五层由中段向转角逐渐抬高。'],
      ['铺作', 1030, 630, 1000, 560, '角梁的下方是转角铺作。各层铺作保留代表性构件，尚未逐朵复原。'],
      ['檐下', 1000, 981, 1250, 571, '拖过角梁端头，观察副阶与一层翼角的曲率差异。']
    ]
  },
  {
    id: 'north', label: '北面', title: '北门近仰',
    size: [1080,1440],
    caption: '从北门看四层平座和六道檐口。模型采用规则八角形，保留实景中的左右差异供比较。',
    credit: photo('Yumeto','20250604_Ying_Xian_Muta_(081622).jpg','by-sa','4.0'),
    spots: [
      ['上檐', 552, 171, 671, 361, '从下方看，瓦口会遮住上层栏杆的一部分。'],
      ['平座', 555, 606, 653, 440, '测绘表确定明层地栿底标高，板沿和栏杆相对高度由剖面及照片估读。'],
      ['下檐', 536, 930, 967, 420, '对照副阶飞椽、面中瓦当与翼角。照片两侧因透视和现状变形略有差别。']
    ]
  },
  {
    id: 'south', prefix: 'compare', label: '南正射', title: '南立面',
    size: [1416, 1888], full: '全塔',
    caption: '可逐层选择檐口，比较面中出挑和翼角起翘。红色网格来自原图。',
    credit: '正射图 © <a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi 等，2024，图 7</a>，<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>，裁边并等比配准。',
    measures: eaveMeasures,
    spots: [
      ['副阶', 708, 1602, 1060], ['一层', 708, 1480, 930],
      ['二层', 708, 1250, 890], ['三层', 708, 1020, 836],
      ['四层', 708, 800, 792, null, null, 'apron'], ['五层', 708, 600, 750],
      ['刹座', 682, 430, 220, 158, '砖台上的小洞朝向西南。拖动分界线，观察洞口下沿与瓦垄交接处。', 'spire']
    ]
  }
]
