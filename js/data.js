/*
 * 日常维护主要修改本文件即可。
 *
 * image : 缩略图地址，可使用本地相对路径或自己网站上的图片 URL。
 * url   : 点击缩略图后进入的页面。
 * title : 图片说明，同时用于无障碍文本。
 *
 * 当前页面固定显示 52 个槽位，推荐的图片数量有 3 种：
 *
 * 1) 13 张：
 *    - 每张图片大约重复 4 次
 *    - 最接近“少量图片重复拼成 404”的思路
 *
 * 2) 26 张：
 *    - 每张图片大约重复 2 次
 *    - 轮廓清楚，同时重复感更低
 *
 * 3) 52 张：
 *    - 每个槽位一张图
 *    - 完全不重复
 *
 * 其他数量也能用：
 * - 少于 52 张：自动循环 / 错序复用
 * - 多于 52 张：默认只使用前 52 张
 */
window.COLLAGE_PROJECTS = [
  { image: "images/placeholder-01.svg", url: "#", title: "项目占位图 01" },
  { image: "images/placeholder-02.svg", url: "#", title: "项目占位图 02" },
  { image: "images/placeholder-03.svg", url: "#", title: "项目占位图 03" },
  { image: "images/placeholder-04.svg", url: "#", title: "项目占位图 04" },
  { image: "images/placeholder-05.svg", url: "#", title: "项目占位图 05" },
  { image: "images/placeholder-06.svg", url: "#", title: "项目占位图 06" },
  { image: "images/placeholder-07.svg", url: "#", title: "项目占位图 07" },
  { image: "images/placeholder-08.svg", url: "#", title: "项目占位图 08" },
  { image: "images/placeholder-09.svg", url: "#", title: "项目占位图 09" },
  { image: "images/placeholder-10.svg", url: "#", title: "项目占位图 10" },
  { image: "images/placeholder-11.svg", url: "#", title: "项目占位图 11" },
  { image: "images/placeholder-12.svg", url: "#", title: "项目占位图 12" },
  { image: "images/placeholder-13.svg", url: "#", title: "项目占位图 13" }
];
