/** 整体信息 */
export const site = {
  type: "个人主页",
  purpose: "展示作品 / 联系我",
  title: "张三的工作台",
  description:
    "张三的工作台，一份虚构的手作人作品集。看看旧收音机的旋钮、自行车铃和传感器能做出什么。",
};

/** 页面结构与导航项。顺序与源码一致。 */
export const pages = [
  { id: "home", path: "/", label: "首页" },
  { id: "about", path: "/about", label: "关于我" },
  { id: "works", path: "/works", label: "作品" },
  { id: "contact", path: "/contact", label: "联系" },
];

/** 导航与跳转 */
export const navigation = {
  position: "top",
  mode: "click",
};
