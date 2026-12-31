/* Knight of the Kingdom — Manor Lords-inspired HUD presentation layer.
   This file only decorates existing UI and calls existing game handlers. */
(() => {
  'use strict';
  if (window.__KOTK_MANOR_HUD__) return;
  window.__KOTK_MANOR_HUD__ = true;

  const byId = id => document.getElementById(id);
  const fmt = value => {
    const n = Number(value);
    return Number.isFinite(n) ? new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n) : '—';
  };
  const text = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined && value !== null) node.textContent = value;
    return node;
  };
  const currentSeason = () => {
    try {
      return typeof season === 'function' ? season()[0] : 'المملكة';
    } catch (_) {
      return 'المملكة';
    }
  };
  const amount = getter => {
    try {
      const value = getter();
      return value === undefined || value === null ? 0 : value;
    } catch (_) {
      return 0;
    }
  };

  const resourceDefinitions = [
    { label: 'الذهب', symbol: '✧', get: () => S.gold, tip: 'خزينة المملكة' },
    { label: 'الخشب', symbol: '♧', get: () => S.wood, tip: 'موارد البناء' },
    { label: 'الحجر', symbol: '◈', get: () => S.stone, tip: 'موارد البناء' },
    { label: 'الطعام', symbol: '❖', get: () => S.food, tip: 'مخزون الغذاء' },
    { label: 'القمح', symbol: '♨', get: () => S.inv && S.inv.wheat, tip: 'المحاصيل المخزنة' },
    { label: 'الحديد', symbol: '◆', get: () => S.res && S.res.iron, tip: 'مواد الصناعة' },
    { label: 'السكان', symbol: '♙', get: () => S.citizens, tip: 'عدد سكان المملكة' }
  ];

  const top = byId('top');
  if (!top) return;

  const brand = text('div', 'ml-brand');
  const crest = text('span', 'ml-crest', '♜');
  const brandTitle = text('div', '', '');
  brandTitle.append(text('strong', '', 'فارس المملكة'));
  brandTitle.append(text('small', '', 'ديوان المملكة'));
  brand.append(crest, brandTitle);

  const resourceRail = text('div', 'ml-resources');
  const meta = text('div', 'ml-top-meta');
  const seasonBox = text('div', 'ml-season');
  const moreButton = text('button', 'ml-more', '＋');
  moreButton.type = 'button';
  moreButton.title = 'عرض جميع المخازن والموارد';
  moreButton.setAttribute('aria-expanded', 'false');
  meta.append(seasonBox, moreButton);

  const storage = text('section', '');
  storage.id = 'ml-storage';
  storage.hidden = true;
  const storageHead = text('div', 'ml-storage-head');
  storageHead.append(text('h3', '', 'مخازن المملكة'));
  const closeStorage = text('button', '', 'إغلاق');
  closeStorage.type = 'button';
  storageHead.append(closeStorage);
  const storageGrid = text('div', 'ml-storage-grid');
  storage.append(storageHead, storageGrid);
  document.body.append(storage);

  const renderStorage = () => {
    storageGrid.replaceChildren();
    const labels = {
      clay:'الطين', bricks:'الطوب', fish:'السمك', meat:'اللحم', cheese:'الجبن',
      veg:'الخضروات', fruit:'الفاكهة', leather:'الجلود', cloth:'القماش',
      armor:'الدروع', horses:'الخيول', ore:'خام الحديد', coal:'الفحم',
      iron:'الحديد', flour:'الدقيق', bread:'الخبز', tools:'الأدوات',
      weapons:'الأسلحة', gems:'الجواهر', wheat:'القمح', carrot:'الجزر',
      grape:'العنب', olive:'الزيتون', cotton:'القطن', egg:'البيض',
      wool:'الصوف', milk:'الحليب'
    };
    const appendItems = (source, prefix) => {
      if (!source || typeof source !== 'object') return;
      Object.keys(source).sort().forEach(key => {
        const value = source[key];
        if (typeof value !== 'number') return;
        const item = text('div', 'ml-storage-item');
        item.append(text('span', '', labels[key] || key));
        item.append(text('b', '', fmt(value)));
        storageGrid.append(item);
      });
    };
    appendItems(S.res, 'res');
    appendItems(S.inv, 'inv');
    if (S.animals) {
      const animalLabels = { chicken: 'الدجاج', sheep: 'الأغنام', cow: 'الأبقار' };
      Object.keys(S.animals).forEach(key => {
        const item = text('div', 'ml-storage-item');
        item.append(text('span', '', animalLabels[key] || key));
        item.append(text('b', '', fmt(S.animals[key])));
        storageGrid.append(item);
      });
    }
  };

  function renderTop() {
    if (typeof S === 'undefined' || !S) return;
    resourceRail.replaceChildren();
    resourceDefinitions.forEach(def => {
      const item = text('div', 'ml-resource');
      item.title = def.tip;
      item.append(text('span', 'ml-symbol', def.symbol));
      const values = text('span', '');
      values.append(text('small', '', def.label));
      values.append(text('strong', '', fmt(amount(def.get))));
      item.append(values);
      resourceRail.append(item);
    });
    const military = text('div', 'ml-resource');
    military.title = 'قوة الجيش المتاحة خارج الحاميات';
    military.append(text('span', 'ml-symbol', '⚔'));
    const militaryText = text('span', '');
    militaryText.append(text('small', '', 'الجيش'));
    militaryText.append(text('strong', '', fmt(amount(() => (S.sword || 0) + (S.archer || 0)))));
    military.append(militaryText);
    resourceRail.append(military);

    seasonBox.replaceChildren();
    seasonBox.append(text('strong', '', currentSeason()));
    seasonBox.append(text('small', '', 'اليوم ' + fmt(S.day || 1)));

    moreButton.textContent = storage.hidden ? '＋' : '−';
    moreButton.setAttribute('aria-expanded', String(!storage.hidden));
    top.replaceChildren(brand, resourceRail, meta);
  }

  moreButton.addEventListener('click', () => {
    renderStorage();
    storage.hidden = !storage.hidden;
    moreButton.textContent = storage.hidden ? '＋' : '−';
    moreButton.setAttribute('aria-expanded', String(!storage.hidden));
  });
  closeStorage.addEventListener('click', () => {
    storage.hidden = true;
    moreButton.textContent = '＋';
    moreButton.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('pointerdown', event => {
    if (storage.hidden) return;
    if (storage.contains(event.target) || moreButton.contains(event.target)) return;
    storage.hidden = true;
    moreButton.textContent = '＋';
    moreButton.setAttribute('aria-expanded', 'false');
  });

  const panel = byId('panel');
  const tabs = byId('tabs');
  const actions = byId('acts');
  if (panel && tabs && actions) {
    const panelHead = text('div', 'ml-panel-head');
    const titleGroup = text('div', 'ml-panel-title');
    const panelTitle = text('strong', '', 'إدارة المملكة');
    const panelSubtitle = text('small', '', 'اختر قسمًا لإدارة شؤون المستوطنة');
    titleGroup.append(panelTitle, panelSubtitle);
    const collapse = text('button', '', 'طيّ اللوحة');
    collapse.type = 'button';
    collapse.addEventListener('click', () => {
      panel.classList.toggle('ml-collapsed');
      collapse.textContent = panel.classList.contains('ml-collapsed') ? 'توسيع' : 'طيّ اللوحة';
    });
    panelHead.append(titleGroup, collapse);
    panel.insertBefore(panelHead, panel.firstChild);

    const icons = [
      [/الفارس/, '♞'], [/المهارات/, '✦'], [/المباني/, '⌂'], [/المزرعة/, '♧'],
      [/القرية/, '⌂'], [/السوق/, '⚖'], [/الثكنة/, '⚔'], [/الحرب/, '⚑']
    ];
    const decorateTabs = () => {
      Array.from(tabs.querySelectorAll('button')).forEach(button => {
        const label = button.textContent || '';
        const match = icons.find(entry => entry[0].test(label));
        if (match) {
          button.dataset.mlIcon = match[1];
          button.title = label;
        }
      });
    };
    const decorateActions = () => {
      Array.from(actions.querySelectorAll('button')).forEach(button => {
        button.title = button.textContent.trim().replace(/\s+/g, ' ');
      });
    };
    const updatePanelTitle = () => {
      const names = {
        hero:'الفارس والمعدات', skills:'المهارات والتطوير', build:'تخطيط البلدة',
        farm:'الزراعة والمحاصيل', village:'القرية والسكان', market:'السوق والتجارة',
        army:'تجنيد الجيش', war:'الحملات والحروب'
      };
      try {
        const selected = typeof tab !== 'undefined' ? tab : '';
        panelSubtitle.textContent = names[selected] || 'إدارة شؤون المستوطنة';
      } catch (_) {}
      decorateTabs();
      decorateActions();
    };
    const baseUI = window.ui;
    if (typeof baseUI === 'function') {
      window.ui = function () {
        const result = baseUI.apply(this, arguments);
        updatePanelTitle();
        return result;
      };
    }
    const baseHud = window.hud;
    if (typeof baseHud === 'function') {
      window.hud = function () {
        const result = baseHud.apply(this, arguments);
        renderTop();
        return result;
      };
    }
    decorateTabs();
    decorateActions();
    updatePanelTitle();
  }

  renderTop();
  window.setInterval(renderTop, 1200);
})();