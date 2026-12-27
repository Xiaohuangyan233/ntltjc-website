/* Longteng static website — front-end interactions only, no backend. */

const PRODUCTS = {
  stone: {
    name: "超薄石材加工",
    tag: "石材饰面",
    image: "assets/images/product-stone-processing.jpg",
    alt: "超薄石材切割生产线上的石材板材",
    lead: "专注超薄石材的精密切割与定尺加工，让天然石材以更轻、更平整的形态进入建筑空间。",
    features: [
      "自研石材切割设备，可批量生产标准厚度的超薄石材。",
      "切割精度高，背面平整，尺寸一致性更易控制。",
      "常规加工厚度 5–10mm，最薄可达 3mm。",
      "最大加工幅面 800×3000mm，适合大板连续排版。"
    ],
    specs: [
      ["常规加工厚度", "5–10 mm"],
      ["最薄可加工厚度", "可达 3 mm"],
      ["最大加工幅面", "800 × 3000 mm"],
      ["加工对象", "大理石等天然石材板材"]
    ]
  },
  stone8: {
    name: "8mm 超薄石材加工",
    tag: "石材饰面",
    image: "assets/images/product-8mm-stone.jpg",
    alt: "建筑外墙转角处的超薄石材饰面细节",
    lead: "适用于建筑外墙装饰的超薄石材产品，在保留天然纹理的同时，减薄厚度、降低自重，让立面选材更从容。",
    features: [
      "8mm 系列，面向建筑外墙装饰应用。",
      "相较传统厚板，降低饰面自重与运输、安装负担。",
      "可采用专用粘结或复合体系安装，减少墙面构造占用。",
      "天然纹理与色彩适合大面积连续立面，更易控制整体色差。"
    ],
    specs: [
      ["产品系列", "8mm 超薄石材"],
      ["应用方向", "建筑外墙 / 外墙饰面"],
      ["安装方式", "专用粘结或复合成系统"],
      ["饰面选择", "按项目确定石材品种与表面效果"]
    ]
  },
  granite: {
    name: "超薄花岗岩加工",
    tag: "石材饰面",
    image: "assets/images/product-granite.jpg",
    alt: "游标卡尺测量超薄花岗岩板厚度",
    lead: "将天然花岗岩加工成轻薄饰面板，保留花岗岩的硬朗质感，同时降低建筑外立面的附加荷载。",
    features: [
      "轻薄化加工，减少传统厚板干挂带来的结构负担。",
      "保留天然花岗岩的纹理、色泽与耐候质感。",
      "占用构造空间更小，适合新建与改造项目。",
      "可按项目确认厚度、规格与表面效果。"
    ],
    specs: [
      ["材料", "天然花岗岩"],
      ["加工方式", "轻薄化精密切割"],
      ["参考厚度", "5–10 mm（按项目确认）"],
      ["应用方向", "建筑外墙 / 室内外饰面"]
    ]
  },
  pu: {
    name: "聚氨酯保温一体板",
    tag: "保温装饰一体板",
    image: "assets/images/product-polyurethane.jpg",
    alt: "超薄石材复合聚氨酯保温一体板样品",
    lead: "以超薄石材为饰面、聚氨酯为保温芯材的复合一体板，把装饰与保温放进同一块板材。",
    features: [
      "重量轻、操作施工方便，轻、牢、暖的特点突出。",
      "保温与装饰一次完成，减少施工环节与综合成本。",
      "减轻建筑自重，保护楼体结构，延长建筑物的使用年限。",
      "吸水率低，抗渗防裂，多层复合结构兼顾保温与强度。",
      "可与专用扣件配套，施工方便，安全性能好。"
    ],
    specs: [
      ["饰面层", "超薄石材"],
      ["保温芯材", "聚氨酯"],
      ["结构形式", "多层复合"],
      ["安装方式", "粘结 + 专用扣件配套"],
      ["应用方向", "建筑外墙保温装饰"]
    ]
  },
  ceramic: {
    name: "陶瓷发泡保温一体板",
    tag: "保温装饰一体板",
    image: "assets/images/product-ceramic-foam.jpg",
    alt: "超薄石材复合陶瓷发泡保温一体板样品",
    lead: "以发泡陶瓷为芯材，经 1200℃ 以上高温煅烧，兼具 A1 级防火、低导热与稳定耐久的表现。",
    features: [
      "热传导率低，不燃、防火，燃烧性能为 A1 级。",
      "经高温煅烧而成，耐久性好，可适应长期使用。",
      "相容性好，吸水率极低，与水泥砂浆、饰面砖等粘结可靠。",
      "在暴晒、冷热剧变、风雨等气候条件下不易变形、老化或开裂。",
      "单面复合 / 双面复合夹芯可选，饰面效果按需定制。"
    ],
    specs: [
      ["类型", "单面复合 / 双面复合夹芯"],
      ["保温层", "发泡陶瓷"],
      ["防火级别", "A1 级"],
      ["密度", "250–280 kg/m³"],
      ["导热系数", "0.08–0.10 W/(m·K)"],
      ["抗拉强度", "≥0.25 MPa"],
      ["蓄热系数", "≥1.40 W/(m²·K)"],
      ["吸水率（V/V）", "≤8%"]
    ]
  },
  rockwool: {
    name: "岩棉保温一体板",
    tag: "保温装饰一体板",
    image: "assets/images/product-rock-wool.jpg",
    alt: "超薄石材复合岩棉保温一体板样品",
    lead: "以岩棉为保温芯材的超薄石材复合一体板，兼顾保温、防火与装饰表现，适合有更高防火要求的外墙系统。",
    features: [
      "采用多层复合结构，保温性能好、强度高、重量轻。",
      "吸水率低，抗渗防裂性能好，耐水性与耐火性兼顾。",
      "耐老化、不易褪色，自身压力轻，不易因荷载过大而脱落。",
      "可与专用扣件配套，施工简单，有效缩短工期。",
      "与传统干挂石材相比，资源利用率与综合性价比更高。"
    ],
    specs: [
      ["饰面层", "超薄石材"],
      ["保温芯材", "岩棉"],
      ["结构形式", "多层复合"],
      ["安装方式", "粘结 + 专用扣件配套"],
      ["应用方向", "建筑外墙保温装饰"]
    ]
  },
  gold: {
    name: "真金保温一体板",
    tag: "保温装饰一体板",
    image: "assets/images/product-true-gold.jpg",
    alt: "超薄石材复合真金保温一体板样品",
    lead: "以热固型聚苯板为芯材的真金板复合体系，兼顾防火、保温、透气与尺寸稳定性。",
    features: [
      "防火性能优越，燃烧分级为 A2。",
      "导热系数低，保温效率高，有助于节约长期使用能耗。",
      "绿色节能环保，具有透气而不透水的性能。",
      "密度小，抗压强度、韧性与尺寸稳定性兼顾。",
      "施工效率高、易于切割，用于保温装饰一体板可节约造价。"
    ],
    specs: [
      ["芯材", "真金板（热固型聚苯板）"],
      ["表观密度", "41 kg/m³"],
      ["压缩强度", "0.2 MPa"],
      ["垂直板面抗压强度", "0.3 MPa"],
      ["导热系数", "0.033 W/(m·K)"],
      ["尺寸稳定性", "0.4%"],
      ["吸水率（V/V）", "2.0%"],
      ["燃烧分级", "A2"],
      ["热固型指数", "0.2"]
    ]
  }
};

const ARTICLES = {
  system: {
    meta: "系统方案 · 约 4 分钟阅读 · 旧站资料整理",
    title: "装饰与保温，如何在一套外墙系统里完成？",
    paragraphs: [
      "传统外墙往往把保温与饰面拆成两道工序：先做保温层，再做饰面层，界面多、工序交叉，最终效果也更依赖现场管理。",
      "保温装饰一体板的思路，是在工厂端把饰面层、保温芯材与连接构造预制为完整板材，再整体安装到墙体上。以超薄石材饰面为例，系统通常由粘结层、超薄石材、增强层、锚固件、密封材料以及金属配件等组成。",
      "这种集成方式的价值，不只是“少做一道工序”。更轻的饰面可以减轻墙体负担；工厂预制让饰面质量与板材平整度更易控制；现场施工的组织也更简洁。",
      "芯材可以按项目需求选择。聚氨酯强调轻量与保温，岩棉兼顾防火与耐候，陶瓷发泡具备 A1 级不燃特性，真金板则兼顾 A2 级防火与低导热系数。不同材料的密度、强度和适用构造并不相同，需要结合建筑高度、基层条件、当地节能与防火规范综合判断。",
      "选型时，建议先明确项目所在地的气候分区、目标节能指标、防火等级和立面效果，再用样板验证色彩、纹理与拼缝。对旧楼改造项目，还应把原墙体承载能力与基层处理纳入方案。具体构造与施工应由专业设计单位确认。"
    ]
  },
  thin: {
    meta: "选材百科 · 约 3 分钟阅读 · 旧站资料整理",
    title: "超薄石材，究竟能加工到多薄？",
    paragraphs: [
      "把天然石材做薄，核心是“精密切割 + 复合增强”。通常所说的超薄石材，多指厚度约 10mm 以下的石材饰面板。厚度下降后，自重、运输和安装难度都会随之降低。",
      "在原站技术资料中，砻腾专注超薄石材切割加工，常规加工厚度为 5–10mm，最薄可达 3mm，最大加工幅面为 800×3000mm。通过自主研发的切割设备，可批量生产标准厚度的超薄大理石，并保持较高的切割精度与平整的背面。",
      "不过，越薄越需要关注成品表现。单层薄板的抗弯与抗冲击能力有限，因此常与瓷砖、铝蜂窝、花岗岩或其他基材复合，以改善抗弯、抗折等性能，也降低运输与安装过程中的破损风险。",
      "超薄石材的应用也不只外墙。它可以粘贴在室内墙面、吊顶、地面或透光基材上；与保温材料复合后，则可形成装饰与保温一体化的外墙系统。",
      "实际选型时，材质、纹理、规格与厚度需要一起考虑。最薄能力并不代表所有石材、所有规格都适用，建议在批量加工前先行打样确认。"
    ]
  },
  process: {
    meta: "工艺解析 · 约 3 分钟阅读 · 旧站资料整理",
    title: "从荒料到规格板：石材加工的基本流程",
    paragraphs: [
      "一块天然石材从矿山到建筑立面，要经过一系列加工环节。了解这些环节，有助于解释为什么同一品种的石材会在纹理、色差、平整度与交期上存在差异。",
      "加工从荒料选择开始。毛料经修边整形后进入锯切，形成大板，再根据表面瑕疵与纹理进行拼接、补胶和加网，随后经过磨机逐级打磨、抛光，最后检验入库。",
      "石材的表面效果并不只有“光亮”一种。光面平整透光，哑光更克制柔和，仿古、火烧、喷砂、酸洗、荔枝面、拉丝面与自然断裂面，则分别带来不同的触感与光影。",
      "超薄石材会在后续加工中进一步减薄。此时对切割精度、厚度公差与背面平整度的要求更高，因为这些问题会直接影响复合质量、运输破损率与现场安装效果。",
      "对工程采购而言，早期确认色板、排版方式、表面效果与验收标准，通常比单纯比较单价更能减少后期返工。"
    ]
  },
  care: {
    meta: "维护指南 · 约 2 分钟阅读 · 旧站资料整理",
    title: "超薄石材的日常护理，为什么值得提前做？",
    paragraphs: [
      "天然石材的质感来自其矿物纹理与孔隙结构，也正因为如此，它比很多人想象中更需要被正确对待。长时间不维护，表面可能因灰尘、水渍与不当清洁而变暗、变粗糙。",
      "日常清洁应优先选择适合石材的中性专用清洁剂。避免随意使用强酸、强碱或含磨料的清洁用品，也不要长期让积水停留在接缝与表面。浅色石材更应做到及时清理。",
      "对于超薄石材复合板，还要避免尖锐物撞击饰面边缘与板缝；发现局部污染时尽早处理，避免污渍向纹理深处渗透。",
      "从选材、安装到使用，养护逻辑其实是一致的：减少不必要的水与污染停留，使用合适的清洁方式，并定期检查接缝与表面状态。提前做对这些小事，往往比后期修复更省力。"
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const header = document.getElementById("site-header");
  const nav = document.getElementById("primary-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navScrim = document.getElementById("nav-scrim");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Sticky header ---------- */
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const closeNav = () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开导航菜单");
    navScrim.hidden = true;
    body.classList.remove("nav-open");
  };

  const openNav = () => {
    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "关闭导航菜单");
    navScrim.hidden = false;
    body.classList.add("nav-open");
  };

  if (navToggle && nav && navScrim) {
    navToggle.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) closeNav();
      else openNav();
    });

    navScrim.addEventListener("click", closeNav);

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 1081px)");
    const handleDesktopChange = (event) => {
      if (event.matches) closeNav();
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleDesktopChange);
    else desktopQuery.addListener(handleDesktopChange);
  }

  /* ---------- Active section highlighting ---------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const linkedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveSection = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window && linkedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: [0, 0.08, 0.2] }
    );
    linkedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- Reveal on scroll ---------- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------- Product category filter ---------- */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const productCards = Array.from(document.querySelectorAll(".product-card"));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      productCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  /* ---------- Dialogs ---------- */
  const productDialog = document.getElementById("product-dialog");
  const articleDialog = document.getElementById("article-dialog");
  let lastDialogTrigger = null;

  const syncDialogBody = () => {
    const open = Boolean(document.querySelector("dialog[open]"));
    body.classList.toggle("modal-open", open);
  };

  const openDialog = (dialog, trigger) => {
    lastDialogTrigger = trigger || null;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    syncDialogBody();
  };

  const closeDialog = (dialog) => {
    if (typeof dialog.close === "function") dialog.close();
    else {
      dialog.removeAttribute("open");
      syncDialogBody();
    }
  };

  const populateProduct = (key) => {
    const product = PRODUCTS[key];
    if (!product || !productDialog) return false;
    const image = document.getElementById("product-dialog-image");
    const title = document.getElementById("product-dialog-title");
    const tag = document.getElementById("product-dialog-tag");
    const lead = document.getElementById("product-dialog-lead");
    const features = document.getElementById("product-dialog-features");
    const specs = document.getElementById("product-dialog-specs");

    image.src = product.image;
    image.alt = product.alt;
    tag.textContent = product.tag;
    title.textContent = product.name;
    lead.textContent = product.lead;
    features.replaceChildren(
      ...product.features.map((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        return item;
      })
    );
    specs.replaceChildren(
      ...product.specs.map(([label, value]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        row.append(dt, dd);
        return row;
      })
    );
    productDialog.dataset.product = key;
    return true;
  };

  const productButtons = Array.from(document.querySelectorAll("button[data-product]"));
  productButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!productDialog || !populateProduct(button.dataset.product)) return;
      openDialog(productDialog, button);
      const closeButton = productDialog.querySelector(".modal-close");
      if (closeButton) closeButton.focus({ preventScroll: true });
    });
  });

  const populateArticle = (key) => {
    const article = ARTICLES[key];
    if (!article || !articleDialog) return false;
    document.getElementById("article-dialog-meta").textContent = article.meta;
    document.getElementById("article-dialog-title").textContent = article.title;
    const articleBody = document.getElementById("article-dialog-body");
    articleBody.replaceChildren(
      ...article.paragraphs.map((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        return p;
      })
    );
    return true;
  };

  const articleButtons = Array.from(document.querySelectorAll("button[data-article]"));
  articleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!articleDialog || !populateArticle(button.dataset.article)) return;
      openDialog(articleDialog, button);
      const closeButton = articleDialog.querySelector(".modal-close");
      if (closeButton) closeButton.focus({ preventScroll: true });
    });
  });

  [productDialog, articleDialog].forEach((dialog) => {
    if (!dialog) return;
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      syncDialogBody();
      if (lastDialogTrigger && document.contains(lastDialogTrigger)) {
        lastDialogTrigger.focus({ preventScroll: true });
      }
      lastDialogTrigger = null;
    });
    dialog.querySelectorAll("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => closeDialog(dialog));
    });
  });

  /* ---------- Inquiry form: compose an SMS locally ---------- */
  const form = document.getElementById("inquiry-form");
  const nameField = document.getElementById("field-name");
  const contactField = document.getElementById("field-contact");
  const productField = document.getElementById("field-product");
  const smsToField = document.getElementById("field-sms-to");
  const messageField = document.getElementById("field-message");
  const formStatus = document.getElementById("form-status");
  const copyButton = document.getElementById("copy-inquiry");
  const inquireButton = document.getElementById("product-inquire");

  const getRecipient = () => {
    const phone = smsToField ? smsToField.value : "18006275768";
    const option = smsToField ? smsToField.options[smsToField.selectedIndex] : null;
    return {
      phone,
      label: option ? option.textContent.trim() : "黄先生"
    };
  };

  const buildInquiry = () => {
    const name = nameField.value.trim();
    const contact = contactField.value.trim();
    const selected = productField.value;
    const message = messageField.value.trim();
    return {
      recipient: getRecipient(),
      body: [
        "【砻腾建材官网咨询】",
        `称呼：${name}`,
        `手机：${contact}`,
        `产品：${selected}`,
        `需求：${message}`
      ].join("\r\n")
    };
  };

  const setStatus = (text) => {
    if (formStatus) formStatus.textContent = text;
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const inquiry = buildInquiry();
      const isIOS =
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const bodySeparator = isIOS ? "&" : "?";
      setStatus(`正在打开短信应用，收件人：${inquiry.recipient.label}…`);
      window.location.href = `sms:${inquiry.recipient.phone}${bodySeparator}body=${encodeURIComponent(inquiry.body)}`;
      window.setTimeout(() => {
        setStatus("如未弹出短信应用，请点击“复制短信内容”后发送至黄先生，或直接致电联系我们。");
      }, 1600);
    });

    form.addEventListener("input", () => setStatus(""));
    form.addEventListener("change", () => setStatus(""));
  }

  const fallbackCopy = (text) => {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    helper.style.pointerEvents = "none";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_error) {
      copied = false;
    }
    helper.remove();
    return copied;
  };

  if (copyButton && form) {
    copyButton.addEventListener("click", async () => {
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const inquiry = buildInquiry();
      const text = inquiry.body;
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch (_error) {
        copied = false;
      }
      if (!copied) copied = fallbackCopy(text);
      setStatus(
        copied
          ? `短信内容已复制，请发送至 ${inquiry.recipient.label}。`
          : "复制失败，请手动长按选择短信内容，或直接致电联系我们。"
      );
    });
  }

  if (inquireButton && productDialog && form) {
    inquireButton.addEventListener("click", () => {
      const key = productDialog.dataset.product;
      const product = PRODUCTS[key];
      if (!product) return;
      const matchingOption = Array.from(productField.options).some((option) => option.value === product.name);
      productField.value = matchingOption ? product.name : "项目咨询";
      messageField.value = `您好，我对「${product.name}」感兴趣，希望了解产品规格、适用场景与报价。`;
      lastDialogTrigger = null;
      closeDialog(productDialog);
      window.setTimeout(() => {
        document.getElementById("contact").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        nameField.focus({ preventScroll: true });
      }, 80);
      setStatus("产品信息已带入咨询单，请补充称呼、手机号码与项目需求。");
    });
  }

  const articleContact = document.querySelector("[data-article-contact]");
  if (articleContact && articleDialog) {
    articleContact.addEventListener("click", () => {
      lastDialogTrigger = null;
      closeDialog(articleDialog);
    });
  }
});
