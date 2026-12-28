// 정적 페이지용 작은 데이터 런타임: 데이터 파일을 읽고, 계산하고, data-draw 요소를 그립니다.
// 페이지에서 먼저 window.DASH_SOURCES = {이름: '파일 경로'} 를 정의합니다.
(() => {
  const store = {}, calcs = {}, draws = {}, listeners = [];
  let params = Object.fromEntries(new URLSearchParams(location.search)), queued = false;
  const rowsOf = d => Array.isArray(d) ? d : d && Array.isArray(d.rows) ? d.rows : d;
  function data(id) {
    if (!calcs[id]) return store[id] || {status: 'loading', data: null};
    const c = calcs[id], input = c.inputs.map(data);
    if (input.some(d => d.status === 'error')) return {status: 'error', data: null};
    if (input.some(d => d.status !== 'ok')) return {status: 'loading', data: null};
    const key = JSON.stringify(params);
    if (c.key !== key) { c.value = c.fn(...input.map(d => rowsOf(d.data))); c.key = key; }
    return {status: 'ok', data: c.value};
  }
  function render() {
    queued = false;
    listeners.forEach(f => f());
    for (const [name, fn] of Object.entries(draws))
      document.querySelectorAll(`[data-draw="${name}"]`).forEach(el => { try { fn(el); } catch (e) { console.error(name, e); } });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(render); } }
  window.dash = {
    colors: ['var(--c0)', 'var(--c1)'],
    data, params: () => ({...params}),
    setParams(p) {
      params = {...params, ...p};
      const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '')).toString();
      history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
      queue();
    },
    calc(id, c) { calcs[id] = {...c}; queue(); },
    draw(name, fn) { draws[name] = fn; queue(); },
    onData(fn) { listeners.push(fn); queue(); }
  };
  for (const [id, url] of Object.entries(window.DASH_SOURCES))
    (url.endsWith('.csv') ? d3.csv(url) : d3.json(url))
      .then(d => { store[id] = {status: 'ok', data: d}; }, e => { console.error(id, e); store[id] = {status: 'error', data: null}; })
      .then(queue);
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; queue(); } });
})();
