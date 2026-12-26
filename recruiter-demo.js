/* Public, in-memory fictional demo. No storage, network requests or real checkout. */
'use strict';
const products=Object.freeze([
 {id:'mixer',name:'Numark Party Mix II',category:'Mixers',price:129,image:'images/Numark party mix.png'},
 {id:'headphone',name:'Pioneer DJ HDJ Cue',category:'Headphones',price:27,image:'images/pioneer_dj_hdj-removebg-preview.png'},
 {id:'speaker',name:'Pioneer VM-70',category:'Speakers',price:49,image:'images/VM-50-1-removebg-preview.png'},
 {id:'sony',name:'Sony MDR 7506',category:'Headphones',price:89.99,image:'images/sony mdr 7506.png'},
 {id:'rane',name:'Rane Sixty-One DJ Mixer',category:'Mixers',price:169.99,image:'images/ezgif-2-549b2886d9-removebg-preview.png'},
 {id:'pioneer',name:'Pioneer DJM-900 NXS 2',category:'Mixers',price:2399.99,image:'images/Pioneer-removebg-preview.png'}
]);
const state={category:'all',cart:new Map()};
const $=id=>document.getElementById(id);
const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
function element(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function button(label,fn,cls){const b=element('button',label,cls);b.type='button';b.addEventListener('click',fn);return b}
function change(id,delta){const next=(state.cart.get(id)||0)+delta;if(next>0)state.cart.set(id,Math.min(next,20));else state.cart.delete(id);$('demo-result').textContent='';renderCart()}
function renderCatalog(){const query=$('search-products').value.trim().toLowerCase();const chosen=products.filter(p=>(state.category==='all'||p.category===state.category)&&p.name.toLowerCase().includes(query));$('product-list').replaceChildren();$('empty-catalog').hidden=chosen.length>0;for(const p of chosen){const article=element('article','', 'demo-product');const img=element('img');img.src=p.image;img.alt=p.name;img.loading='lazy';article.append(img,element('h3',p.name),element('small',p.category),element('strong',money(p.price)),button('Add to sample cart',()=>change(p.id,1),'demo-cta'));$('product-list').append(article)}}
function renderCart(){let total=0,count=0;const list=$('cart-lines');list.replaceChildren();for(const [id,qty] of state.cart){const p=products.find(item=>item.id===id);if(!p)continue;total+=qty*p.price;count+=qty;const li=element('li');li.append(element('span',p.name),element('small',money(p.price)+' × '+qty));const actions=element('div','', 'demo-qty');const minus=button('−',()=>change(id,-1));minus.setAttribute('aria-label','Decrease '+p.name);const plus=button('+',()=>change(id,1));plus.setAttribute('aria-label','Increase '+p.name);const remove=button('Remove',()=>{state.cart.delete(id);$('demo-result').textContent='';renderCart()});remove.setAttribute('aria-label','Remove '+p.name);actions.append(minus,element('span',String(qty)),plus,remove);li.append(actions);list.append(li)}$('cart-count').textContent=String(count);$('cart-total').textContent=money(total);$('cart-empty').hidden=count>0;$('sample-checkout').disabled=count===0}
$('search-products').addEventListener('input',renderCatalog);document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{state.category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(other=>{const active=other===b;other.classList.toggle('selected',active);other.setAttribute('aria-pressed',String(active))});renderCatalog()}));
$('reset-cart').addEventListener('click',()=>{state.cart.clear();$('demo-result').textContent='';renderCart()});
$('sample-checkout').addEventListener('click',()=>{$('demo-result').textContent='Checkout preview complete! No order was placed and no payment was taken.'});
renderCatalog();renderCart();
