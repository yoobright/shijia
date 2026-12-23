// Each cropped photograph and model use a matched perspective.
// Coordinates refer to the source image crops in the order used by the album.
import { photo } from './angles.js'
const east = number => photo('ScareCriterion12','应县木塔2020_('+number+').jpg','by-sa','4.0',true)
export const frames = [
  {
    id:'porch', label:'副阶', title:'副阶 · 柱与横枋', view:'frame', size:[1000,1000],
    caption:'沿东面两根圆柱看向柱顶，比较柱身粗细、横枋高度和两柱间的铺作。',
    credit:photo('Yumeto','20250604_Ying_Xian_Muta_(081247).jpg','by-sa','4.0',true),
    spots:[
      ['柱头',205,380,365,410,'看柱头如何接住横枋，栌斗又如何承托上方的栱。'],
      ['横枋',502,360,784,386,'沿横枋看向两端，比较柱顶与枋底相接的位置。'],
      ['补间',502,285,390,334,'以正中出跳的华栱为准，比较栌斗、左右横栱和栱眼壁彩画的交接位置。','bay']
    ]
  },
  {
    id:'beam', label:'柱头', title:'五层 · 柱头铺作', view:'beam', size:[1000,1000],
    caption:'东面檐下，沿圆柱向上看栌斗、横栱和承托椽子的枋木。',
    credit:east(4),
    spots:[
      ['柱顶',635,655,491,410,'对照圆柱收头的轮廓和横枋跨过柱身的高度。'],
      ['栌斗',634,544,445,380,'栌斗位于铺作底部。比较斗底宽度与柱径。'],
      ['椽下',628,221,638,402,'上部短斗承托通长枋木，枋上可见一排檐椽。']
    ]
  },
  {
    id:'corner', label:'转角', title:'二层 · 转角铺作', view:'joint', size:[1000,1000],
    caption:'东面与东南面在此相交。顺着角柱看两道横枋转折，再看上方斜出的栱和昂。',
    credit:east(6),
    spots:[
      ['角柱',493,757,511,388,'两道横枋在角柱处相接。可拖动分界线查看柱顶与枋端。'],
      ['栌斗',483,619,462,305,'比较栌斗与柱头相接的位置，以及两侧短栱的尺度。'],
      ['斜栱',493,407,846,489,'沿角梁中线向两侧看，斜栱分向相邻檐面。']
    ]
  },
  {
    id:'railphoto', label:'护栏', title:'三层 · 西南面平座', view:'rail', size:[1480,610],
    caption:'看圆扶手上沿磨出的浅色木底和栏板下半部的横向木丝。照片中的板沿略低，模型保留原有标高。',
    credit:photo('Zhangzhugang','Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-01-52.jpg','by-sa','3.0',true),
    spots:[
      ['寻杖',830,165,842,234,'圆扶手又称寻杖。沿上缘看过去，露出的木色断续相连，下缘还留着较深的旧漆。'],
      ['短柱',516,262,410,238,'上段短柱承托寻杖。沿短柱向下看，横向压条盖住栏板上缘。'],
      ['栏板',835,385,675,237,'两块木板的拼缝沿木纹延伸。压条下方颜色较深，板面下部露出灰黄木丝。']
    ]
  }
]
