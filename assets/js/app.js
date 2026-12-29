/* ==========================================================================
   上海海辰智储科技有限公司 — 站点脚本（原生 JS，无构建依赖）
   ========================================================================== */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const icon = (name, size) =>
    `<svg width="${size || 20}" height="${size || 20}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

  const TITLES = {
    home: "上海海辰智储科技有限公司｜仓储物流 · CFS内装箱 · D/D门到门运输",
    about: "关于我们｜上海海辰智储科技有限公司",
    query: "客户查询｜上海海辰智储科技有限公司",
    warehouse: "仓库展示｜上海海辰智储科技有限公司",
    packing: "装箱方案｜上海海辰智储科技有限公司",
    contact: "联系我们｜上海海辰智储科技有限公司",
  };

  /* ---------------- 公共片段 ---------------- */
  function pageHero(label, title, desc) {
    return `
      <section class="page-hero">
        <div class="container">
          <div class="crumbs"><a href="#/">首页</a><span class="sep">/</span><span>${label}</span></div>
          <h1>${title}</h1>
          <p class="page-desc">${desc}</p>
        </div>
      </section>`;
  }

  function sectionHead(eyebrow, title, desc, center) {
    return `
      <div class="section-head${center ? " section-head--center" : ""} reveal">
        <span class="eyebrow">${eyebrow}</span>
        <h2 class="title-lg">${title}</h2>
        ${desc ? `<p class="lead" style="margin-top:14px">${desc}</p>` : ""}
      </div>`;
  }

  /* ---------------- 首页 ---------------- */
  function viewHome() {
    const stats = [
      { num: "8000", unit: "㎡", label: "标准化仓库面积" },
      { num: "20000", unit: "㎡+", label: "装箱、卸货场地" },
      { num: "10", unit: "部", label: "集装箱卡车" },
      { num: "24", unit: "h", label: "全天候服务" },
    ];

    const biz = [
      { ico: "warehouse", name: "仓储物流", desc: "8000㎡标准化仓库，24小时监控与专用消防设施，支持仓储租赁、托管、分拣与库存管理。" },
      { ico: "box", name: "CFS 内装箱", desc: "集装箱内装箱、加固、拍照与进港一站式完成，多品类装箱方案按需定制。" },
      { ico: "route", name: "D/D 门到门", desc: "覆盖外高桥一期至五期与周边堆场，提箱、装箱、进港全链路门到门运输。" },
      { ico: "truck", name: "社会货物运输", desc: "10部集卡车与多吨位铲车、夹包机、42吨正面吊，承接社会货物运输与场内装卸。" },
      { ico: "globe", name: "货物代理", desc: "专业外贸操作团队，电脑联网办公、网上信息传输，高效率、低差错率。" },
    ];

    const stripIdx = [0, 1, 3, 4, 6, 8, 9, 10];

    return `
      <h1 class="sr-only">上海海辰智储科技有限公司 — 仓储物流、CFS 内装箱、D/D 门到门进出口运输</h1>
      <section class="hero" id="hero">
        <div class="hero-track">
          ${HERO_SLIDES.map(
            (s, i) => `
            <div class="hero-slide${i === 0 ? " is-active" : " hero-slide--bottom"}">
              <img src="${s.src}" alt="${s.alt}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
            </div>`
          ).join("")}
        </div>
        <div class="hero-ui">
          <div class="container">
            <div class="hero-dots" role="tablist" aria-label="轮播图切换">
              ${HERO_SLIDES.map(
                (s, i) => `<button type="button" class="${i === 0 ? "is-active" : ""}" data-slide="${i}" aria-label="第 ${i + 1} 张"></button>`
              ).join("")}
            </div>
            <div class="hero-arrows">
              <span class="hero-index"><b id="heroIndex">01</b> / 0${HERO_SLIDES.length}</span>
              <button type="button" id="heroPrev" aria-label="上一张">‹</button>
              <button type="button" id="heroNext" aria-label="下一张">›</button>
            </div>
          </div>
        </div>
      </section>

      <div class="stats-wrap">
        <div class="container">
          <div class="stats reveal">
            ${stats
              .map(
                (s) => `
              <div class="stat">
                <span class="bar"></span>
                <div class="num">${s.num}<small>${s.unit}</small></div>
                <div class="label">${s.label}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <section class="section">
        <div class="container">
          ${sectionHead("CORE BUSINESS", "一站式物流服务能力", "从仓储、内装箱到门到门运输，围绕进出口货物打造可查询、可追溯的作业闭环。")}
          <div class="biz-grid">
            ${biz
              .map(
                (b, i) => `
              <a class="biz-card reveal" href="#/about">
                <span class="idx">0${i + 1}</span>
                <span class="ico">${icon(b.ico, 24)}</span>
                <h3>${b.name}</h3>
                <p>${b.desc}</p>
              </a>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section section--paper">
        <div class="container about-grid">
          <div class="about-copy reveal">
            <span class="eyebrow">ABOUT HAICHEN</span>
            <h2 class="title-lg">以市场为导向<br />以客户为中心</h2>
            <p>上海海辰智储科技有限公司是专业现代化物流服务企业，通过构建物流战略联盟各项服务，大力拓展现代化物流业务，逐步发展现代化网络物流企业。</p>
            <p>公司位于浦东港城路，拥有8000平方米仓库及20000余平方米装箱、卸货场，近临中远、育浦、中海、宏生、创元、立昌等集装箱堆场，紧靠上海港外高桥一期、二期、四期、五期。</p>
            <div class="feature-chips">
              ${["实力雄厚", "经验丰富", "专业团队", "按需定制"]
                .map((t) => `<div class="feature-chip">${icon("check", 18)}${t}</div>`)
                .join("")}
            </div>
            <a class="btn btn--ghost" href="#/about">了解更多 ${icon("chevron", 16)}</a>
          </div>
          <div class="about-media reveal">
            <div class="shot-main"><img src="assets/img/wh-10.webp" alt="海辰智储集装箱堆场与仓库月台" loading="lazy" /></div>
            <div class="shot-sub"><img src="assets/img/wh-05.webp" alt="仓库室内专用消防设施" loading="lazy" /></div>
            <div class="about-badge">365 天营业<strong>24 小时时时服务</strong></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="strip-head reveal">
            <div>
              <span class="eyebrow">WAREHOUSE</span>
              <h2 class="title-lg">仓库与场地实景</h2>
              <p class="lead" style="margin-top:12px">8000平方米仓库、20000余平方米装箱卸货场，支持集装箱堆存与仓库内装业务。</p>
            </div>
            <div class="strip-actions">
              <button class="strip-btn" type="button" id="stripPrev" aria-label="向左滚动">‹</button>
              <button class="strip-btn" type="button" id="stripNext" aria-label="向右滚动">›</button>
              <a class="btn btn--ghost btn--sm" href="#/warehouse" style="margin-left:8px">查看全部</a>
            </div>
          </div>
          <div class="strip-scroller" id="stripScroller">
            ${stripIdx
              .map((i) => {
                const w = WAREHOUSE[i];
                return `<a class="strip-item" href="#/warehouse"><img src="${w.src}" alt="${w.title}" loading="lazy" /><span class="strip-cap">${w.title}</span></a>`;
              })
              .join("")}
          </div>
        </div>
      </section>

      <section class="section section--dark">
        <div class="container query-band">
          <div class="reveal">
            <span class="eyebrow">CUSTOMER SERVICE</span>
            <h2 class="title-lg">货物进仓、装箱进度，<span class="nowrap">随时可查</span></h2>
            <p class="lead">输入进仓编号或货名，即可查询入库件数、体积、出库与库存情况；装箱查询支持按航次、提单号、箱号检索。</p>
            <div class="query-features">
              <div class="query-feature">${icon("check", 18)}进仓查询：入库、出库、库存一目了然</div>
              <div class="query-feature">${icon("check", 18)}装箱查询：航次、提单号、箱号快速定位</div>
              <div class="query-feature">${icon("check", 18)}365 天营业，24 小时数据可查</div>
            </div>
          </div>
          <div class="query-card reveal">
            <h3>CFS 客户查询</h3>
            <p>登录后即可查询进仓与装箱信息，支持按日期区间组合筛选。</p>
            <a class="btn btn--light btn--block" href="#/query">立即查询 ${icon("chevron", 16)}</a>
            <div class="mini-row"><span>进仓查询</span><span>装箱查询</span><span>库存合计</span></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container contact-grid">
          <div class="reveal">
            <span class="eyebrow">CONTACT</span>
            <h2 class="title-lg">联系我们</h2>
            <p class="lead" style="margin-top:12px">上海市浦东新区港城路2366号，紧靠外高桥码头，欢迎来电咨询或到库考察。</p>
            <div class="contact-list">
              <div class="contact-row">
                <span class="ci">${icon("pin", 19)}</span>
                <div><div class="ct">仓库地址</div><div class="cv">${SITE.address}</div></div>
              </div>
              <div class="contact-row">
                <span class="ci">${icon("phone", 19)}</span>
                <div><div class="ct">联系电话</div><div class="cv"><a href="tel:02158635193">${SITE.phone}</a><br /><a href="tel:13917176300">${SITE.mobile}</a>（${SITE.contact}）</div></div>
              </div>
              <div class="contact-row">
                <span class="ci">${icon("mail", 19)}</span>
                <div><div class="ct">电子邮箱</div><div class="cv"><a href="mailto:${SITE.email}">${SITE.email}</a></div></div>
              </div>
              <div class="contact-row">
                <span class="ci">${icon("clock", 19)}</span>
                <div><div class="ct">服务时间</div><div class="cv">${SITE.hours}</div></div>
              </div>
            </div>
          </div>
          <div class="contact-map reveal">
            <img src="assets/img/map.svg" alt="上海海辰智储科技有限公司位置示意图：港城路2366号，近外环线 A20" loading="lazy" />
            <div class="map-bar">
              <span>港城路2366号 · 外高桥保税区周边</span>
              <a class="link-arrow" href="https://ditu.amap.com/search?query=${encodeURIComponent(SITE.address)}" target="_blank" rel="noopener">高德地图</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- 关于我们 ---------------- */
  function viewAbout() {
    const services = [
      {
        ico: "warehouse",
        name: "仓储物流",
        desc: "8000平方米标准化仓库，配备24小时监控与室内专用消防设施，提供仓储租赁、仓储托管、分拣贴标、库内加工与库存管理服务。",
        points: ["8000㎡ 标准化仓库", "24小时监控 · 专用消防设施", "仓储租赁 · 托管 · 分拣"],
      },
      {
        ico: "box",
        name: "CFS（内装箱）",
        desc: "提供集装箱内装箱、加固、拍照、进港等一站式服务，覆盖一般货物、托盘货、棉布、桶类、挂衣、卷钢、小型轿车及大型设备等装箱方案。",
        points: ["内装箱 · 加固 · 拍照", "多品类装箱方案按需定制", "装箱指令与进港信息全程反馈"],
      },
      {
        ico: "route",
        name: "D/D（门到门）进出口运输",
        desc: "紧靠上海港外高桥一期至五期，近临中远、育浦、中海、宏生、创元、立昌等集装箱堆场，提供提箱、装箱、进港门到门运输。",
        points: ["提箱 · 装箱 · 进港", "覆盖外高桥各期码头", "门到门全链路跟踪"],
      },
      {
        ico: "truck",
        name: "社会货物运输",
        desc: "配备10部集卡车及多吨位铲车、夹包机、42吨集装箱正面吊，配备多名富有驾驶经验的特种车辆驾驶人员及维修工人。",
        points: ["10部集卡车", "42吨正面吊 2 部", "3吨铲车 8 部 · 夹包机 1 部"],
      },
      {
        ico: "globe",
        name: "货物代理",
        desc: "多名长期从事外贸进出口业务的操作人员，全部实行电脑联网办公、网上信息传输，具有高速办公效率，最大限度预防货运差错率。",
        points: ["专业外贸操作团队", "联网办公 · 网上信息传输", "降低货运差错率"],
      },
    ];

    const equip = [
      { num: "2", unit: "部", name: "42吨集装箱正面吊" },
      { num: "10", unit: "部", name: "集卡车" },
      { num: "8", unit: "部", name: "3吨铲车" },
      { num: "1", unit: "部", name: "7吨铲车" },
      { num: "1", unit: "部", name: "夹包机" },
    ];

    const flow = [
      "客户托书",
      "船公司现场放单取单",
      "车队到指定堆场提箱",
      "客户提供装箱信息",
      "发出装箱指令",
      "按装箱指令装箱",
      "审核装箱信息",
      "交于车队进港",
      "进港信息反馈客户",
    ];

    return `
      ${pageHero("关于我们", "专业现代化物流服务企业", "以市场为导向，以客户为中心。构建物流战略联盟各项服务，逐步发展现代化网络物流企业。")}

      <section class="section">
        <div class="container about-intro">
          <div class="prose reveal">
            <span class="eyebrow">COMPANY PROFILE</span>
            <h2 class="title-lg">上海海辰智储科技有限公司</h2>
            <p>上海海辰智储科技有限公司是专业现代化物流服务企业，以市场为导向，以客户为中心之经营理念。通过构建物流战略联盟各项服务，大力拓展现代化物流业务，逐步发展现代化网络物流企业。</p>
            <p>公司位于浦东港城路，拥有<span class="hl">8000平方米仓库</span>及<span class="hl">20000余平方米装箱、卸货场</span>。近临中远、育浦、中海、宏生、创元、立昌等集装箱堆场，紧靠上海港外高桥一期、二期、四期、五期。</p>
            <p>主营：CFS（内装箱）、D/D（门到门）进出口运输、社会货物运输、仓储、货物代理等业务。我们本着从一点一滴做起的经营理念——诚信、安全、快捷，为你履行“三百六十五天，天天营业；二十四小时，时时服务”。</p>
            <p>为满足集装箱堆存及仓库内装业务需要，公司目前配备42吨集装箱正面吊2部、7吨铲车1部、夹包机1部、3吨铲车8部、10部集卡车，具有多名富有驾驶经验的特种车辆驾驶人员及维修工人。公司具有多名长期从事外贸进出口业务操作的工作人员，全部实行电脑联网办公、网上信息传输，具有高速办公效率，能最大限度预防货运差错率，适应现代物流的操作需求。</p>
          </div>
          <div class="about-figure reveal">
            <div class="main"><img src="assets/img/wh-02.webp" alt="海辰智储仓库外观" loading="lazy" /></div>
            <div class="float-card">
              <span class="fc-num">20000<small style="font-size:14px">㎡</small></span>
              <span class="fc-txt">装箱、卸货场地<br />紧靠外高桥码头</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--paper" id="services">
        <div class="container">
          ${sectionHead("SERVICES", "服务项目", "仓储、内装箱、门到门运输、社会货物运输与货物代理，覆盖进出口物流全链路。", true)}
          <div class="service-list">
            ${services
              .map(
                (s, i) => `
              <div class="service-item reveal${i === services.length - 1 ? " service-item--wide" : ""}">
                <span class="s-ico">${icon(s.ico, 24)}</span>
                <div>
                  <h3>${s.name}</h3>
                  <p>${s.desc}</p>
                  <ul class="s-points">${s.points.map((p) => `<li>${p}</li>`).join("")}</ul>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead("EQUIPMENT", "设备与团队", "围绕集装箱堆存与仓库内装业务，配置专用设备与专业作业团队。")}
          <div class="equip-grid">
            ${equip
              .map(
                (e) => `
              <div class="equip reveal">
                <div class="eq-num">${e.num}<small>${e.unit}</small></div>
                <div class="eq-name">${e.name}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section section--paper">
        <div class="container">
          ${sectionHead("WORKFLOW", "操作流程", "从托书到进港反馈，全流程节点清晰可控，过程中可随时查询货物状态。")}
          <div class="flow">
            ${flow.map((f) => `<div class="flow-step reveal">${f}</div>`).join("")}
          </div>
          <p class="flow-note">※ 具体流程可根据客户实际业务与船公司要求调整，进仓与装箱信息支持客户在线查询。</p>
        </div>
      </section>

      <section class="section">
        <div class="container location-grid">
          <div class="location-map reveal">
            <a href="https://ditu.amap.com/search?query=${encodeURIComponent(SITE.address)}" target="_blank" rel="noopener">
              <img src="assets/img/map.svg" alt="海辰仓库位置示意图：港城路2366号，近外环线 A20 与江东路" loading="lazy" />
            </a>
          </div>
          <div class="location-info reveal">
            <span class="eyebrow">LOCATION</span>
            <h2 class="title-lg">公司位置</h2>
            <div class="li-row">${icon("pin", 20)}<div><span class="li-lbl">仓库地址</span>${SITE.address}</div></div>
            <div class="li-row">${icon("ship", 20)}<div><span class="li-lbl">码头位置</span>紧靠上海港外高桥一期、二期、四期、五期</div></div>
            <div class="li-row">${icon("layer", 20)}<div><span class="li-lbl">周边堆场</span>近临中远、育浦、中海、宏生、创元、立昌等集装箱堆场</div></div>
            <div class="li-row">${icon("phone", 20)}<div><span class="li-lbl">联系电话</span>${SITE.phone} · ${SITE.mobile}（${SITE.contact}）</div></div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px">
              <a class="btn btn--primary" href="https://ditu.amap.com/search?query=${encodeURIComponent(SITE.address)}" target="_blank" rel="noopener">查看地图</a>
              <a class="btn btn--ghost" href="#/contact">联系我们</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- 仓库展示 / 装箱方案 ---------------- */
  function galleryView(kind) {
    const isWarehouse = kind === "warehouse";
    const data = isWarehouse ? WAREHOUSE : PACKING;
    const cats = isWarehouse
      ? ["仓库整体图", "室内消防设施", "装箱卸货场地", "装箱卸货区域", "集装箱专用设备", "电子秤", "辅助通道"]
      : ["一般货物", "托盘类货物", "棉布类货物", "桶类货物", "挂衣类", "卷钢加固", "小型轿车", "钢管类", "大型设备与工程机械"];
    const hero = isWarehouse
      ? pageHero("仓库展示", "仓库与场地实景", "8000平方米仓库及20000余平方米装箱、卸货场，涵盖库区、消防设施、装卸场地与集装箱专用设备。")
      : pageHero("装箱方案", "多品类装箱与加固方案", "针对不同货物特性制定装箱与加固方案，保障货物在运输途中的安全与稳定。");
    const intro = isWarehouse
      ? "仓库内设专用消防设施与24小时监控，配套装箱卸货场地、集装箱堆场及42吨正面吊、铲车、电子秤等专用设备。"
      : "以下为部分已完成的装箱方案实拍，点击图片可查看大图；如需针对具体货物定制方案，欢迎联系我们。";

    return `
      ${hero}
      <section class="section section--tight">
        <div class="container">
          <p class="lead reveal" style="max-width:820px;margin-bottom:26px">${intro}</p>
          <div class="filter-bar reveal" id="filterBar">
            <button class="filter-chip is-active" data-cat="all">全部 <span class="cnt">${data.length}</span></button>
            ${cats
              .map((c) => {
                const n = data.filter((d) => d.cat === c).length;
                return n ? `<button class="filter-chip" data-cat="${c}">${c} <span class="cnt">${n}</span></button>` : "";
              })
              .join("")}
          </div>
          <div class="gallery" id="gallery">
            ${data
              .map(
                (d) => `
              <figure class="gallery-item reveal" data-cat="${d.cat}" data-src="${d.src}" data-title="${d.title}">
                <div class="gi-img"><img src="${d.src}" alt="${d.title}" loading="lazy" /></div>
                <figcaption class="gi-cap"><span>${d.title}</span><span class="tag">${d.cat}</span></figcaption>
              </figure>`
              )
              .join("")}
          </div>
        </div>
      </section>`;
  }

  const viewWarehouse = () => galleryView("warehouse");
  const viewPacking = () => galleryView("packing");

  /* ---------------- 客户查询 ---------------- */
  function viewQuery() {
    return `
      ${pageHero("客户查询", "CFS 客户查询", "输入进仓编号、货名或装箱信息，在线查询货物入库、出库与库存状态。")}
      <section class="section section--tight query-page">
        <div class="container">
          <div class="login-wrap" id="loginWrap">
            <div class="login-card reveal">
              <div class="lc-head">
                <span class="brand-mark">
                  <svg viewBox="0 0 56 56" aria-hidden="true">
                    <defs>
                      <linearGradient id="loginGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stop-color="#0b5fae" /><stop offset="1" stop-color="#12b5c9" />
                      </linearGradient>
                    </defs>
                    <rect width="56" height="56" rx="14" fill="url(#loginGrad)" />
                    <path d="M12 24.5 28 15l16 9.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
                    <rect x="15" y="25.5" width="26" height="15.5" rx="2" fill="none" stroke="#fff" stroke-width="2.3" />
                    <path d="M23.7 25.5v15.5M32.3 25.5v15.5" stroke="#fff" stroke-width="1.5" opacity=".75" />
                  </svg>
                </span>
                <h2>登录 CFS 查询系统</h2>
              </div>
              <p class="lc-sub">请输入您的查询账号，登录后可查询进仓与装箱信息。</p>
              <form id="loginForm" novalidate>
                <div class="field">
                  <label for="loginUser">用户名</label>
                  <input id="loginUser" name="user" type="text" autocomplete="username" placeholder="请输入用户名" required />
                </div>
                <div class="field">
                  <label for="loginPass">密码</label>
                  <input id="loginPass" name="pass" type="password" autocomplete="current-password" placeholder="请输入密码" required />
                </div>
                <p class="form-msg" id="loginMsg" role="alert"></p>
                <button class="btn btn--primary btn--block" type="submit" style="margin-top:6px">${icon("lock", 18)}登录查询</button>
              </form>
              <div class="demo-note">
                演示账号：<strong>XHGJ</strong> &nbsp;密码：<strong>000</strong><br />
                示例进仓编号：<strong>XH00733</strong>（登录后可查询）
              </div>
            </div>
          </div>

          <div class="query-panel" id="queryPanel" hidden>
            <div class="panel-user">
              <div class="pu-left">${icon("user", 20)}<span>当前用户：<b id="curUser">—</b></span></div>
              <button class="btn btn--sm" type="button" id="logoutBtn">退出登录</button>
            </div>

            <div class="panel-card">
              <div class="tabs" role="tablist">
                <button class="tab is-active" type="button" data-tab="in" role="tab" aria-selected="true">进仓查询</button>
                <button class="tab" type="button" data-tab="pack" role="tab" aria-selected="false">装箱查询</button>
              </div>

              <form class="query-form" id="formIn">
                <div class="field">
                  <label for="inCargo">按货名查询</label>
                  <input id="inCargo" name="cargo" type="text" placeholder="如：配件" />
                </div>
                <div class="field">
                  <label for="inNo">按进仓编号</label>
                  <input id="inNo" name="no" type="text" placeholder="如：XH00733" />
                </div>
                <div class="field">
                  <label for="inStatus">按货物状态</label>
                  <select id="inStatus" name="status">
                    <option value="all">全部</option>
                    <option value="stock">有库存</option>
                    <option value="clear">无库存</option>
                  </select>
                </div>
                <div class="field">
                  <label for="inDateFrom">进仓日期（起）</label>
                  <input id="inDateFrom" name="from" type="date" />
                </div>
                <div class="field">
                  <label for="inDateTo">进仓日期（止）</label>
                  <input id="inDateTo" name="to" type="date" />
                </div>
                <div class="qf-actions">
                  <button class="btn btn--primary" type="submit">${icon("search", 18)}查询</button>
                  <button class="btn btn--ghost" type="reset">重置</button>
                </div>
              </form>

              <form class="query-form" id="formPack" hidden>
                <div class="field">
                  <label for="pkVoyage">按航次查询</label>
                  <input id="pkVoyage" name="voyage" type="text" placeholder="如：2609E" />
                </div>
                <div class="field">
                  <label for="pkBl">按提单号</label>
                  <input id="pkBl" name="bl" type="text" placeholder="如：XH2609016" />
                </div>
                <div class="field">
                  <label for="pkCtn">按箱号查询</label>
                  <input id="pkCtn" name="ctn" type="text" placeholder="如：TGHU1234567" />
                </div>
                <div class="field">
                  <label for="pkFrom">集港日期（起）</label>
                  <input id="pkFrom" name="from" type="date" />
                </div>
                <div class="field">
                  <label for="pkTo">集港日期（止）</label>
                  <input id="pkTo" name="to" type="date" />
                </div>
                <div class="qf-actions">
                  <button class="btn btn--primary" type="submit">${icon("search", 18)}查询</button>
                  <button class="btn btn--ghost" type="reset">重置</button>
                </div>
              </form>

              <div class="qf-note">
                提示：可组合多个条件精确查询；进仓编号示例 <code>XH00733</code>，装箱航次示例 <code>2609E</code>。
              </div>
            </div>

            <div class="panel-card result-card" id="resultCard" hidden>
              <div class="result-head">
                <h3 id="resultTitle">查询结果</h3>
                <span class="rh-meta" id="resultMeta"></span>
              </div>
              <div id="resultBody"></div>
            </div>

            <p style="font-size:13px;color:var(--muted-2);line-height:1.8">
              ※ 当前预览版本使用示例数据展示查询功能，正式上线后可对接 CFS 系统实时数据；如查询不到记录，请致电 ${SITE.phone} 核实。
            </p>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- 联系我们 ---------------- */
  function viewContact() {
    const cards = [
      { ico: "pin", label: "仓库地址", value: SITE.address },
      { ico: "phone", label: "联系电话", value: `${SITE.phone}<br />${SITE.mobile}（${SITE.contact}）`, href: "tel:02158635193" },
      { ico: "mail", label: "电子邮箱", value: SITE.email, href: `mailto:${SITE.email}` },
    ];
    const rows = [
      ["公司名称", SITE.company],
      ["仓库地址", SITE.address],
      ["联系人", SITE.contact],
      ["手机", `<a href="tel:${SITE.mobile}">${SITE.mobile}</a>`],
      ["电话", `<a href="tel:02158635193">${SITE.phone}</a>`],
      ["传真", SITE.fax],
      ["邮编", SITE.zip],
      ["邮箱", `<a href="mailto:${SITE.email}">${SITE.email}</a>`],
      ["营业时间", SITE.hours],
    ];

    return `
      ${pageHero("联系我们", "欢迎来电或到库考察", "仓库位于上海市浦东新区港城路2366号，紧靠外高桥码头，365天营业、24小时时时服务。")}
      <section class="section">
        <div class="container">
          <div class="contact-cards">
            ${cards
              .map(
                (c) => `
              <div class="ccard reveal">
                <span class="cc-ico">${icon(c.ico, 22)}</span>
                <span class="cc-label">${c.label}</span>
                <span class="cc-value">${c.href ? `<a href="${c.href}">${c.value}</a>` : c.value}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section section--tight">
        <div class="container contact-detail">
          <div class="reveal">
            <span class="eyebrow">CONTACT INFO</span>
            <h2 class="title-lg" style="margin-bottom:18px">联系方式</h2>
            <dl class="info-table">
              ${rows
                .map((r) => `<div class="info-row"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`)
                .join("")}
            </dl>
            <div class="hours-card">
              ${icon("clock", 26)}
              <div><strong>365天营业 · 24小时时时服务</strong><span>节假日照常作业，进出仓请提前预约</span></div>
            </div>
          </div>
          <div class="reveal">
            <div class="location-map">
              <a href="https://ditu.amap.com/search?query=${encodeURIComponent(SITE.address)}" target="_blank" rel="noopener">
                <img src="assets/img/map.svg" alt="海辰仓库位置示意图：港城路2366号，紧靠外高桥码头" loading="lazy" />
              </a>
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px">
              <a class="btn btn--primary" href="https://ditu.amap.com/search?query=${encodeURIComponent(SITE.address)}" target="_blank" rel="noopener">在高德地图中查看</a>
              <a class="btn btn--ghost" href="#/query">客户查询</a>
            </div>
            <p style="font-size:13.5px;color:var(--muted);margin-top:14px;line-height:1.8">驾车路线：外环线（A20）→ 港城路出口 → 沿港城路向南 → 江东路口附近；仓库紧靠外高桥一期、二期、四期、五期码头。</p>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- 路由 ---------------- */
  const routes = {
    home: { view: viewHome, path: "" },
    about: { view: viewAbout, path: "about" },
    query: { view: viewQuery, path: "query" },
    warehouse: { view: viewWarehouse, path: "warehouse" },
    packing: { view: viewPacking, path: "packing" },
    contact: { view: viewContact, path: "contact" },
  };

  function currentRoute() {
    const raw = location.hash.replace(/^#\/?/, "").split("?")[0];
    return routes[raw] ? raw : "home";
  }

  function updateNav(route) {
    document.querySelectorAll(".nav-link, .mobile-nav .m-link").forEach((a) => {
      const target = a.getAttribute("href").replace(/^#\/?/, "");
      const key = target === "" ? "home" : target;
      a.classList.toggle("active", key === route);
    });
  }

  function render() {
    const route = currentRoute();
    app.innerHTML = routes[route].view();
    document.title = TITLES[route];
    updateNav(route);
    closeMobileNav();
    window.scrollTo(0, 0);
    initCommon();
    if (route === "home") initHome();
    if (route === "warehouse" || route === "packing") initGallery();
    if (route === "query") initQuery();
  }

  /* ---------------- 通用交互 ---------------- */
  function initCommon() {
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  function initHome() {
    /* 轮播 */
    const slides = Array.from(document.querySelectorAll(".hero-slide"));
    const dots = Array.from(document.querySelectorAll(".hero-dots button"));
    const idxEl = document.getElementById("heroIndex");
    if (slides.length) {
      let index = 0;
      let timer = null;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const show = (i) => {
        index = (i + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle("is-active", k === index));
        dots.forEach((d, k) => d.classList.toggle("is-active", k === index));
        if (idxEl) idxEl.textContent = String(index + 1).padStart(2, "0");
      };
      const start = () => {
        if (reduce || timer) return;
        timer = setInterval(() => show(index + 1), 5500);
      };
      const stop = () => {
        clearInterval(timer);
        timer = null;
      };

      dots.forEach((d) =>
        d.addEventListener("click", () => {
          stop();
          show(Number(d.dataset.slide));
          start();
        })
      );
      const prev = document.getElementById("heroPrev");
      const next = document.getElementById("heroNext");
      if (prev) prev.addEventListener("click", () => { stop(); show(index - 1); start(); });
      if (next) next.addEventListener("click", () => { stop(); show(index + 1); start(); });

      const hero = document.getElementById("hero");
      hero.addEventListener("mouseenter", stop);
      hero.addEventListener("mouseleave", start);
      hero.addEventListener("focusin", stop);
      hero.addEventListener("focusout", start);

      /* 触摸滑动 */
      let startX = null;
      hero.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) { stop(); show(index + (dx < 0 ? 1 : -1)); start(); }
        startX = null;
      });

      start();
    }

    /* 仓库横向滚动 */
    const scroller = document.getElementById("stripScroller");
    const sp = document.getElementById("stripPrev");
    const sn = document.getElementById("stripNext");
    if (scroller && sp && sn) {
      const step = () => Math.max(280, scroller.clientWidth * 0.8);
      sp.addEventListener("click", () => scroller.scrollBy({ left: -step(), behavior: "smooth" }));
      sn.addEventListener("click", () => scroller.scrollBy({ left: step(), behavior: "smooth" }));
    }
  }

  /* ---------------- 画廊筛选 + 灯箱 ---------------- */
  let lb = null;
  let lbList = [];
  let lbIndex = 0;

  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "图片查看");
    lb.innerHTML = `
      <button class="lb-close" type="button" aria-label="关闭">✕</button>
      <button class="lb-prev" type="button" aria-label="上一张">‹</button>
      <button class="lb-next" type="button" aria-label="下一张">›</button>
      <figure><img alt="" /><figcaption></figcaption></figure>
      <div class="lb-counter"></div>`;
    document.body.appendChild(lb);

    lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lb.querySelector(".lb-prev").addEventListener("click", () => moveLightbox(-1));
    lb.querySelector(".lb-next").addEventListener("click", () => moveLightbox(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") moveLightbox(-1);
      if (e.key === "ArrowRight") moveLightbox(1);
    });
    return lb;
  }

  function openLightbox(list, i) {
    ensureLightbox();
    lbList = list;
    lbIndex = i;
    paintLightbox();
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  function moveLightbox(d) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + d + lbList.length) % lbList.length;
    paintLightbox();
  }
  function paintLightbox() {
    const item = lbList[lbIndex];
    const img = lb.querySelector("img");
    img.src = item.src;
    img.alt = item.title;
    lb.querySelector("figcaption").textContent = item.title;
    lb.querySelector(".lb-counter").textContent = `${String(lbIndex + 1).padStart(2, "0")} / ${String(lbList.length).padStart(2, "0")}`;
  }

  function initGallery() {
    const gallery = document.getElementById("gallery");
    const bar = document.getElementById("filterBar");
    if (!gallery) return;

    const items = Array.from(gallery.querySelectorAll(".gallery-item"));

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      bar.querySelectorAll(".filter-chip").forEach((b) => b.classList.toggle("is-active", b === btn));
      const cat = btn.dataset.cat;
      items.forEach((it) => {
        it.style.display = cat === "all" || it.dataset.cat === cat ? "" : "none";
      });
    });

    gallery.addEventListener("click", (e) => {
      const fig = e.target.closest(".gallery-item");
      if (!fig) return;
      const visible = items.filter((it) => it.style.display !== "none");
      openLightbox(
        visible.map((v) => ({ src: v.dataset.src, title: v.dataset.title })),
        visible.indexOf(fig)
      );
    });
  }

  /* ---------------- 客户查询 ---------------- */
  const LOGIN_KEY = "hc_cfs_user";

  function initQuery() {
    const loginWrap = document.getElementById("loginWrap");
    const panel = document.getElementById("queryPanel");
    const loginForm = document.getElementById("loginForm");
    const msg = document.getElementById("loginMsg");
    const curUser = document.getElementById("curUser");

    const fmt = (n) => Number(n).toLocaleString("zh-CN");

    const showPanel = (user) => {
      loginWrap.hidden = true;
      panel.hidden = false;
      curUser.textContent = user;
    };

    const saved = sessionStorage.getItem(LOGIN_KEY);
    if (saved) showPanel(saved);

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("loginUser").value.trim();
      const pass = document.getElementById("loginPass").value;
      if (!user || !pass) {
        msg.className = "form-msg";
        msg.textContent = "请输入用户名和密码";
        return;
      }
      if (user.toUpperCase() === CFS_ACCOUNT.user && pass === CFS_ACCOUNT.password) {
        sessionStorage.setItem(LOGIN_KEY, user.toUpperCase());
        msg.textContent = "";
        showPanel(user.toUpperCase());
      } else {
        msg.className = "form-msg";
        msg.textContent = "用户名或密码不正确，请核对后重试";
      }
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      sessionStorage.removeItem(LOGIN_KEY);
      panel.hidden = true;
      loginWrap.hidden = false;
      loginForm.reset();
      msg.textContent = "";
      loginWrap.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    /* 标签切换 */
    const tabs = Array.from(document.querySelectorAll(".tab"));
    const formIn = document.getElementById("formIn");
    const formPack = document.getElementById("formPack");
    const resultCard = document.getElementById("resultCard");
    const resultTitle = document.getElementById("resultTitle");
    const resultMeta = document.getElementById("resultMeta");
    const resultBody = document.getElementById("resultBody");

    let activeTab = "in";

    tabs.forEach((t) =>
      t.addEventListener("click", () => {
        activeTab = t.dataset.tab;
        tabs.forEach((x) => {
          const on = x === t;
          x.classList.toggle("is-active", on);
          x.setAttribute("aria-selected", on ? "true" : "false");
        });
        formIn.hidden = activeTab !== "in";
        formPack.hidden = activeTab !== "pack";
        resultCard.hidden = true;
      })
    );

    const empty = (title, tip) => `
      <div class="empty-state">
        <strong>${title}</strong>
        <p>${tip}</p>
      </div>`;

    const renderIn = (rows) => {
      if (!rows.length) return empty("未查询到进仓记录", "请核对进仓编号或调整货名、日期范围后重试。");
      const total = rows.reduce(
        (a, r) => ({
          inPcs: a.inPcs + r.inPcs,
          inVol: a.inVol + r.inVol,
          outPcs: a.outPcs + r.outPcs,
          stockPcs: a.stockPcs + r.stockPcs,
        }),
        { inPcs: 0, inVol: 0, outPcs: 0, stockPcs: 0 }
      );
      return `
        <div class="table-scroll">
          <table class="data">
            <thead><tr>
              <th>进仓日期</th><th>进仓编号</th><th>货物状态</th><th>客户</th><th>送货单位</th><th>货名</th>
              <th>入库件数</th><th>入库体积</th><th>出库件数</th><th>库存件数</th><th>备注</th>
            </tr></thead>
            <tbody>
              ${rows
                .map(
                  (r) => `<tr>
                    <td>${r.date}</td>
                    <td><b>${r.no}</b></td>
                    <td><span class="status">${r.status}</span></td>
                    <td>${r.client}</td>
                    <td>${r.shipper}</td>
                    <td>${r.cargo}</td>
                    <td class="num">${fmt(r.inPcs)}</td>
                    <td class="num">${r.inVol}</td>
                    <td class="num">${fmt(r.outPcs)}</td>
                    <td class="num">${fmt(r.stockPcs)}</td>
                    <td>${r.remark}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <p class="table-hint">← 左右滑动查看完整表格 →</p>
        <div class="totals">
          <span>进仓件数：<b>${fmt(total.inPcs)}</b></span>
          <span>进仓体积：<b>${total.inVol.toFixed(4)}</b></span>
          <span>出库件数：<b>${fmt(total.outPcs)}</b></span>
          <span>库存件数：<b>${fmt(total.stockPcs)}</b></span>
        </div>`;
    };

    const renderPack = (rows) => {
      if (!rows.length) return empty("未查询到装箱记录", "请核对航次、提单号或箱号后重试。");
      return `
        <div class="table-scroll">
          <table class="data">
            <thead><tr>
              <th>航次</th><th>提单号</th><th>箱号</th><th>集港日期</th><th>进仓编号</th><th>货名</th><th>件数</th><th>体积</th><th>状态</th>
            </tr></thead>
            <tbody>
              ${rows
                .map(
                  (r) => `<tr>
                    <td>${r.voyage}</td>
                    <td>${r.bl}</td>
                    <td><b>${r.ctn}</b></td>
                    <td>${r.portDate}</td>
                    <td>${r.inNo}</td>
                    <td>${r.cargo}</td>
                    <td class="num">${fmt(r.pcs)}</td>
                    <td class="num">${r.vol}</td>
                    <td><span class="status">${r.status}</span></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <p class="table-hint">← 左右滑动查看完整表格 →</p>`;
    };

    const contains = (v, q) => String(v || "").toLowerCase().includes(q.toLowerCase());
    const inRange = (d, from, to) => (!from || d >= from) && (!to || d <= to);

    formIn.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(formIn);
      const cargo = String(fd.get("cargo") || "").trim();
      const no = String(fd.get("no") || "").trim();
      const status = fd.get("status");
      const from = fd.get("from");
      const to = fd.get("to");

      const rows = CFS_IN_RECORDS.filter((r) => {
        if (cargo && !contains(r.cargo, cargo)) return false;
        if (no && !contains(r.no, no)) return false;
        if (status === "stock" && r.stockPcs <= 0) return false;
        if (status === "clear" && r.stockPcs > 0) return false;
        if (!inRange(r.date, from, to)) return false;
        return true;
      });

      resultTitle.textContent = "进仓查询结果";
      resultMeta.textContent = `共 ${rows.length} 条记录`;
      resultBody.innerHTML = renderIn(rows);
      resultCard.hidden = false;
      resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    formPack.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(formPack);
      const voyage = String(fd.get("voyage") || "").trim();
      const bl = String(fd.get("bl") || "").trim();
      const ctn = String(fd.get("ctn") || "").trim();
      const from = fd.get("from");
      const to = fd.get("to");

      const rows = CFS_PACK_RECORDS.filter((r) => {
        if (voyage && !contains(r.voyage, voyage)) return false;
        if (bl && !contains(r.bl, bl)) return false;
        if (ctn && !contains(r.ctn, ctn)) return false;
        if (!inRange(r.portDate, from, to)) return false;
        return true;
      });

      resultTitle.textContent = "装箱查询结果";
      resultMeta.textContent = `共 ${rows.length} 条记录`;
      resultBody.innerHTML = renderPack(rows);
      resultCard.hidden = false;
      resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    [formIn, formPack].forEach((f) =>
      f.addEventListener("reset", () => {
        window.setTimeout(() => { resultCard.hidden = true; }, 0);
      })
    );
  }

  /* ---------------- 移动端导航 / 全局 ---------------- */
  function closeMobileNav() {
    document.body.classList.remove("nav-open");
    const t = document.getElementById("navToggle");
    if (t) t.setAttribute("aria-expanded", "false");
  }

  const navToggle = document.getElementById("navToggle");
  navToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  });

  document.getElementById("mobileNav").addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMobileNav();
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* 滚动：页头阴影 + 返回顶部 */
  const header = document.getElementById("siteHeader");
  const toTop = document.getElementById("toTop");
  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle("is-scrolled", y > 8);
    toTop.classList.toggle("is-visible", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  window.addEventListener("hashchange", render);
  render();
})();
