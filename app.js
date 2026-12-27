/* Longteng static website — front-end interactions only, no backend. */

const PRODUCTS = {
  stone: {
    name: "天然真石漆",
    tag: "真石漆系列",
    image: "assets/images/product-stone-processing.jpg",
    alt: "外墙饰面产品生产展示",
    lead: "以天然彩砂还原花岗岩、大理石等天然石材的色泽与颗粒质感，让建筑外墙呈现自然、立体的仿石效果。",
    features: [
      "采用天然彩砂与水性体系，石材质感自然、层次丰富。",
      "涂层透气性较好，适合大面积建筑外墙连续施工。",
      "相比干挂石材自重更轻，对墙体荷载更友好。",
      "可与抗碱底漆、耐候罩面漆配套，形成完整涂装体系。"
    ],
    specs: [
      ["产品类型", "水性外墙仿石涂料"],
      ["装饰效果", "天然石材质感"],
      ["配套体系", "底漆 + 主材 + 罩面漆"],
      ["施工方式", "喷涂（按产品说明）"],
      ["适用场景", "住宅、别墅、公共建筑等外墙"],
      ["施工要点", "基层验收、样板确认后施工"]
    ]
  },
  stone8: {
    name: "仿花岗岩真石漆",
    tag: "真石漆系列",
    image: "assets/images/product-8mm-stone.jpg",
    alt: "建筑外墙的石材质感饰面",
    lead: "以花岗岩为仿石参考，通过彩砂配色与颗粒搭配呈现硬朗、立体的石材效果，适合大面积住宅与公共建筑外墙。",
    features: [
      "仿花岗岩颗粒与色泽，立面立体感强。",
      "多色搭配可按设计风格与样板调整。",
      "涂层连续成面，减少板材拼缝带来的割裂感。",
      "耐水耐候，适合长期外露的建筑外墙。"
    ],
    specs: [
      ["仿石类型", "花岗岩"],
      ["装饰风格", "颗粒质感 / 自然石感"],
      ["配色方式", "按项目样板定制"],
      ["施工方式", "喷涂（按产品说明）"],
      ["适用场景", "建筑外墙 / 旧墙翻新"],
      ["施工要点", "按样板控制颜色、颗粒与遍数"]
    ]
  },
  granite: {
    name: "弹性真石漆",
    tag: "真石漆系列",
    image: "assets/images/product-granite.jpg",
    alt: "石材质感与饰面效果展示",
    lead: "在真石漆的仿石质感之上兼顾涂层柔韧性，适合温差变化较明显或对基层微变形有顾虑的外墙项目。",
    features: [
      "保留天然石材质感与立体颗粒效果。",
      "涂层具有一定柔韧性，帮助适应基层细微变化。",
      "适合温差变化明显、基层易产生细微裂缝的地区。",
      "建议与配套底漆、罩面体系按基层情况使用。"
    ],
    specs: [
      ["产品类型", "弹性仿石涂料"],
      ["核心特点", "柔韧 / 抗裂 / 仿石"],
      ["装饰效果", "天然石材质感"],
      ["配套建议", "按基层与产品说明选配底漆、罩面"],
      ["应用方向", "建筑外墙"],
      ["施工方式", "喷涂（按产品说明）"]
    ]
  },
  pu: {
    name: "水包砂仿石漆",
    tag: "仿石主材",
    image: "assets/images/product-polyurethane.jpg",
    alt: "仿石涂装样板效果展示",
    lead: "结合水包水的色彩表现与砂感质地，呈现更接近天然花岗岩的立体仿石效果。",
    features: [
      "色彩层次丰富，可模拟多种花岗岩石材。",
      "表面带砂感质地，近看有细节、远看有整体。",
      "涂层连续成面，适合大面积外墙与造型线条。",
      "相比石材板，施工更轻便，色彩调整更灵活。"
    ],
    specs: [
      ["产品类型", "水性多彩仿石涂料"],
      ["仿石效果", "花岗岩 / 多彩石感"],
      ["表面质地", "砂感 / 立体"],
      ["施工方式", "喷涂（按产品说明）"],
      ["应用方向", "住宅、别墅、商业与公共建筑外墙"],
      ["配套建议", "抗碱底漆 + 耐候罩面漆"]
    ]
  },
  ceramic: {
    name: "抗碱封闭底漆",
    tag: "涂装配套",
    image: "assets/images/product-ceramic-foam.jpg",
    alt: "外墙涂装配套产品展示",
    lead: "用于外墙基层封闭，帮助减少泛碱、返碱与基层吸水对后续涂层的影响，为仿石主材提供稳定基础。",
    features: [
      "封闭多孔基层，提升主材附着力。",
      "降低基层碱性物质对外墙涂层的侵蚀。",
      "平衡基层吸水率，减少面涂干燥不均。",
      "与真石漆、水包砂等主材及罩面漆配套使用。"
    ],
    specs: [
      ["产品类型", "水性外墙封闭底漆"],
      ["主要作用", "抗碱 / 封闭 / 增强附着"],
      ["适用基面", "水泥砂浆、混凝土等坚实外墙基层"],
      ["施工建议", "基层养护到位并干燥后按说明施工"],
      ["配套体系", "真石漆仿石涂装系统"],
      ["施工方式", "滚涂或喷涂，按产品说明"]
    ]
  },
  rockwool: {
    name: "耐候罩面漆",
    tag: "涂装配套",
    image: "assets/images/product-rock-wool.jpg",
    alt: "外墙饰面材料展示",
    lead: "用于真石漆等仿石饰面表层，帮助提升耐候、耐水与防污表现，让石材质感与色泽保持更久。",
    features: [
      "在仿石主材表面形成连续保护层。",
      "提升涂层耐水、耐污与耐候表现。",
      "降低雨水冲刷、灰尘附着对饰面的影响。",
      "减少泛白失光，帮助长期保持清晰质感。"
    ],
    specs: [
      ["产品类型", "外墙罩面保护涂料"],
      ["主要作用", "耐候 / 耐水 / 抗污"],
      ["施工方式", "滚涂或喷涂，按产品说明"],
      ["适用体系", "真石漆、水包砂等仿石饰面"],
      ["施工时机", "主材完全干燥后按说明施工"],
      ["配套建议", "与底漆、主材成套使用"]
    ]
  },
  gold: {
    name: "旧墙翻新配套",
    tag: "涂装配套",
    image: "assets/images/product-true-gold.jpg",
    alt: "旧墙翻新饰面效果展示",
    lead: "针对旧住宅、厂房与公共建筑外墙，从基层检查、修补处理到底漆、仿石主材和罩面，按现场情况提供配套翻新方案。",
    features: [
      "先判断空鼓、起砂、开裂与渗水等基层问题。",
      "按实际基层选择清理、修补与找平处理方式。",
      "真石漆或水包砂饰面更新外观，延续建筑风格。",
      "相比整墙拆除重装，减少建筑垃圾与施工干扰。",
      "可通过打样确认翻新后的颜色、颗粒与整体效果。"
    ],
    specs: [
      ["服务对象", "旧住宅、厂房、公共建筑等外墙"],
      ["核心流程", "检查 → 修补 → 底漆 → 主材 → 罩面"],
      ["饰面选择", "天然真石漆 / 水包砂等"],
      ["方案确认", "根据现场条件与样板"],
      ["说明", "具体工艺以现场勘察为准"],
      ["交付建议", "确认工序与验收标准后施工"]
    ]
  }
};

const ARTICLES = {
  system: {
    meta: "涂装体系 · 约 4 分钟阅读",
    title: "从底漆到罩面，一面真石漆外墙是怎么做成的？",
    paragraphs: [
      "很多人以为真石漆就是直接往墙上一喷，实际上，决定外墙效果与耐久性的，是整套涂层之间的配合。",
      "第一步是基层处理。墙面应坚实、平整、干燥，无明显空鼓、起砂和渗水。根据基层情况修补找平，验收合格后再进入涂装环节。",
      "第二步是抗碱封闭底漆。底漆负责封闭多孔基层、减少泛碱并提升附着力，同时平衡基层吸水率，让主材成膜更均匀。",
      "第三步是真石漆主材。它决定最终的石材质感与色彩。彩砂粒径、施工厚度、喷枪距离、气压以及分格处理，都会影响颗粒排布与整体观感。",
      "最后是耐候罩面漆。罩面为主材提供耐水、耐污和耐候保护，也有助于减少灰尘附着与雨水冲刷留下的痕迹。各道环节环环相扣，具体产品与工序应按基层条件、设计要求和产品说明确定。"
    ]
  },
  thin: {
    meta: "选材百科 · 约 3 分钟阅读",
    title: "真石漆、水包水、水包砂，到底怎么选？",
    paragraphs: [
      "真石漆、水包水、水包砂都属于常见的外墙仿石涂装材料，但呈现方式与质感各有侧重。",
      "真石漆以天然彩砂为主要质感来源，颗粒感与立体感明显，风格更接近天然花岗岩或粗面石材。它适合大面积外墙，施工体系相对成熟，搭配底漆与罩面可获得完整的耐候保护。",
      "水包水通常通过多彩粒子呈现花岗岩般的斑点与层次，涂层更平整连续，适合希望外观细腻、整体感强的项目。具体性能仍取决于产品体系与施工。",
      "水包砂把多彩色彩与砂感质地结合起来，远看有石材色泽，近看有颗粒细节，常用于住宅、别墅和商业建筑立面。",
      "选型时不要只看小样，还要结合建筑高度、基层情况、当地气候、预算与维护计划。对深色或鲜艳颜色、复杂线条和旧墙项目，更建议先做现场样板再确定材料。"
    ]
  },
  process: {
    meta: "工艺解析 · 约 3 分钟阅读",
    title: "为什么真石漆一定要先做样板？",
    paragraphs: [
      "真石漆的最终效果，并不只由产品颜色决定。基层颜色、彩砂颗粒、喷涂手法、施工遍数，以及观察时的光线，都会让同一款材料呈现不同观感。",
      "第一，确认颜色。色卡上的颜色在室外自然光、阴天与夜间灯光下会发生变化，大面积上墙后的整体明度也可能与小色板不同。",
      "第二，确认颗粒与质感。不同彩砂粒径与喷涂方式会带来不同的粗细和凹凸感。样板能帮助业主判断远看效果和近看细节是否符合预期。",
      "第三，验证配套方案。通过样板可以检查底漆封闭、主材附着、罩面保护及分格处理的效果，也能提前发现基层问题，减少大面积施工后的调整成本。",
      "建议样板尽量选择在现场基层上制作，并保留与正式施工相同的材料批次、施工环境和操作手法。签字确认后再批量施工，后续验收才有明确依据。"
    ]
  },
  care: {
    meta: "维护指南 · 约 2 分钟阅读",
    title: "真石漆外墙如何清洁与维护？",
    paragraphs: [
      "真石漆饰面表面带有颗粒与凹凸感，比平滑涂层更容易积灰，但日常维护并不复杂。关键是用对方法，避免损伤表面涂层。",
      "日常可用清水或中性清洁剂配合软毛刷、海绵轻轻处理灰尘和普通污渍，再用清水冲净。避免使用强酸、强碱清洁剂，也不要使用钢丝球或硬质刷具用力刮擦。",
      "对于油污、胶渍或局部顽固污迹，建议先在不显眼处小范围测试，确认不会影响颜色与罩面后再处理。局部修补也应尽量使用同批次或已确认一致的材料。",
      "定期检查分格缝、门窗收口与雨水易冲刷部位，发现涂层起皮、开裂或渗水时及时处理。良好的罩面保护与规范清洁，有助于外墙更长时间保持清爽的仿石质感。"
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
