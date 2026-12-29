/* ==========================================================================
   站点数据（文案、图片、查询示例数据）
   修改本文件即可更新页面内容，无需改动页面结构
   ========================================================================== */

const SITE = {
  company: "上海海辰智储科技有限公司",
  shortName: "海辰智储",
  address: "上海市浦东新区港城路2366号",
  phone: "021-58635193",
  mobile: "13917176300",
  contact: "丁晓辉",
  fax: "021-58635998",
  zip: "200137",
  email: "feiying@haichen-logistics.com",
  hours: "365天营业 · 24小时时时服务",
};

/* 首页轮播图 */
const HERO_SLIDES = [
  { src: "assets/img/hero-1.webp", alt: "海辰智储仓库货架区实景，提供陆运、海运、仓配一体化服务" },
  { src: "assets/img/hero-2.webp", alt: "海辰智储仓库一角，仓库租赁、仓储托管、运输配送" },
  { src: "assets/img/hero-3.webp", alt: "海辰智储仓库外观与装卸月台实景" },
];

/* 仓库展示 */
const WAREHOUSE = [
  { src: "assets/img/wh-01.webp", title: "仓库外观与装卸月台", cat: "仓库整体图" },
  { src: "assets/img/wh-02.webp", title: "库区全景", cat: "仓库整体图" },
  { src: "assets/img/wh-03.webp", title: "仓库内部空间", cat: "仓库整体图" },
  { src: "assets/img/wh-04.webp", title: "库内作业区", cat: "仓库整体图" },
  { src: "assets/img/wh-05.webp", title: "室内专用消防设施", cat: "室内消防设施" },
  { src: "assets/img/wh-06.webp", title: "库区钢结构辅助通道", cat: "辅助通道" },
  { src: "assets/img/wh-07.webp", title: "装箱卸货场地", cat: "装箱卸货场地" },
  { src: "assets/img/wh-08.webp", title: "室外装箱堆场", cat: "装箱卸货场地" },
  { src: "assets/img/wh-09.webp", title: "装箱卸货区域", cat: "装箱卸货区域" },
  { src: "assets/img/wh-10.webp", title: "集装箱堆存区域", cat: "装箱卸货区域" },
  { src: "assets/img/eq-01.webp", title: "42吨集装箱正面吊", cat: "集装箱专用设备" },
  { src: "assets/img/eq-02.webp", title: "正面吊现场作业", cat: "集装箱专用设备" },
  { src: "assets/img/eq-03.webp", title: "货物称重电子秤", cat: "电子秤" },
];

/* 装箱方案 */
const PACKING = [
  { src: "assets/img/pack-01.webp", title: "纸箱货物整柜装载", cat: "一般货物" },
  { src: "assets/img/pack-02.webp", title: "一般货物加固装箱", cat: "一般货物" },
  { src: "assets/img/pack-03.webp", title: "托盘货物分区装载", cat: "托盘类货物" },
  { src: "assets/img/pack-04.webp", title: "托盘货物缠膜加固", cat: "托盘类货物" },
  { src: "assets/img/pack-05.webp", title: "棉布类货物装箱", cat: "棉布类货物" },
  { src: "assets/img/pack-06.webp", title: "棉布类货物满柜装载", cat: "棉布类货物" },
  { src: "assets/img/pack-07.webp", title: "桶类货物分层装载", cat: "桶类货物" },
  { src: "assets/img/pack-08.webp", title: "桶类与袋装货物混装", cat: "桶类货物" },
  { src: "assets/img/pack-09.webp", title: "挂衣类货物挂装", cat: "挂衣类" },
  { src: "assets/img/pack-10.webp", title: "挂衣类货物整柜挂装", cat: "挂衣类" },
  { src: "assets/img/pack-11.webp", title: "卷钢立式加固", cat: "卷钢加固" },
  { src: "assets/img/pack-12.webp", title: "卷钢木架加固", cat: "卷钢加固" },
  { src: "assets/img/pack-13.webp", title: "卷钢卧式加固", cat: "卷钢加固" },
  { src: "assets/img/pack-14.webp", title: "卷钢绑扎加固", cat: "卷钢加固" },
  { src: "assets/img/pack-15.webp", title: "双卷钢木托加固", cat: "卷钢加固" },
  { src: "assets/img/pack-16.webp", title: "多卷钢分层加固", cat: "卷钢加固" },
  { src: "assets/img/pack-17.webp", title: "小型轿车整车入柜", cat: "小型轿车" },
  { src: "assets/img/pack-18.webp", title: "小型轿车固定装载", cat: "小型轿车" },
  { src: "assets/img/pack-19.webp", title: "SUV 车型装箱", cat: "小型轿车" },
  { src: "assets/img/pack-20.webp", title: "轿车车轮绑扎固定", cat: "小型轿车" },
  { src: "assets/img/pack-21.webp", title: "大型设备装柜准备", cat: "大型设备与工程机械" },
  { src: "assets/img/pack-22.webp", title: "钢管类货物装载", cat: "钢管类" },
  { src: "assets/img/pack-23.webp", title: "钢管类货物分层固定", cat: "钢管类" },
  { src: "assets/img/pack-24.webp", title: "钢管类货物满柜装载", cat: "钢管类" },
  { src: "assets/img/pack-25.webp", title: "大型工程机械装箱", cat: "大型设备与工程机械" },
  { src: "assets/img/pack-26.webp", title: "工程机械进场装柜", cat: "大型设备与工程机械" },
  { src: "assets/img/pack-27.webp", title: "压路机装箱加固", cat: "大型设备与工程机械" },
  { src: "assets/img/pack-28.webp", title: "大型机械框架柜装载", cat: "大型设备与工程机械" },
];

/* --------------------------------------------------------------------------
   CFS 查询演示数据
   说明：预览版本使用示例数据，正式上线后可对接 CFS 系统数据库接口
   -------------------------------------------------------------------------- */
const CFS_ACCOUNT = { user: "XHGJ", password: "000" };

const CFS_IN_RECORDS = [
  { date: "2026-09-02", no: "XH00710", status: "已入库", client: "祥豪国际", shipper: "嘉兴", cargo: "配件", inPcs: 626, inVol: 60.8038, outPcs: 626, stockPcs: 0, remark: "厢车" },
  { date: "2026-09-03", no: "XH00710", status: "已入库", client: "祥豪国际", shipper: "嘉兴", cargo: "配件", inPcs: 97, inVol: 7.4399, outPcs: 97, stockPcs: 0, remark: "厢车" },
  { date: "2026-09-16", no: "XH00733", status: "已入库", client: "祥豪国际", shipper: "上海", cargo: "配件", inPcs: 369, inVol: 25.4313, outPcs: 369, stockPcs: 0, remark: "厢车" },
  { date: "2026-09-18", no: "XH00733", status: "已入库", client: "祥豪国际", shipper: "浙江", cargo: "配件", inPcs: 350, inVol: 32.83, outPcs: 350, stockPcs: 0, remark: "厢车" },
  { date: "2026-09-04", no: "XH00738", status: "已入库", client: "祥豪国际", shipper: "浙江", cargo: "配件", inPcs: 103, inVol: 9.1876, outPcs: 103, stockPcs: 0, remark: "厢车" },
  { date: "2026-09-07", no: "XH00738", status: "已入库", client: "祥豪国际", shipper: "浙江", cargo: "配件", inPcs: 781, inVol: 60.0589, outPcs: 781, stockPcs: 0, remark: "厢车" },
];

const CFS_PACK_RECORDS = [
  { voyage: "2609E", bl: "XH2609016", ctn: "TGHU1234567", portDate: "2026-09-20", inNo: "XH00710", cargo: "配件", pcs: 723, vol: 68.2437, status: "已集港" },
  { voyage: "2609E", bl: "XH2609017", ctn: "TEMU7654321", portDate: "2026-09-21", inNo: "XH00733", cargo: "配件", pcs: 719, vol: 58.2613, status: "已集港" },
  { voyage: "2610W", bl: "XH2610023", ctn: "COSU9081726", portDate: "2026-09-28", inNo: "XH00738", cargo: "配件", pcs: 884, vol: 69.2465, status: "待集港" },
];
