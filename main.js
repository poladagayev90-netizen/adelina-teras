/* =========================================================
   ADELİNA TERAS — Interactive Living Menu, FLIP Plate Zoom,
   Macro Pan-Loupe, Baku Live Hours, Order Tray & WhatsApp
   ========================================================= */
(function () {
  'use strict';

  const DATA = window.ADELINA_DATA;
  if (!DATA) return;

  const STORAGE_LANG = 'adelina-lang';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const state = {
    lang: localStorage.getItem(STORAGE_LANG) || 'az',
    activeCat: 'all',
    query: '',
    cart: [], // { key, id, name, variant, price, qty }
    spotIndex: 0,
    spotVariantIdx: 0,
    spotQty: 1,
    spotZoomed: false,
    filteredVisual: [...DATA.visualDishes]
  };

  if (!['az', 'ru', 'en'].includes(state.lang)) state.lang = 'az';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key) => (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || DATA.i18n.az[key] || key;
  const fmtPrice = (n) => `${Number(n).toFixed(2)} ₼`;

  /* ---------------------------------------------------------
     PRELOADER (Clean 1.5s hide, never ghosts screenshots)
     --------------------------------------------------------- */
  function initPreloader() {
    const pre = $('#preloader');
    if (!pre) return;
    if (prefersReduced) {
      pre.hidden = true;
      return;
    }
    const finish = () => {
      pre.classList.add('is-done');
      window.setTimeout(() => {
        pre.hidden = true;
      }, 620);
    };
    window.setTimeout(finish, 1250);
  }

  /* ---------------------------------------------------------
     BAKU LIVE OPEN / CLOSED STATUS (Asia/Baku, 09:30–23:00)
     --------------------------------------------------------- */
  function updateBakuStatus() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Baku',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    const h = parseInt(map.hour, 10);
    const m = parseInt(map.minute, 10);
    const mins = h * 60 + m;
    const openMins = 9 * 60 + 30;  // 09:30
    const closeMins = 23 * 60;     // 23:00
    const isOpen = mins >= openMins && mins < closeMins;

    const pill = $('#heroStatus');
    const txt = $('#heroStatusText');
    if (pill && txt) {
      pill.classList.toggle('is-closed', !isOpen);
      if (isOpen) {
        txt.textContent = t('status_open');
      } else if (mins < openMins) {
        txt.textContent = t('status_closed_today');
      } else {
        txt.textContent = t('status_closed_tomorrow');
      }
    }

    const badge = $('#hoursLiveBadge');
    if (badge) {
      badge.textContent = `Bakı · ${map.hour}:${map.minute}`;
    }

    // Weekday index Monday=0 .. Sunday=6
    const dayMap = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
    const todayIdx = dayMap[map.weekday] ?? 0;
    const hoursList = $('#hoursList');
    if (hoursList) {
      const days = DATA.i18n[state.lang].days;
      hoursList.innerHTML = days.map((d, idx) => `
        <li class="${idx === todayIdx ? 'is-today' : ''}">
          <span>${d}${idx === todayIdx ? ` · ${t('today_tag')}` : ''}</span>
          <span>09:30 – 23:00</span>
        </li>
      `).join('');
    }
  }

  /* ---------------------------------------------------------
     CATEGORY TABS & COUNTS
     --------------------------------------------------------- */
  function countForCat(catId) {
    if (catId === 'all') {
      const boardCount = DATA.boards.reduce((acc, b) => acc + b.items.length, 0);
      return DATA.visualDishes.length + boardCount;
    }
    const vis = DATA.visualDishes.filter((d) => d.cat === catId).length;
    if (vis > 0) return vis;
    const board = DATA.boards.find((b) => b.id === catId);
    return board ? board.items.length : 0;
  }

  function renderTabs() {
    const wrap = $('#catTabs');
    if (!wrap) return;
    wrap.innerHTML = DATA.categories.map((cat) => `
      <button type="button" role="tab" aria-selected="${state.activeCat === cat.id}"
        class="cat-tab ${state.activeCat === cat.id ? 'is-active' : ''}" data-cat="${cat.id}">
        <span>${cat[state.lang]}</span>
        <span class="cat-tab__count">${countForCat(cat.id)}</span>
      </button>
    `).join('');
  }

  /* ---------------------------------------------------------
     RENDER VISUAL DISH GRID (53 Real Cutout Plates)
     --------------------------------------------------------- */
  function matchesQuery(item) {
    if (!state.query) return true;
    const q = state.query.toLowerCase();
    const hay = [
      item.name.az, item.name.ru, item.name.en,
      item.ing ? item.ing.az : '',
      item.ing ? item.ing.ru : '',
      item.ing ? item.ing.en : ''
    ].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function renderMenu() {
    const grid = $('#dishGrid');
    const boardsWrap = $('#drinkBoards');
    const emptyEl = $('#menuEmpty');
    const countEl = $('#menuResultCount');

    const isBoardOnlyCat = ['desserts', 'cold', 'hot'].includes(state.activeCat);

    const visualList = isBoardOnlyCat
      ? []
      : DATA.visualDishes.filter((d) => {
          const catOk = state.activeCat === 'all' || d.cat === state.activeCat;
          return catOk && matchesQuery(d);
        });

    state.filteredVisual = visualList;

    if (grid) {
      grid.hidden = visualList.length === 0;
      grid.innerHTML = visualList.map((dish) => {
        const minPrice = Math.min(...dish.variants.map((v) => v.price));
        const multi = dish.variants.length > 1;
        const sizeLine = multi
          ? dish.variants.map((v) => v.label).join(' / ')
          : dish.variants[0].label;

        return `
          <article class="dish-card" data-dish-id="${dish.id}">
            <button type="button" class="dish-card__visual" data-open-dish="${dish.id}" aria-label="${dish.name[state.lang]} — ${t('dish_zoom')}">
              <span class="dish-card__ring" aria-hidden="true"></span>
              ${dish.popular ? `<span class="dish-card__popular">★ TOP</span>` : ''}
              <img src="${dish.img}" alt="${dish.name[state.lang]}" class="dish-card__img" loading="lazy" width="240" height="240">
              <span class="dish-card__zoom-pill"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg> ${t('dish_zoom')}</span>
            </button>
            <div class="dish-card__body">
              <button type="button" class="dish-card__title" data-open-dish="${dish.id}">${dish.name[state.lang]}</button>
              <p class="dish-card__ing">${dish.ing[state.lang]}</p>
              <div class="dish-card__foot">
                <div class="dish-card__price">
                  ${multi ? `${fmtPrice(minPrice)}+` : fmtPrice(minPrice)}
                  <small>${sizeLine}</small>
                </div>
                <button type="button" class="dish-card__add" data-quick-add="${dish.id}">+ ${t('dish_add')}</button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    // Boards (Desserts, Cold Drinks, Hot Drinks)
    let boardItemsTotal = 0;
    if (boardsWrap) {
      const visibleBoards = DATA.boards
        .filter((b) => state.activeCat === 'all' || state.activeCat === b.id)
        .map((b) => ({
          ...b,
          filteredItems: b.items.filter((it) => matchesQuery(it))
        }))
        .filter((b) => b.filteredItems.length > 0);

      boardItemsTotal = visibleBoards.reduce((sum, b) => sum + b.filteredItems.length, 0);
      boardsWrap.hidden = visibleBoards.length === 0;
      boardsWrap.innerHTML = visibleBoards.map((board) => `
        <article class="board-card">
          <div class="board-card__hero">
            <img src="${board.banner}" alt="${board.title[state.lang]}" loading="lazy" width="480" height="220">
            <div class="board-card__head">
              <h3>${board.title[state.lang]}</h3>
              <p>${board.subtitle[state.lang]}</p>
            </div>
          </div>
          <ul class="board-card__list">
            ${board.filteredItems.map((it) => {
              const priceLabel = it.variants.length > 1
                ? it.variants.map((v) => v.price.toFixed(2)).join(' / ') + ' ₼'
                : fmtPrice(it.variants[0].price);
              const sizeLabel = it.variants.length > 1
                ? it.variants.map((v) => v.label).join(' · ')
                : it.variants[0].label;
              return `
                <li class="board-item">
                  <div>
                    <span class="board-item__name">${it.name[state.lang]}</span>
                    <span class="board-item__sizes">${sizeLabel}</span>
                  </div>
                  <div class="board-item__right">
                    <span class="board-item__price">${priceLabel}</span>
                    <button type="button" class="board-item__plus" data-board-add="${board.id}:${it.id}" aria-label="${it.name[state.lang]} — ${t('dish_add')}">+</button>
                  </div>
                </li>
              `;
            }).join('')}
          </ul>
        </article>
      `).join('');
    }

    const totalShown = visualList.length + boardItemsTotal;
    if (countEl) countEl.textContent = `${totalShown} ${t('count_unit')}`;
    if (emptyEl) emptyEl.hidden = totalShown > 0;
  }

  /* ---------------------------------------------------------
     SIGNATURE ANIMATED CLOSE-UP PLATE SPOTLIGHT (FLIP + 1.75× LOUPE)
     --------------------------------------------------------- */
  const spotlight = $('#dishSpotlight');
  const spotImg = $('#spotImg');
  const spotPlateWrap = $('#spotPlateWrap');
  const spotZoomBtn = $('#spotZoomBtn');
  const spotZoomLabel = $('#spotZoomLabel');
  const spotPanHint = $('#spotPanHint');

  function getSpotlightPool() {
    return state.filteredVisual.length > 0 ? state.filteredVisual : DATA.visualDishes;
  }

  function resetZoom() {
    state.spotZoomed = false;
    if (spotPlateWrap) spotPlateWrap.classList.remove('is-zoomed');
    if (spotImg) {
      spotImg.style.transform = 'scale(1) translate(0px, 0px) rotateX(0deg) rotateY(0deg)';
      spotImg.style.transformOrigin = '50% 50%';
    }
    if (spotZoomBtn) spotZoomBtn.setAttribute('aria-pressed', 'false');
    if (spotZoomLabel) spotZoomLabel.textContent = t('spot_zoom_in');
    if (spotPanHint) spotPanHint.textContent = t('spot_pan_hint');
  }

  function toggleZoom(clientX, clientY) {
    state.spotZoomed = !state.spotZoomed;
    if (!spotPlateWrap || !spotImg) return;
    spotPlateWrap.classList.toggle('is-zoomed', state.spotZoomed);
    if (spotZoomBtn) spotZoomBtn.setAttribute('aria-pressed', String(state.spotZoomed));
    if (spotZoomLabel) spotZoomLabel.textContent = state.spotZoomed ? t('spot_zoom_out') : t('spot_zoom_in');
    if (spotPanHint) spotPanHint.textContent = state.spotZoomed ? t('spot_pan_active') : t('spot_pan_hint');

    if (state.spotZoomed) {
      if (typeof clientX === 'number' && typeof clientY === 'number') {
        applyPanFromPoint(clientX, clientY);
      } else {
        spotImg.style.transformOrigin = '50% 50%';
        spotImg.style.transform = 'scale(1.75)';
      }
    } else {
      spotImg.style.transform = 'scale(1) translate(0px, 0px)';
    }
  }

  function applyPanFromPoint(clientX, clientY) {
    if (!spotPlateWrap || !spotImg) return;
    const rect = spotPlateWrap.getBoundingClientRect();
    const rx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const ry = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    if (state.spotZoomed) {
      spotImg.style.transformOrigin = `${(rx * 100).toFixed(1)}% ${(ry * 100).toFixed(1)}%`;
      spotImg.style.transform = 'scale(1.78)';
    } else if (finePointer && !prefersReduced) {
      const rotY = (rx - 0.5) * 14;
      const rotX = (0.5 - ry) * 14;
      spotImg.style.transform = `scale(1.04) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    }
  }

  function renderSpotlightContent() {
    const pool = getSpotlightPool();
    const dish = pool[state.spotIndex] || DATA.visualDishes[0];
    if (!dish) return;

    const catObj = DATA.categories.find((c) => c.id === dish.cat);
    $('#spotCat').textContent = catObj ? catObj[state.lang] : dish.cat;
    $('#spotTitle').textContent = dish.name[state.lang];
    $('#spotCounter').textContent = `${state.spotIndex + 1} / ${pool.length}`;

    if (spotImg) {
      spotImg.src = dish.img;
      spotImg.alt = dish.name[state.lang];
    }

    // Variant selector
    const vWrap = $('#spotVariants');
    if (dish.variants.length > 1) {
      vWrap.hidden = false;
      vWrap.innerHTML = dish.variants.map((v, idx) => `
        <button type="button" class="variant-chip ${idx === state.spotVariantIdx ? 'is-active' : ''}" data-spot-var="${idx}">
          ${v.label} · ${fmtPrice(v.price)}
        </button>
      `).join('');
    } else {
      vWrap.hidden = true;
      vWrap.innerHTML = '';
    }

    const activeVar = dish.variants[state.spotVariantIdx] || dish.variants[0];
    $('#spotPrice').textContent = fmtPrice(activeVar.price);
    $('#spotSizeNote').textContent = activeVar.label;
    $('#spotQtyVal').textContent = String(state.spotQty);

    // Ingredient pills
    const ingStr = dish.ing[state.lang] || '';
    const ingList = ingStr.split(',').map((s) => s.trim()).filter(Boolean);
    $('#spotIngredients').innerHTML = ingList.map((item) => `<span class="ing-pill">${item}</span>`).join('');

    // Direct WhatsApp inquiry link
    const directText = state.lang === 'ru'
      ? `Здравствуйте, Adelina Teras! Хочу уточнить по блюду: ${dish.name.ru} (${activeVar.label} — ${fmtPrice(activeVar.price)}).`
      : state.lang === 'en'
        ? `Hello Adelina Teras! I'd like to ask about: ${dish.name.en} (${activeVar.label} — ${fmtPrice(activeVar.price)}).`
        : `Salam, Adelina Teras! Bu təam haqqında soruşmaq istəyirəm: ${dish.name.az} (${activeVar.label} — ${fmtPrice(activeVar.price)}).`;

    $('#spotWaDirect').href = `https://wa.me/${DATA.phoneWhatsApp}?text=${encodeURIComponent(directText)}`;
  }

  function openSpotlightById(dishId, sourceImgEl) {
    const pool = getSpotlightPool();
    let idx = pool.findIndex((d) => d.id === dishId);
    if (idx === -1) {
      state.filteredVisual = [...DATA.visualDishes];
      idx = state.filteredVisual.findIndex((d) => d.id === dishId);
    }
    if (idx === -1) return;

    state.spotIndex = idx;
    state.spotVariantIdx = 0;
    state.spotQty = 1;
    resetZoom();
    renderSpotlightContent();

    const startRect = sourceImgEl ? sourceImgEl.getBoundingClientRect() : null;
    spotlight.hidden = false;
    document.body.classList.add('is-modal-open');

    // FLIP shared-element flight animation from clicked plate to spotlight center
    if (startRect && !prefersReduced && spotImg) {
      spotImg.style.opacity = '0';
      requestAnimationFrame(() => {
        spotlight.classList.add('is-open');
        const targetRect = spotImg.getBoundingClientRect();
        const clone = document.createElement('img');
        clone.src = spotImg.src;
        clone.className = 'fly-plate-clone';
        clone.style.left = `${startRect.left}px`;
        clone.style.top = `${startRect.top}px`;
        clone.style.width = `${startRect.width}px`;
        clone.style.height = `${startRect.height}px`;
        document.body.appendChild(clone);

        const anim = clone.animate([
          {
            left: `${startRect.left}px`,
            top: `${startRect.top}px`,
            width: `${startRect.width}px`,
            height: `${startRect.height}px`,
            transform: 'rotate(-8deg) scale(1)'
          },
          {
            left: `${targetRect.left}px`,
            top: `${targetRect.top}px`,
            width: `${targetRect.width}px`,
            height: `${targetRect.height}px`,
            transform: 'rotate(0deg) scale(1.03)'
          }
        ], {
          duration: 460,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        });

        anim.onfinish = () => {
          spotImg.style.opacity = '1';
          clone.remove();
        };
      });
    } else {
      requestAnimationFrame(() => {
        spotlight.classList.add('is-open');
      });
    }
  }

  function closeSpotlight() {
    if (spotlight.hidden) return;
    spotlight.classList.remove('is-open');
    document.body.classList.remove('is-modal-open');
    resetZoom();
    window.setTimeout(() => {
      spotlight.hidden = true;
    }, 320);
  }

  function stepSpotlight(dir) {
    const pool = getSpotlightPool();
    state.spotIndex = (state.spotIndex + dir + pool.length) % pool.length;
    state.spotVariantIdx = 0;
    state.spotQty = 1;
    resetZoom();

    if (spotImg && !prefersReduced) {
      spotImg.style.transition = 'transform 0.22s ease, opacity 0.18s ease';
      spotImg.style.opacity = '0';
      spotImg.style.transform = `translateX(${dir > 0 ? '-28px' : '28px'}) scale(0.92)`;
      window.setTimeout(() => {
        renderSpotlightContent();
        spotImg.style.transform = `translateX(${dir > 0 ? '28px' : '-28px'}) scale(0.92)`;
        requestAnimationFrame(() => {
          spotImg.style.opacity = '1';
          spotImg.style.transform = 'translateX(0) scale(1)';
        });
      }, 150);
    } else {
      renderSpotlightContent();
    }
  }

  /* ---------------------------------------------------------
     ORDER TRAY (CART) + WHATSAPP BUILDER
     --------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { el.hidden = true; }, 2200);
  }

  function addToCart(id, nameObj, variantLabel, price, qty = 1) {
    const key = `${id}__${variantLabel}`;
    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ key, id, name: nameObj, variant: variantLabel, price, qty });
    }
    updateCartUI();
    $('#siteNav')?.classList.remove('is-hidden');
    showToast(`✓ ${nameObj[state.lang]} ${t('toast_added')}`);
  }

  function buildCartWhatsAppUrl() {
    const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
    const lines = state.cart.map((c) => `• ${c.name[state.lang]} (${c.variant}) × ${c.qty} — ${fmtPrice(c.price * c.qty)}`);
    let msg = '';
    if (state.lang === 'ru') {
      msg = `Здравствуйте, Adelina Teras! Хочу уточнить заказ из меню:\n\n${lines.join('\n')}\n\nОриентировочная сумма: ${fmtPrice(total)}\nПодскажите, пожалуйста, по наличию и времени приготовления.`;
    } else if (state.lang === 'en') {
      msg = `Hello Adelina Teras! I'd like to order from your menu:\n\n${lines.join('\n')}\n\nEstimated total: ${fmtPrice(total)}\nPlease confirm availability.`;
    } else {
      msg = `Salam, Adelina Teras! Menyudan bu təamları seçdim:\n\n${lines.join('\n')}\n\nTəxmini cəm: ${fmtPrice(total)}\nMövcudluq və hazırlanma vaxtını dəqiqləşdirə bilərik?`;
    }
    return `https://wa.me/${DATA.phoneWhatsApp}?text=${encodeURIComponent(msg)}`;
  }

  function updateCartUI() {
    const count = state.cart.reduce((s, c) => s + c.qty, 0);
    const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);

    const navCount = $('#navCartCount');
    if (navCount) navCount.textContent = String(count);

    const mbarLabel = $('#mbarCartLabel');
    if (mbarLabel) mbarLabel.textContent = `${t('mbar_cart')} (${count})`;

    const totalVal = $('#drawerTotalVal');
    if (totalVal) totalVal.textContent = fmtPrice(total);

    const body = $('#drawerBody');
    const foot = $('#drawerFoot');
    if (body && foot) {
      if (state.cart.length === 0) {
        body.innerHTML = `<div class="drawer-empty">${t('drawer_empty')}</div>`;
        foot.style.display = 'none';
      } else {
        foot.style.display = 'block';
        body.innerHTML = state.cart.map((item) => `
          <div class="cart-row">
            <div>
              <div class="cart-row__title">${item.name[state.lang]}</div>
              <div class="cart-row__meta">${item.variant} · ${fmtPrice(item.price)}</div>
            </div>
            <div class="cart-row__ctrl">
              <button type="button" class="cart-row__btn" data-cart-dec="${item.key}" aria-label="−">−</button>
              <strong>${item.qty}</strong>
              <button type="button" class="cart-row__btn" data-cart-inc="${item.key}" aria-label="+">+</button>
            </div>
          </div>
        `).join('');
        const waBtn = $('#drawerWaBtn');
        if (waBtn) waBtn.href = buildCartWhatsAppUrl();
      }
    }

    // Also mirror inside Reservation section
    const resPrev = $('#reserveCartPreview');
    const resSum = $('#reserveCartSummary');
    if (resPrev && resSum) {
      resPrev.hidden = state.cart.length === 0;
      if (state.cart.length > 0) {
        resSum.textContent = state.cart.map((c) => `${c.name[state.lang]} ×${c.qty}`).join(', ') + ` (${fmtPrice(total)})`;
      }
    }
  }

  function openDrawer() {
    const d = $('#cartDrawer');
    if (!d) return;
    updateCartUI();
    d.hidden = false;
    document.body.classList.add('is-modal-open');
  }

  function closeDrawer() {
    const d = $('#cartDrawer');
    if (!d) return;
    d.hidden = true;
    if (spotlight.hidden) document.body.classList.remove('is-modal-open');
  }

  /* ---------------------------------------------------------
     SETS & REVIEWS RENDERING
     --------------------------------------------------------- */
  function renderSets() {
    const track = $('#setsTrack');
    if (!track) return;
    track.innerHTML = DATA.sets.map((s) => {
      const priceText = typeof s.price === 'string' ? s.price : s.price[state.lang];
      return `
        <article class="set-card">
          <div>
            <div class="set-card__top">
              <span class="set-card__badge">${s.badge[state.lang]}</span>
              <span class="set-card__price">${priceText}</span>
            </div>
            <h3 class="set-card__title">${s.title[state.lang]}</h3>
            <p class="set-card__desc">${s.desc[state.lang]}</p>
          </div>
          <button type="button" class="set-card__cta" data-select-set="${s.id}">${t('set_cta')}</button>
        </article>
      `;
    }).join('');
  }

  function renderReviews() {
    const grid = $('#reviewsGrid');
    if (!grid) return;
    grid.innerHTML = DATA.reviews.map((r) => `
      <article class="review-card">
        <div>
          <div class="review-card__stars" aria-label="5/5">★★★★★</div>
          <p class="review-card__text">“${r.text}”</p>
        </div>
        <div class="review-card__author">
          <strong>${r.author}</strong>
          <span>${r.meta[state.lang]}</span>
        </div>
      </article>
    `).join('');
  }

  /* ---------------------------------------------------------
     RESERVATION FORM → WHATSAPP
     --------------------------------------------------------- */
  function initReservationForm() {
    const dateInput = $('#resDate');
    if (dateInput) {
      const today = new Date();
      const iso = today.toISOString().split('T')[0];
      dateInput.min = iso;
      dateInput.value = iso;
    }

    $$('.zone-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.zone-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        $('#resZone').value = btn.dataset.zone;
      });
    });

    const gInput = $('#resGuests');
    $('#guestsMinus')?.addEventListener('click', () => {
      gInput.value = String(Math.max(1, parseInt(gInput.value, 10) - 1));
    });
    $('#guestsPlus')?.addEventListener('click', () => {
      gInput.value = String(Math.min(60, parseInt(gInput.value, 10) + 1));
    });

    $('#reserveForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const zone = $('#resZone').value || 'Teras';
      const date = $('#resDate').value || '';
      const time = $('#resTime').value || '19:30';
      const guests = $('#resGuests').value || '4';
      const name = ($('#resName').value || '').trim();
      const note = ($('#resNote').value || '').trim();

      let dishLines = '';
      if (state.cart.length > 0) {
        const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
        dishLines = '\n\n' + (state.lang === 'ru' ? 'Выбранные блюда:' : state.lang === 'en' ? 'Selected dishes:' : 'Seçilmiş yeməklər:') + '\n'
          + state.cart.map((c) => `• ${c.name[state.lang]} (${c.variant}) × ${c.qty}`).join('\n')
          + `\n(~${fmtPrice(total)})`;
      }

      let msg = '';
      if (state.lang === 'ru') {
        msg = `Здравствуйте, Adelina Teras! Хочу забронировать стол:\n• Зона: ${zone}\n• Дата: ${date}\n• Время: ${time}\n• Гостей: ${guests}${name ? `\n• Имя: ${name}` : ''}${note ? `\n• Примечание: ${note}` : ''}${dishLines}\n\nЖду подтверждения от администратора.`;
      } else if (state.lang === 'en') {
        msg = `Hello Adelina Teras! I'd like to reserve a table:\n• Area: ${zone}\n• Date: ${date}\n• Time: ${time}\n• Guests: ${guests}${name ? `\n• Name: ${name}` : ''}${note ? `\n• Note: ${note}` : ''}${dishLines}\n\nPlease confirm availability.`;
      } else {
        msg = `Salam, Adelina Teras! Masa rezerv etmək istəyirəm:\n• Məkan: ${zone}\n• Tarix: ${date}\n• Saat: ${time}\n• Qonaq sayı: ${guests}${name ? `\n• Ad: ${name}` : ''}${note ? `\n• Qeyd: ${note}` : ''}${dishLines}\n\nZəhmət olmasa təsdiq edərsiniz.`;
      }

      const waUrl = `https://wa.me/${DATA.phoneWhatsApp}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  /* ---------------------------------------------------------
     LANGUAGE SWITCHING (AZ / RU / EN + localized aria-labels)
     --------------------------------------------------------- */
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.lang = lang;

    $$('.lang-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === lang));

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (DATA.i18n[lang][key]) {
        // Preserve SVG icon inside CTA buttons if present
        const svg = el.querySelector('svg');
        if (svg) {
          el.textContent = DATA.i18n[lang][key] + ' ';
          el.appendChild(svg);
        } else {
          el.textContent = DATA.i18n[lang][key];
        }
      }
    });

    // Placeholders & aria-labels
    const searchEl = $('#menuSearch');
    if (searchEl) {
      searchEl.placeholder = t('search_ph');
      searchEl.setAttribute('aria-label', t('aria_search'));
    }
    const nameEl = $('#resName');
    if (nameEl) nameEl.placeholder = t('name_ph');
    const noteEl = $('#resNote');
    if (noteEl) noteEl.placeholder = t('note_ph');

    $('#spotCloseBtn')?.setAttribute('aria-label', t('aria_close'));
    $('#drawerCloseBtn')?.setAttribute('aria-label', t('aria_close'));
    $('#spotPrevBtn')?.setAttribute('aria-label', t('aria_prev'));
    $('#spotNextBtn')?.setAttribute('aria-label', t('aria_next'));

    updateBakuStatus();
    renderTabs();
    renderMenu();
    renderSets();
    renderReviews();
    updateCartUI();
    if (!spotlight.hidden) renderSpotlightContent();
  }

  /* ---------------------------------------------------------
     GSAP + LENIS MOTION (Transform-only, never traps opacity:0)
     --------------------------------------------------------- */
  function initMotion() {
    if (prefersReduced) return;

    // Smooth scroll with Lenis synced to GSAP ticker (matches ProHC, no CSS smooth conflict)
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
    if (window.Lenis && window.gsap) {
      const lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
      if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((t) => lenis.raf(t * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }

    if (window.gsap && window.ScrollTrigger) {

      // Gentle transform-only entrance for cards on scroll (never opacity:0 trap!)
      window.gsap.utils.toArray('.review-card, .board-card').forEach((card) => {
        window.gsap.from(card, {
          y: 22,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true
          }
        });
      });

      // Desktop horizontal scroll glide on Sets Showcase
      const mm = window.gsap.matchMedia();
      mm.add('(min-width: 961px)', () => {
        const track = $('#setsTrack');
        const viewport = $('#setsViewport');
        if (!track || !viewport) return;
        const dist = track.scrollWidth - viewport.clientWidth;
        if (dist > 40) {
          window.gsap.to(track, {
            x: -dist,
            ease: 'none',
            scrollTrigger: {
              trigger: '#sets',
              start: 'top 15%',
              end: () => `+=${Math.min(dist + 200, 900)}`,
              scrub: 0.8,
              pin: true,
              anticipatePin: 1
            }
          });
        }
      });
    }

    // Magnetic buttons on pointer:fine desktop
    if (finePointer) {
      $$('.magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.14;
          const dy = (e.clientY - r.top - r.height / 2) * 0.18;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    }
  }

  /* ---------------------------------------------------------
     SCROLL BEHAVIOR (Auto-hide nav on down + show mobile bar)
     --------------------------------------------------------- */
  function initScrollChrome() {
    const nav = $('#siteNav');
    const mbar = $('#mobileBar');
    let lastY = window.scrollY;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const isMobile = window.innerWidth <= 960;
      if (nav) {
        if (isMobile && y > 140 && y > lastY + 8) {
          nav.classList.add('is-hidden');
        } else if (!isMobile || y < lastY - 6 || y < 80) {
          nav.classList.remove('is-hidden');
        }
      }
      if (mbar) {
        mbar.classList.toggle('is-visible', y > 340);
      }
      lastY = y;
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     EVENT DELEGATION
     --------------------------------------------------------- */
  function bindEvents() {
    // Language switcher
    $$('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Category tabs
    $('#catTabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-tab');
      if (!btn) return;
      state.activeCat = btn.dataset.cat;
      renderTabs();
      renderMenu();
    });

    // Search input
    const searchEl = $('#menuSearch');
    const clearBtn = $('#searchClear');
    searchEl?.addEventListener('input', () => {
      state.query = searchEl.value.trim();
      if (clearBtn) clearBtn.hidden = !state.query;
      renderMenu();
    });
    clearBtn?.addEventListener('click', () => {
      searchEl.value = '';
      state.query = '';
      clearBtn.hidden = true;
      renderMenu();
      searchEl.focus();
    });
    $('#resetMenuBtn')?.addEventListener('click', () => {
      state.activeCat = 'all';
      state.query = '';
      if (searchEl) searchEl.value = '';
      if (clearBtn) clearBtn.hidden = true;
      renderTabs();
      renderMenu();
    });

    // Click delegation for opening Spotlight, Quick Add, Board Add, Set Select
    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-dish]');
      if (openBtn) {
        const dishId = openBtn.dataset.openDish;
        const card = openBtn.closest('.dish-card') || openBtn;
        const imgEl = card.querySelector('img');
        openSpotlightById(dishId, imgEl);
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        const dish = DATA.visualDishes.find((d) => d.id === quickAdd.dataset.quickAdd);
        if (dish) {
          const v = dish.variants[0];
          addToCart(dish.id, dish.name, v.label, v.price, 1);
        }
        return;
      }

      const boardAdd = e.target.closest('[data-board-add]');
      if (boardAdd) {
        const [bId, iId] = boardAdd.dataset.boardAdd.split(':');
        const board = DATA.boards.find((b) => b.id === bId);
        const item = board?.items.find((it) => it.id === iId);
        if (item) {
          const v = item.variants[0];
          addToCart(item.id, item.name, v.label, v.price, 1);
        }
        return;
      }

      const setBtn = e.target.closest('[data-select-set]');
      if (setBtn) {
        const s = DATA.sets.find((x) => x.id === setBtn.dataset.selectSet);
        if (s) {
          const noteInput = $('#resNote');
          if (noteInput) noteInput.value = s.note;
          document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
          showToast(`✓ ${s.title[state.lang]}`);
        }
        return;
      }

      if (e.target.closest('[data-close-spotlight]')) {
        closeSpotlight();
        return;
      }

      if (e.target.closest('[data-close-drawer]')) {
        closeDrawer();
        return;
      }

      const spotVar = e.target.closest('[data-spot-var]');
      if (spotVar) {
        state.spotVariantIdx = parseInt(spotVar.dataset.spotVar, 10) || 0;
        renderSpotlightContent();
        return;
      }

      const dec = e.target.closest('[data-cart-dec]');
      if (dec) {
        const idx = state.cart.findIndex((c) => c.key === dec.dataset.cartDec);
        if (idx > -1) {
          state.cart[idx].qty -= 1;
          if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
          updateCartUI();
        }
        return;
      }

      const inc = e.target.closest('[data-cart-inc]');
      if (inc) {
        const item = state.cart.find((c) => c.key === inc.dataset.cartInc);
        if (item) {
          item.qty += 1;
          updateCartUI();
        }
      }
    });

    // Spotlight controls
    $('#spotCloseBtn')?.addEventListener('click', closeSpotlight);
    $('#spotPrevBtn')?.addEventListener('click', () => stepSpotlight(-1));
    $('#spotNextBtn')?.addEventListener('click', () => stepSpotlight(1));
    $('#spotZoomBtn')?.addEventListener('click', () => toggleZoom());

    spotPlateWrap?.addEventListener('click', (e) => {
      toggleZoom(e.clientX, e.clientY);
    });
    spotPlateWrap?.addEventListener('mousemove', (e) => {
      applyPanFromPoint(e.clientX, e.clientY);
    });
    spotPlateWrap?.addEventListener('mouseleave', () => {
      if (!state.spotZoomed && spotImg) {
        spotImg.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
      }
    });
    spotPlateWrap?.addEventListener('touchmove', (e) => {
      if (state.spotZoomed && e.touches[0]) {
        applyPanFromPoint(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    $('#spotQtyMinus')?.addEventListener('click', () => {
      state.spotQty = Math.max(1, state.spotQty - 1);
      $('#spotQtyVal').textContent = String(state.spotQty);
    });
    $('#spotQtyPlus')?.addEventListener('click', () => {
      state.spotQty = Math.min(20, state.spotQty + 1);
      $('#spotQtyVal').textContent = String(state.spotQty);
    });
    $('#spotAddBtn')?.addEventListener('click', () => {
      const pool = getSpotlightPool();
      const dish = pool[state.spotIndex];
      if (!dish) return;
      const v = dish.variants[state.spotVariantIdx] || dish.variants[0];
      addToCart(dish.id, dish.name, v.label, v.price, state.spotQty);
    });

    // Drawer controls
    $('#navCartBtn')?.addEventListener('click', openDrawer);
    $('#mbarCartBtn')?.addEventListener('click', openDrawer);
    $('#openCartFromReserve')?.addEventListener('click', openDrawer);
    $('#drawerCloseBtn')?.addEventListener('click', closeDrawer);
    $('#drawerToReserveBtn')?.addEventListener('click', () => {
      closeDrawer();
      document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Keyboard shortcuts (Escape / Arrows inside Spotlight)
    document.addEventListener('keydown', (e) => {
      if (!spotlight.hidden) {
        if (e.key === 'Escape') closeSpotlight();
        if (e.key === 'ArrowRight') stepSpotlight(1);
        if (e.key === 'ArrowLeft') stepSpotlight(-1);
      } else if (!$('#cartDrawer').hidden && e.key === 'Escape') {
        closeDrawer();
      }
    });
  }

  /* ---------------------------------------------------------
     INIT
     --------------------------------------------------------- */
  initPreloader();
  initReservationForm();
  bindEvents();
  applyLanguage(state.lang);
  initScrollChrome();
  window.addEventListener('load', initMotion);
  window.setInterval(updateBakuStatus, 60000);
})();
