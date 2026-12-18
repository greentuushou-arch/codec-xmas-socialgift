(function () {
  'use strict';

  var IMG = 'https://thumbnail.image.rakuten.co.jp/@0_mall/patie/cabinet/';
  var ITEM = 'https://item.rakuten.co.jp/patie/';
  var XMAS_DAY = { y: 2026, m: 11, d: 25 }; // 月は0始まり
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 掲載商品(価格は2026/12/17時点・税込)
  var GIFTS = {
    gridCatalog: [
      { id: 'cat-mtg-001', img: 'catalog001/the-gift/cat-mtg-001_s1all.jpg', brand: 'MTGの人気アイテムが選べる', name: 'プレミアムカタログギフト THE GIFT', desc: 'カードタイプ', price: '11,990', from: true, big: true },
      { id: 'cat-dnd-set-001', img: '1216/gift/dnd-set_s1.jpg', crop: true, brand: 'DEAN & DELUCA', name: 'トート付きカタログ', desc: 'トートは3色から', price: '8,690', from: true },
      { id: 'cat-dnd-003', img: 'catalog001/dad/cat-dnd-001_s1.jpg', brand: 'DEAN & DELUCA', name: 'カタログギフト', desc: '世界の食材から選べる', price: '4,180', from: true }
    ],
    gridSweets: [
      { id: 'ad-sweets-5398', img: 'food/sweets6/ad-sweets-5398_s1.jpg', brand: 'PIERRE HERMÉ PARIS', name: 'マカロン6個詰合せ', desc: '自分へのご褒美にも', price: '4,158', big: true },
      { id: 'ad-sweets-5459', img: 'food/sweets6/ad-sweets-5459_s1.jpg', brand: 'ホテルオークラ', name: 'バームクーヘン', desc: 'ブリュレと発酵バター', price: '1,522', from: true },
      { id: 'food-931', q: '?variantId=food-930&gift=social', img: 'food/sweets5/food-930_s1.jpg', brand: 'ユーハイム', name: 'ユーハイムバウム', desc: '個包装で分けやすい', price: '2,170', from: true }
    ],
    gridGourmet: [
      { id: 'food-01603', img: 'food/food6/food-01603_s1.jpg', brand: 'SOUP VOYAGE', name: '世界の味わいスープ 6個セット', desc: 'カップで温めるだけ', price: '3,980', big: true },
      { id: 'sha-105', q: '?variantId=sha-105&gift=social', img: '10477161/teirc30_s2.jpg', brand: '帝国ホテル', name: '3種のカレーセット', desc: '十勝牛・日向鶏・黒豚', price: '3,480' },
      { id: 'sha-107', q: '?variantId=sha-107&gift=social', img: '10477161/teits30_01.jpg', brand: '帝国ホテル', name: 'スープ缶詰 5缶セット', desc: '常温で日持ちする', price: '3,430' }
    ],
    // 売れ筋(楽天検索 標準順・ショップ内スイーツ上位のうちソーシャルギフト対応、12/18時点)
    gridPopular: [
      { id: 'the-003', img: 'food/sweets2/the-003_s1.jpg', brand: 'ザ・スウィーツ', name: 'キャラメルサンド', desc: '20個入り', price: '3,240' },
      { id: 'ad-sweets-5292', img: 'food/sweets3/mrnn17_s1.jpg', brand: '森の庭', name: 'キャラメルバーム', desc: '焦がしキャラメル15個', price: '2,700' },
      { id: 'food-01463', img: 'food/sweets7/food-01463_s1all.jpg', brand: 'ひととえ', name: 'ピッコロドルチェ', desc: 'ひとくちゼリー', price: '1,545', from: true },
      { id: 'food-047-b', img: 'food/sweets7/food-047-b_s1.jpg', brand: '中島大祥堂', name: '丹波焼菓子詰合せ', desc: '10個から選べる', price: '2,818', from: true },
      { id: 'pound_cake_002', img: 'etc_products5/sbpc3_s1a.jpg', brand: 'スターバックス', name: 'パウンドケーキセット', desc: 'コーヒー付き', price: '2,680' },
      { id: 'igtd-010', img: 'etc_products6/igtda12_s1b.jpg', brand: '井桁堂', name: 'ガトーセレクション', desc: '12個入り', price: '2,160' },
      { id: 'try-00004', img: 'etc_products6/cute_01.jpg', brand: 'ひととえ', name: 'キュートセレクション', desc: '36個入り', price: '3,240' },
      { id: 'danke-ice002', img: 'food/sweets2/hitteic15_s1b.jpg', brand: 'ひととえ', name: 'アイスデザート', desc: '凍らせて食べるゼリー', price: '3,180' },
      { id: 'danke-3000', img: 'food/sweets3/sf28_s1b.jpg', brand: 'ひととえ', name: 'スイーツファクトリー', desc: '28個入り', price: '3,240' },
      { id: 'food-045-b', img: 'food/sweets2/sbyfyk_s1b.jpg', brand: '銀座千疋屋', name: '銀座フルーツ羊羹', desc: '5本入り', price: '1,480' }
    ]
  };

  // FVのトーク(当日の夜に送る3場面)
  var CHATS = [
    { name: 'ゆいへ', time: '12/25 21:40', say: 'メリークリスマス！！！🎄 今年もありがとう', gift: 'ad-sweets-5398', label: 'マカロン6個詰合せ', reply: 'え、うれしい！住所いれたよ' },
    { name: 'お世話になった方へ', time: '12/25 22:15', say: 'メリークリスマス！！！🎁 今年も大変お世話になりました', gift: 'cat-dnd-003', label: 'DEAN & DELUCA カタログ', reply: 'お気遣いありがとうございます。選ぶのが楽しみです' },
    { name: '実家へ', time: '12/25 23:30', say: 'メリークリスマス！！！🎅 お正月にみんなで食べてね', gift: 'sha-105', label: '帝国ホテル カレーセット', reply: 'ありがとう。届くの待ってるね' }
  ];

  function findGift(id) {
    var all = [].concat(GIFTS.gridCatalog, GIFTS.gridSweets, GIFTS.gridGourmet, GIFTS.gridPopular);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function imgUrl(g, size) { return IMG + g.img + '?_ex=' + size + 'x' + size; }
  function itemUrl(g) { return ITEM + g.id + '/' + (g.q || '?gift=social'); }

  /* ---------- 商品カード ---------- */
  function card(g) {
    var a = el('a', 'gift' + (g.big ? ' gift--big' : ''));
    a.href = itemUrl(g);
    var fig = el('div', 'gift__img' + (g.crop ? ' is-crop' : ''));
    var img = el('img');
    img.src = imgUrl(g, g.big ? 700 : 400);
    img.alt = g.name;
    img.loading = 'lazy';
    img.width = 400; img.height = 400;
    fig.appendChild(img);
    a.appendChild(fig);
    var body = el('div', 'gift__body');
    body.appendChild(el('p', 'gift__brand', g.brand));
    body.appendChild(el('p', 'gift__name', g.name));
    body.appendChild(el('p', 'gift__desc', g.desc));
    var price = el('p', 'gift__price');
    price.appendChild(el('b', 'en', g.price));
    price.appendChild(document.createTextNode(g.from ? '円〜' : '円'));
    body.appendChild(price);
    body.appendChild(el('span', 'gift__btn', 'ギフトで贈る'));
    a.appendChild(body);
    return a;
  }
  function renderGifts() {
    Object.keys(GIFTS).forEach(function (key) {
      var grid = document.getElementById(key);
      if (!grid) return;
      GIFTS[key].forEach(function (g) { grid.appendChild(card(g)); });
    });
  }

  /* ---------- FVのトーク演出 ---------- */
  var TIMING = { typing: 900, gift: 900, reply: 1500, hold: 3200 };
  function giftBubble(c) {
    var g = findGift(c.gift);
    var box = el('div', 'msg msg-gift');
    var img = el('img');
    img.src = imgUrl(g, 300);
    img.alt = '';
    box.appendChild(img);
    box.appendChild(el('p', null, c.label));
    box.appendChild(el('span', null, 'ギフトを受け取る'));
    return box;
  }
  function showChat(c, instant) {
    var chat = document.getElementById('chat');
    document.getElementById('chatName').textContent = c.name;
    document.getElementById('chatTime').textContent = c.time;
    chat.innerHTML = '';
    if (instant) {
      chat.appendChild(el('div', 'msg msg-me', c.say));
      chat.appendChild(giftBubble(c));
      chat.appendChild(el('div', 'msg msg-you', c.reply));
      return;
    }
    var typing = el('div', 'msg msg-me msg-typing');
    typing.innerHTML = '<i></i><i></i><i></i>';
    chat.appendChild(typing);
    setTimeout(function () {
      chat.removeChild(typing);
      chat.appendChild(el('div', 'msg msg-me', c.say));
    }, TIMING.typing);
    setTimeout(function () { chat.appendChild(giftBubble(c)); }, TIMING.typing + TIMING.gift);
    setTimeout(function () { chat.appendChild(el('div', 'msg msg-you', c.reply)); },
      TIMING.typing + TIMING.gift + TIMING.reply);
  }
  function startTalk() {
    if (!document.getElementById('chat')) return;
    if (reduceMotion) { showChat(CHATS[0], true); return; }
    var i = 0;
    var cycle = TIMING.typing + TIMING.gift + TIMING.reply + TIMING.hold;
    showChat(CHATS[0], false);
    setInterval(function () {
      i = (i + 1) % CHATS.length;
      showChat(CHATS[i], false);
    }, cycle);
  }

  /* ---------- クリスマスまでの状態表示 ---------- */
  function stateText(now) {
    var eve = new Date(XMAS_DAY.y, XMAS_DAY.m, XMAS_DAY.d - 1);
    var day = new Date(XMAS_DAY.y, XMAS_DAY.m, XMAS_DAY.d);
    var after = new Date(XMAS_DAY.y, XMAS_DAY.m, XMAS_DAY.d + 1);
    if (now >= after) return '年末年始のごあいさつにも';
    if (now >= day) {
      var left = after - now;
      var h = Math.floor(left / 3600000);
      var m = Math.floor(left % 3600000 / 60000);
      return '今日はクリスマス。あと<b class="en">' + h + '</b>時間<b class="en">' + m + '</b>分';
    }
    if (now >= eve) return '今夜はクリスマスイブ';
    var days = Math.ceil((day - now) / 86400000);
    return 'クリスマスまで、あと<b class="en">' + days + '</b>日';
  }
  function updateState() {
    var html = stateText(new Date());
    var nodes = document.querySelectorAll('[data-state]');
    for (var i = 0; i < nodes.length; i++) nodes[i].innerHTML = html;
  }

  /* ---------- メニューの現在地・追従ボタン ---------- */
  function watchSections() {
    var links = document.querySelectorAll('[data-sec]');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        for (var i = 0; i < links.length; i++) {
          links[i].classList.toggle('is-on', links[i].getAttribute('data-sec') === en.target.id);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['catalog', 'sweets', 'gourmet', 'popular'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });

    var cta = document.getElementById('floatCta');
    var fv = document.querySelector('.fv');
    var gifts = document.getElementById('catalog');
    var close = document.querySelector('.close');
    if (!cta || !fv) return;
    function onScroll() {
      var past = fv.getBoundingClientRect().bottom < 0;
      var inGifts = gifts && gifts.getBoundingClientRect().top < window.innerHeight && close.getBoundingClientRect().top > 0;
      cta.classList.toggle('is-show', past && !inGifts);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }


  /* ---------- 雪(大小の粒がゆっくり舞い、ときどき金の光) ---------- */
  function makeSnow() {
    if (reduceMotion) return;
    var boxes = document.querySelectorAll('.fv__snow');
    for (var b = 0; b < boxes.length; b++) {
      var count = b === 0 ? 60 : 30;
      boxes[b].style.setProperty('--fall', (boxes[b].offsetHeight + 40) + 'px');
      for (var i = 0; i < count; i++) {
        var f = el('i', 'flake');
        var size = 3 + Math.random() * 6;
        var gold = Math.random() < 0.18;
        f.style.left = (Math.random() * 100) + '%';
        f.style.setProperty('--s', size.toFixed(1) + 'px');
        f.style.setProperty('--o', (0.35 + Math.random() * 0.5).toFixed(2));
        f.style.animationDuration = (16 + Math.random() * 12).toFixed(1) + 's';
        f.style.animationDelay = (-Math.random() * 28).toFixed(1) + 's';
        var inner = el('b', gold ? 'is-gold' : null);
        inner.style.animationDuration = (5 + Math.random() * 5).toFixed(1) + 's';
        inner.style.animationDelay = (-Math.random() * 6).toFixed(1) + 's';
        if (size > 7) inner.style.filter = 'blur(1.2px)';
        f.appendChild(inner);
        boxes[b].appendChild(f);
      }
    }
  }

  /* ---------- 見出しの句読点を半角幅に(行末の「、」「。」で左にずれて見えないように) ---------- */
  function tightenPunct() {
    var heads = document.querySelectorAll('h1, h2');
    for (var i = 0; i < heads.length; i++) {
      var walker = document.createTreeWalker(heads[i], NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        if (!/[、。]/.test(n.nodeValue)) return;
        var frag = document.createDocumentFragment();
        n.nodeValue.split(/([、。])/).forEach(function (part) {
          if (!part) return;
          frag.appendChild(/^[、。]$/.test(part) ? el('span', 'punct', part) : document.createTextNode(part));
        });
        n.parentNode.replaceChild(frag, n);
      });
    }
  }

  renderGifts();
  tightenPunct();
  makeSnow();
  startTalk();
  updateState();
  setInterval(updateState, 30000);
  watchSections();
})();
