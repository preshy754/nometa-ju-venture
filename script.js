const escHtml=v=>String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
﻿const WA="2348066293372";
const BEST=["Double Root Coffee","Weight Loss Combo","Gluta Glow Sparkle","Maca Combo"];
const products=[
["Double Root Coffee",15000,"Men","double-root.jpg","Herbal coffee for men's energy and vitality."],
["Weight Gain Tablets",6000,"Weight","weight-gain.jpg","Supports healthy appetite and weight gain."],
["Weight Loss Combo",19500,"Weight","weight-loss.jpg","Weight management support combo."],
["Fish Oil Omega 3",7000,"Vitamins","fish-oil.jpg","Omega 3 support for heart and joints."],
["Gluta Glow Sparkle",10000,"Skin","gluta-glow.jpg","Helps support a clear, radiant glow."],
["Vitamin C",7500,"Vitamins","vitamin-c.jpg","Daily immune and skin support."],
["Vitamin E",7500,"Vitamins","vitamin-e.jpg","Antioxidant support for skin health."],
["Evening Primrose",8000,"Women","evening-primrose.jpg","Women's hormonal balance support."],
["Flat Tummy",7500,"Weight","flat-tummy.jpg","Supports digestion and tummy care."],
["Collagen + Glutathione",6500,"Skin","collagen.jpg","Skin firmness and glow support."],
["Breast Firming Pills",7500,"Women","breast-firming.jpg","Women's body care support."],
["Ascorbic Acid",10000,"Skin","ascorbic.jpg","Vitamin C skin brightening support."],
["Smokers Tea",6000,"Men","smokers-tea.jpg","Herbal tea for daily cleansing."],
["Women's Probiotic Gummies",8000,"Women","probiotic.jpg","Gut and feminine health support."],
["Maca Combo",20000,"Women","maca.jpg","Maca support for curves and energy."],
["Dripping Pill (10 pills)",1500,"Women","dripping.jpg","Women's intimate care support."],
["Stretch Marks Oil",5000,"Skin","stretch-marks.jpg","Nourishing oil for stretch mark care."]];
let cat="All";
const cats=["All",...new Set(products.map(p=>p[2]))];
const filters=document.getElementById("filters"),grid=document.getElementById("grid"),search=document.getElementById("search");


filters.innerHTML=cats.map(c=>`<button data-cat="${escHtml(c)}" onclick="setCat(this.dataset.cat,this)" class="${c=='All'?'active':''}">${escHtml(c)}</button>`).join("");
function setCat(c,b){cat=c;document.querySelectorAll(".filters button").forEach(x=>x.classList.toggle("active",x.textContent==c));render();document.querySelector("main").scrollIntoView({behavior:"smooth"})}
function render(){const q=search.value.toLowerCase();
const list=products.filter(p=>(cat=="All"||p[2]==cat)&&p[0].toLowerCase().includes(q));list.sort((a,b)=>BEST.includes(b[0])-BEST.includes(a[0]));
grid.innerHTML=list.length?list.map(p=>`
<div class="card">${p[0]=="Stretch Marks Oil"?'<span class="badge restock">RESTOCKED</span>':BEST.includes(p[0])?'<span class="badge">BEST SELLER</span>':''}<img src="images/${escHtml(p[3])}"><div class="body">
<span class="cat">${escHtml(p[2])}</span><h3>${escHtml(p[0])}</h3><p class="desc">${escHtml(p[4])}</p>
<div class="price">₦${p[1].toLocaleString()}</div>
<a class="order" href="https://wa.me/${WA}?text=${encodeURIComponent('Hello Nometa Ju Venture, I want to order '+p[0]+' - ₦'+p[1].toLocaleString())}">Order on WhatsApp</a>
</div></div>`).join(""):`<div class="empty"><h3>No product found</h3><p>Try another search, or chat us on WhatsApp.</p></div>`}
search.oninput=render;render();








