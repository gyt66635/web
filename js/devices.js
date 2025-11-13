// 只使用 js/products.js 里定义的 window.PRODUCTS
let PRODUCTS = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];

// ===== 页面状态 =====
const state = {
  q: '', cat: '', brand: '',
  hand: '', switch: '', size: '',
  sort: '', priceMin: 0, priceMax: 9999,
  onlyStock: false
};

function el(sel){ return document.querySelector(sel); }
function els(sel){ return Array.from(document.querySelectorAll(sel)); }

// ===== 渲染商品卡片 =====
function render(){
  const list = el('#products');
  if (!list) return;
  list.innerHTML='';

  let rows = PRODUCTS.filter(p=>{
    if(state.cat && p.cat!==state.cat) return false;
    if(state.brand && p.brand!==state.brand) return false;
    if(state.q && !p.name.toLowerCase().includes(state.q.toLowerCase())) return false;
    if(state.onlyStock && !p.inStock) return false;
    if(p.price < state.priceMin || p.price > state.priceMax) return false;
    if(state.cat==='mouse'    && state.hand   && p.hand   !== state.hand)   return false;
    if(state.cat==='keyboard' && state.switch && p.switch !== state.switch) return false;
    if(state.cat==='mousepad' && state.size   && p.size   !== state.size)   return false;
    return true;
  });

  if(state.sort==='price') rows.sort((a,b)=>a.price-b.price);
  if(state.sort==='hot')   rows.sort((a,b)=>b.hot-a.hot);

  for(const p of rows){
    const card = document.createElement('div');
    card.className='card';
    // 点击整张卡片跳转到详情页（detail-设备id.html）
    card.onclick=()=>location.href='detail-' + p.id + '.html';

    const metaExtra =
      p.cat==='mouse'    ? (p.hand   || '') :
      p.cat==='keyboard' ? (p.switch || '') :
      p.cat==='mousepad' ? (p.size   || '') :
      '';

    card.innerHTML = `
      <img class="card__img" src="${p.img}" alt="${p.name}">
      <div class="card__body">
        <div class="card__title">${p.name}</div>
        <div class="card__meta">
          ${p.brand}${metaExtra ? ' · ' + metaExtra : ''}
          ${p.inStock ? '' : ' · <span style="color:#ff8080">缺货</span>'}
        </div>
        <div class="card__price">
          ￥${p.price}/天
          <span style="color:#8abfff; font-size:12px; margin-left:8px;">
            热度 ${p.hot || 0}
          </span>
        </div>
      </div>`;
    list.appendChild(card);
  }

  const countEl = el('#count');
  if (countEl) countEl.textContent = rows.length;
}

// ===== 绑定筛选 / 搜索 / 价格等控件 =====
function bind(){
  // 搜索框
  el('#q').addEventListener('input', e=>{ state.q=e.target.value; render(); });

  // 分类 Tab
  els('[data-cat]').forEach(btn=>btn.addEventListener('click', e=>{
    state.cat = e.currentTarget.getAttribute('data-cat') || '';

    // tab 激活样式
    els('[data-cat]').forEach(b => b.classList.remove('active'));
    if(state.cat===''){
      const allTab = el('#tab-all');
      if (allTab) allTab.classList.add('active');
    } else {
      e.currentTarget.classList.add('active');
    }

    // 各类筛选区域
    const filterMouse     = el('#filter-mouse');
    const filterKeyboard  = el('#filter-keyboard');
    const filterMousepad  = el('#filter-mousepad');
    const filterMagnetic  = el('#filter-magnetic'); // 你没这个也没关系

    if (filterMouse)    filterMouse.style.display    = (state.cat==='mouse')    ? 'block' : 'none';
    if (filterKeyboard) filterKeyboard.style.display = (state.cat==='keyboard') ? 'block' : 'none';
    if (filterMousepad) filterMousepad.style.display = (state.cat==='mousepad') ? 'block' : 'none';
    if (filterMagnetic) filterMagnetic.style.display = (state.cat==='magnetic') ? 'block' : 'none';

    render();
  }));

  // 品牌 / 排序
  el('#brand').addEventListener('change', e=>{ state.brand = e.target.value; render(); });
  el('#sort').addEventListener('change',  e=>{ state.sort  = e.target.value; render(); });

  // 鼠标手型
  const handSel = el('#hand');
  if (handSel) handSel.addEventListener('change', e=>{ state.hand = e.target.value; render(); });

  // 键盘轴体
  const swSel = el('#switch');
  if (swSel) swSel.addEventListener('change', e=>{ state.switch = e.target.value; render(); });

  // 鼠标垫尺寸
  const sizeSel = el('#size');
  if (sizeSel) sizeSel.addEventListener('change', e=>{ state.size = e.target.value; render(); });

  // 库存过滤
  el('#onlyStock').addEventListener('change', e=>{ state.onlyStock = e.target.checked; render(); });

  // 价格区间
  const min  = el('#priceMin');
  const max  = el('#priceMax');
  const show = el('#priceShow');

  const updatePrice = ()=>{
    let a = parseInt(min.value||0,10), b = parseInt(max.value||0,10);
    if(a>b){ const t=a; a=b; b=t; min.value=a; max.value=b; }
    state.priceMin = a;
    state.priceMax = b;
    show.textContent = `￥${a} - ￥${b}`;
    render();
  };
  min.addEventListener('input', updatePrice);
  max.addEventListener('input', updatePrice);

  // 默认选中“全部”
  const allTab = document.getElementById('tab-all');
  if (allTab) allTab.classList.add('active');
  updatePrice();
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', ()=>{
  bind();
  render();  // 只用 products.js 里的数据
});
