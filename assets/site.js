/* 사이드바·라우팅·복사 버튼. 새 강의는 index.html에 <article data-part data-short data-desc> 만 추가하면 목차에 자동 반영된다. */
{
  const root = document.documentElement;
  const book = document.body.dataset.book || 'Techbook';
  const doneKey = 'done-' + book;
  root.classList.add('js');
  const arts = [...document.querySelectorAll('main > article')];
  const lecs = arts.filter(a => a.dataset.short);
  const store = {
    get(k){ try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch(e){ return []; } },
    set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = a => a.dataset.num || '';

  /* 사이드바 */
  const nav = document.getElementById('nav');
  let html = '<a href="#home" data-id="home"><span class="n">·</span><span class="t">처음 읽는 분께</span></a>';
  let part = '';
  for (const a of lecs) {
    if (a.dataset.part !== part) { part = a.dataset.part; html += `<h4>${esc(part)}</h4>`; }
    html += `<a href="#${a.id}" data-id="${a.id}"><span class="n"><span>${esc(label(a))}</span></span><span class="t">${esc(a.dataset.short)}</span></a>`;
  }
  if (document.getElementById('plan')) html += '<h4>계획</h4><a href="#plan" data-id="plan"><span class="n">↳</span><span class="t">학습 일정 (초안)</span></a>';
  nav.innerHTML = html;

  /* 표지 목차 */
  const toc = document.getElementById('toc');
  if (toc) {
    let t = '', p = '';
    for (const a of lecs) {
      if (a.dataset.part !== p) { p = a.dataset.part; t += `<h4>${esc(p)}</h4>`; }
      t += `<a href="#${a.id}"><span class="n">${esc(label(a))}</span><b>${esc(a.querySelector('h2').textContent.replace(/^\d+/, '').trim())}</b><span>${esc(a.dataset.desc || '')}</span></a>`;
    }
    toc.innerHTML = t;
  }

  /* 이전·다음, 다 읽음 체크 */
  const order = [arts.find(a => a.id === 'home'), ...lecs, arts.find(a => a.id === 'plan')].filter(Boolean);
  order.forEach((a, i) => {
    const prev = order[i - 1], next = order[i + 1];
    const name = x => x.dataset.short ? `${label(x)}강 ${x.dataset.short}` : (x.id === 'plan' ? '학습 일정' : '처음으로');
    let h = '';
    if (a.dataset.short) h += `<label class="mark"><input type="checkbox" data-done="${a.id}"> 이 강의 다 읽음</label>`;
    h += '<nav class="pn">';
    if (prev) h += `<a href="#${prev.id}"><small>이전</small>${esc(name(prev))}</a>`;
    if (next) h += `<a class="nx" href="#${next.id}"><small>다음</small>${esc(name(next))}</a>`;
    a.insertAdjacentHTML('beforeend', h + '</nav>');
  });
  const paintDone = () => {
    const d = store.get(doneKey);
    nav.querySelectorAll('a').forEach(x => x.classList.toggle('done', d.includes(x.dataset.id)));
    document.querySelectorAll('[data-done]').forEach(c => { c.checked = d.includes(c.dataset.done); });
  };
  document.addEventListener('change', e => {
    const c = e.target.closest('[data-done]'); if (!c) return;
    let d = store.get(doneKey).filter(x => x !== c.dataset.done);
    if (c.checked) d.push(c.dataset.done);
    store.set(doneKey, d); paintDone();
  });

  /* 라우팅: #l1 … #l14, #plan, #home */
  const show = () => {
    const id = location.hash.slice(1);
    const target = arts.find(a => a.id === id) || arts.find(a => a.id === 'home');
    arts.forEach(a => a.classList.toggle('on', a === target));
    nav.querySelectorAll('a').forEach(x => {
      if (x.dataset.id === target.id) { x.setAttribute('aria-current', 'page'); x.scrollIntoView({block: 'nearest', inline: 'center'}); }
      else x.removeAttribute('aria-current');
    });
    document.title = (target.dataset.short ? `${label(target)}강 ${target.dataset.short} · ` : '') + book + ' · Techbook';
    window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', show);

  /* 코드 주석 색, 복사 버튼 */
  document.querySelectorAll('pre').forEach(pre => {
    pre.innerHTML = pre.innerHTML.replace(/(^|\s)(#[^\n]*)/g, '$1<span class="c">$2</span>').replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="c">$1</span>');
    const box = pre.parentElement;
    if (!box.classList.contains('code')) return;
    if (!box.querySelector('.cap')) box.classList.add('nocap');
    const b = document.createElement('button');
    b.className = 'cp'; b.type = 'button'; b.textContent = '복사';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText); b.textContent = '복사됨'; }
      catch (e) { b.textContent = '선택해서 복사하세요'; }
      setTimeout(() => { b.textContent = '복사'; }, 1600);
    });
    box.appendChild(b);
  });

  /* 좁은 화면 표: 칸 이름 붙이기 */
  document.querySelectorAll('table.stack').forEach(t => {
    const heads = [...t.querySelectorAll('thead th')].map(th => th.textContent);
    t.querySelectorAll('tbody tr').forEach(tr => [...tr.cells].forEach((td, i) => { td.dataset.l = heads[i] || ''; }));
  });

  paintDone();
  show();
}
