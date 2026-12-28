const $ = selector => document.querySelector(selector)
const map = $('#map'), view = $('#viewport'), filter = $('#filter')
const dialog = $('dialog'), status = $('#status')
const roles = {
  foundation: ['Foundation', 'root release wiring algorithm arrow separation blocks cosine signs',
    '<path d="M0 -21 18 -11 0 0 -18 -11Z" fill-opacity=".55"/><path d="M-18 -11 0 0V21L-18 10Z"/><path d="M18 -11 0 0V21L18 10Z" fill-opacity=".08"/>'],
  method: ['Method', 'bmpp optics dspm topology kalman tau delta surface vdt ald',
    '<path d="M0 -20 19 10 0 20 -19 10Z"/><path d="M0 -20V20L19 10Z" fill-opacity=".45"/>'],
  application: ['Application', 'vibe skills mcp database sound nano',
    '<rect x="-13" y="-13" width="26" height="26" transform="rotate(45)"/>'],
  experiment: ['Experiment', 'dorothea benches gravity','<circle r="12"/>']
}
function shape(role){
  return `<svg viewBox="-24 -24 48 48" aria-hidden="true" fill="currentColor" fill-opacity=".24" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">${roles[role][2]}</svg>`
}

async function loadTrace(){
  const bytes = await fetch('/assets/tree/tree.wasm').then(r=>r.arrayBuffer())
  return (await WebAssembly.instantiate(bytes)).instance.exports.trace
}
const trace = await loadTrace().catch(()=>null)
let timer, zoom = 100
const nodes = []
function stop(){
  clearInterval(timer)
  timer = null
  $('#play').textContent = '▷ Replay by date'
  status.textContent = ''
  nodes.forEach(n=>{
    n.classList.remove('active')
    n.classList.toggle('muted',!!filter.value && n.dataset.role!==filter.value)
  })
}
function show(node){
  stop()
  const position = nodes.indexOf(node)
  const route = []
  for(let base=0;base<nodes.length;base+=31){
    const block = nodes.slice(base,base+31)
    const mask = trace?.(Math.max(0,position-base),block.length)
    route.push(...block.filter((_,i)=>mask == null ? base+i>=position : mask & (1<<i)))
  }
  nodes.forEach(n=>n.classList.toggle('muted',!route.includes(n)))
  route.forEach(n=>n.classList.add('active'))
  const detail = $('#detail')
  detail.innerHTML = node.dataset.key==='root'
    ? '<small>Research overview</small><h3>ArrowSpace</h3><p>ArrowSpace connects embedding features in a graph to support spectral search. Follow the timeline to explore related research and other projects.</p><a href="https://github.com/tuned-org-uk/arrowspace-rs">Repository ↗</a>'
    : document.getElementById(node.dataset.key).innerHTML
  detail.querySelector('h3').id = 'name'
  if(route.length>1){
    const next = document.createElement('button')
    next.textContent = `Next: ${route[1].querySelector('b').textContent} →`
    next.onclick = ()=>show(route[1])
    detail.append(next)
  }
  if(!dialog.open) dialog.showModal()
  $('#close').focus()
}
$('#close').onclick = ()=>dialog.close()
dialog.onclose = stop
for(const [role,[label]] of Object.entries(roles)){
  filter.add(new Option(`Highlight: ${label}`,role))
  $('#legend').insertAdjacentHTML('beforeend',`<span data-role="${role}">${shape(role)}${label}</span>`)
}
function addNode(key,name,date,type){
  const role = Object.keys(roles).find(r=>roles[r][1].split(' ').includes(key))
  const node = document.createElement('button')
  node.className = 'node'
  // Each milestone advances one half-width and alternates sides of the trunk.
  node.style.gridColumn = `${nodes.length ? nodes.length+2 : 1} / span 2`
  node.dataset.key = key
  node.dataset.role = role
  if(date) node.dataset.date = date
  const caption = date ? `${date} · ${type}` : 'Research root'
  node.setAttribute('aria-label',`${name}, ${roles[role][0]}, ${caption}`)
  node.innerHTML = `${shape(role)}<span><b>${name}</b><small>${caption}</small></span>`
  node.onclick = ()=>show(node)
  nodes.push(node)
  map.append(node)
}
addNode('root','ArrowSpace')
// The catalogue runs newest first; the banner follows time forwards.
for(const source of [...document.querySelectorAll('article[data-date]')].reverse()){
  const type = source.querySelector('a').href.includes('zenodo.org')?'Zenodo':'Code'
  addNode(source.id,source.querySelector('h3').textContent,source.dataset.date,type)
}
filter.onchange = stop
function scale(value){
  zoom = Math.max(65,Math.min(160,value))
  map.style.zoom = `${zoom}%`
  $('#reset').textContent = `${zoom}%`
}
$('#plus').onclick = ()=>scale(zoom+15)
$('#minus').onclick = ()=>scale(zoom-15)
$('#reset').onclick = ()=>{scale(100);view.scrollTo(0,0)}
function move(direction){
  view.scrollBy({left:direction * view.clientWidth * .75,
    behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
$('#earlier').onclick = ()=>move(-1)
$('#later').onclick = ()=>move(1)
let drag
view.onpointerdown = e=>{
  if(e.pointerType==='mouse' && !e.target.closest('button')){
    view.setPointerCapture(e.pointerId)
    drag = [e.clientX+view.scrollLeft,e.clientY+view.scrollTop]
  }
}
view.onpointermove = e=>{if(drag) view.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY)}
view.onlostpointercapture = ()=>drag=null
$('#play').onclick = ()=>{
  if(timer) return stop()
  filter.value = ''
  const queue = [...nodes]
  queue.forEach(n=>n.classList.add('muted'))
  $('#play').textContent = 'Stop replay'
  function advance(){
    if(!queue.length) return stop()
    const n = queue.shift()
    n.classList.remove('muted')
    n.classList.add('active')
    status.textContent = `${n.dataset.date || 'Root'} · ${n.querySelector('b').textContent}`
    n.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  timer = setInterval(advance,1400)
  advance()
}
$('#explorer').hidden = false
if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
