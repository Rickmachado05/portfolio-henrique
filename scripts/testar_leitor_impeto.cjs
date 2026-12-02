const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const manifest=JSON.parse(fs.readFileSync('public/livros/impeto/livro.json','utf8'));
const reader=fs.readFileSync('public/livros/impeto/reader.js','utf8');
let stored={};
function run(query='',mobile=false){
  function element(){return {attrs:{},children:[],events:{},scrollLeft:0,scrollTop:0,getBoundingClientRect(){return {left:0,top:0,width:360,height:510}},style:{setProperty(){}},classList:{add(){}},replaceChildren(){this.children=[]},append(...items){this.children.push(...items)},setAttribute(k,v){this.attrs[k]=String(v)},addEventListener(name,fn){this.events[name]=fn},blur(){}}}
  const ids={};const $=id=>ids[id]??=element();
  let current='http://example.test/livros/impeto/index.html'+query;
  const context={window:{LIVRO:manifest,location:{href:current}},document:{getElementById:$,createElement:element,addEventListener(){},fullscreenEnabled:false},localStorage:{getItem:k=>stored[k]??null,setItem:(k,v)=>stored[k]=v},Image:class{constructor(){Object.assign(this,element())}},matchMedia:()=>({matches:mobile,addEventListener(){}}),setTimeout(){},URL,history:{state:null,replaceState(s,t,url){current=url}},console};
  vm.runInNewContext(reader,context);
  return {$,url:()=>current};
}
let r=run();assert.equal(r.$('page').value,1);assert.equal(r.$('spread').children[0].src,manifest.cover);r.$('next').onclick();assert.equal(r.$('page').value,2);r.$('bookmark').onclick();assert.equal(r.$('bookmark').attrs['aria-pressed'],'true');r=run();assert.equal(r.$('page').value,2);assert.equal(r.$('bookmark').attrs['aria-pressed'],'true');
for(const c of manifest.chapters.filter(c=>/^\d+ · /.test(c.title))){r=run('?pagina='+c.page);assert.equal(r.$('page').value,c.page);assert(!r.url().includes('?pagina='));assert(r.$('spread').children[0].src.endsWith(String(c.page).padStart(3,'0')+'.webp'));assert.equal(run().$('page').value,c.page);}
r.$('last').onclick();assert.equal(r.$('page').value,manifest.pages);assert.equal(r.$('next').disabled,true);r.$('first').onclick();r.$('toc').onclick();assert.equal(r.$('panel').hidden,false);r.$('panel-list').children[8].onclick();assert.equal(r.$('page').value,47);r.$('plus').onclick();assert.equal(r.$('reset').textContent,'125%');r.$('reset').onclick();assert.equal(r.$('reset').textContent,'100%');
assert.equal(run('?pagina=999').$('page').value,47);assert.equal(run('?pagina=abc').$('page').value,47);r=run('',true);assert.equal(r.$('spread').children.length,1);assert.equal(r.$('mode').attrs['aria-pressed'],'true');
const viewport=r.$('viewport'),touch=(x,y)=>({clientX:x,clientY:y}),fire=(name,touches,changedTouches=[])=>viewport.events[name]({touches,changedTouches,cancelable:true,preventDefault(){}});
const initial=Number(r.$('page').value);fire('touchstart',[touch(280,200)]);fire('touchmove',[touch(120,200)]);fire('touchend',[],[touch(120,200)]);assert.equal(r.$('page').value,initial+1);
const afterSwipe=r.$('page').value;fire('touchstart',[touch(100,200),touch(200,200)]);fire('touchmove',[touch(50,200),touch(250,200)]);fire('touchend',[],[touch(50,200),touch(250,200)]);assert.equal(r.$('reset').textContent,'200%');assert.equal(r.$('page').value,afterSwipe);
fire('touchstart',[touch(280,200)]);fire('touchmove',[touch(120,200)]);fire('touchend',[],[touch(120,200)]);assert.equal(r.$('page').value,afterSwipe);
for(let i=0;i<12;i++)r.$('plus').onclick();assert.equal(r.$('reset').textContent,'400%');r.$('reset').onclick();assert.equal(r.$('reset').textContent,'100%');
console.log('Teste de lógica JS em DOM simulado: 11 capítulos iniciados à esquerda, parâmetros inválidos, retomada, marcador, limites, sumário, zoom, modo móvel, deslize, pinça e deslocamento sem virada aprovados. Não substitui teste visual em navegador.');
