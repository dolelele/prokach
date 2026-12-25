let d={p:{age:'',h:'',w:'',goal:'Набрать массу',place:'Зал',health:'',wake:'07:00',key:''},cur:{},log:[]};
try{Object.assign(d,JSON.parse(localStorage.getItem('prokach')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('prokach',JSON.stringify(d))}catch(e){}};
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
// name|group|technique
const E={Зал:{'Низ тела':['Жим ногами|Ноги|Не выпрямляйте колени до щелчка, поясницу прижмите','Разгибания ног|Ноги|Плавно, без рывка','Сгибания ног|Ноги|Таз не отрывать','Подъёмы на носки|Икры|Пауза в верхней точке'],
'Верх тела':['Жим гантелей лёжа|Грудь|Лопатки сведены, ступни на полу','Тяга верхнего блока|Спина|Тяните локтями к бокам','Жим гантелей сидя|Плечи|Не прогибайте поясницу','Сгибания на бицепс|Руки|Локти у корпуса','Разгибания на блоке|Руки|Двигаются только предплечья'],
'Всё тело':['Гоблет-присед|Ноги|Колени по направлению носков','Румынская тяга|Спина|Спина прямая, таз назад','Жим на наклонной|Грудь|Опускайте подконтрольно','Горизонтальная тяга|Спина|Без раскачки','Скручивания|Пресс|Не тяните шею']},
Дом:{'Низ тела':['Приседания|Ноги|Пятки на полу','Выпады|Ноги|Корпус ровно','Ягодичный мост|Ноги|Пауза наверху','Подъёмы на носки|Икры|Медленно вниз'],
'Верх тела':['Отжимания|Грудь|Тело прямой линией','Узкие отжимания|Руки|Локти вдоль тела','Отжимания ноги выше|Плечи|Опора устойчивая','Супермен|Спина|Без рывков'],
'Всё тело':['Приседания с паузой|Ноги|Пауза 2 секунды','Отжимания|Грудь|Можно с колен','Супермен|Спина|Пауза наверху','Скручивания|Пресс|Поясница на полу']}};
const DAYS={1:'Низ тела',3:'Верх тела',5:'Всё тело'},RANK=['Искра','Росток','Крепыш','Атлет','Скала','Титан'];
let tab='Главная',day=DAYS[new Date().getDay()]||'Низ тела',iv;
const list=()=>E[d.p.place][day].map(x=>x.split('|'));
const sets=n=>d.cur[n]||=[0,1,2].map(()=>({kg:'',r:'',ok:false}));
const last=n=>{for(let i=d.log.length-1;i>=0;i--){const s=d.log[i].ex[n];if(s)return s.map(x=>(x.kg?x.kg+' кг × ':'')+(x.r||'?')).join(', ')}return''};
function stats(){const g={Ноги:0,Икры:0,Грудь:0,Спина:0,Плечи:0,Руки:0,Пресс:0};let n=0;d.log.forEach(l=>Object.entries(l.g).forEach(([k,v])=>{g[k]+=v;n+=v}));return{g,n}}
const bars=g=>Object.entries(g).map(([k,v])=>`<p>${k}: <b>${RANK[Math.min(5,v/20|0)]}</b> <small>${v} подх.</small><progress max="20" value="${v>=100?20:v%20}"></progress></p>`).join('');
const summary=()=>`Ты осторожный фитнес-тренер, отвечай по-русски и коротко. Не ставь диагнозы. Если возраст меньше 18 или не указан: без диет, калорий и максимальных весов. Возраст ${d.p.age||'не указан'}, рост ${d.p.h}, вес ${d.p.w}, цель: ${d.p.goal}, место: ${d.p.place}, ограничения: ${d.p.health||'не указаны'}. Последние тренировки: ${JSON.stringify(d.log.slice(-3))}.`;
const V={
Главная(){const s=stats(),now=new Date().getDay(),week=d.log.filter(l=>Date.now()-l.t<6048e5).length;
return `<h2>Привет!</h2><div class="c"><h3>${DAYS[now]?'Сегодня: '+DAYS[now]:'Сегодня отдых'}</h3><small>План: пн низ, ср верх, пт всё тело</small><p><button class="p w" data-go="Зал">${DAYS[now]?'Начать':'Хочу сегодня'}</button></p></div>
<div class="c">Уровень <b>${1+(s.n/15|0)}</b> · за 7 дней: ${week}/3<progress max="15" value="${s.n%15}"></progress></div><div class="c"><h3>Ранги мышц</h3>${bars(s.g)}</div>`},
Зал(){return `<h2>${day}</h2><label><select data-day>${Object.keys(E[d.p.place]).map(x=>`<option ${x===day?'selected':''}>${x}</option>`).join('')}</select></label><div class="c"><small>Разминка 5–10 минут. Техника важнее веса, тяжёлые подходы со страховкой. Боль, головокружение: стоп.</small></div>`+list().map(([n,g,h],i)=>`<div class="c"><h3>${n}</h3><small>${g} · ${h}${last(n)?'<br>Прошлый раз: '+esc(last(n)):''}</small>${sets(n).map((s,j)=>`<div class="r" data-i="${i}" data-j="${j}"><span>${j+1}</span><input inputmode="decimal" placeholder="кг" data-f="kg" value="${esc(s.kg)}"><input inputmode="numeric" placeholder="повт. 8–12" data-f="r" value="${esc(s.r)}"><button data-ok class="${s.ok?'on':''}">✓</button></div>`).join('')}<button data-add="${i}">+ Подход</button></div>`).join('')+`<button class="p w" id="fin">Завершить тренировку</button>`},
Журнал(){return `<h2>Журнал</h2>`+(d.log.slice().reverse().map(l=>`<div class="c"><b>${new Date(l.t).toLocaleDateString('ru')} · ${esc(l.day)}</b>${Object.entries(l.ex).map(([n,s])=>`<p>${esc(n)}<br><small>${s.map(x=>esc((x.kg?x.kg+' кг × ':'')+(x.r||'?'))).join(', ')}</small></p>`).join('')}</div>`).join('')||'<p>Пока пусто. Отметьте подходы и завершите тренировку.</p>')},
Помощник(){return `<h2>Помощник</h2><div class="c"><textarea id="q" rows="3" placeholder="Что улучшить? Что поесть после зала?"></textarea><p><button class="p w" id="cl">Скопировать для Claude</button></p>${d.p.key?'<button class="w" id="ds">Спросить DeepSeek</button>':''}<p id="out"></p></div>`},
Ещё(){const i=(k,l,t='text')=>`<label>${l}<input type="${t}" data-p="${k}" value="${esc(d.p[k])}"></label>`,s=(k,l,o)=>`<label>${l}<select data-p="${k}">${o.map(x=>`<option ${d.p[k]===x?'selected':''}>${x}</option>`).join('')}</select></label>`;
const[h,m]=(d.p.wake||'07:00').split(':').map(Number),f=x=>{x=(x+2880)%1440;return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')},bed=h*60+m-(d.p.age>=18?495:555);
return `<h2>Профиль и сон</h2><div class="c">${i('age','Возраст','number')+i('h','Рост, см','number')+i('w','Вес, кг','number')+s('goal','Цель',['Набрать массу','Стать сильнее','Стать рельефнее'])+s('place','Где занимаюсь',['Зал','Дом'])+i('health','Травмы и болезни')}<small>Готовый план травмы не учитывает: с ними сначала к врачу. Младше 18 — в зале под присмотром взрослого.</small></div>
<div class="c">${i('wake','Подъём','time')}<p>Убрать телефон: <b>${f(bed-45)}</b><br>Лечь спать: <b>${f(bed)}</b></p><small>Будильник поставьте в «Часах».</small></div>
<div class="c">${i('key','Ключ DeepSeek (необязательно)','password')}</div><div class="c"><button class="w" id="exp">Скопировать резервную копию</button><p><textarea id="bk" rows="2" placeholder="Вставьте копию сюда"></textarea></p><button class="w" id="imp">Восстановить</button></div>`}};
function draw(){$('m').innerHTML=V[tab]();$('n').innerHTML=Object.keys(V).map(x=>`<button data-go="${x}" class="${x===tab?'on':''}">${x}</button>`).join('')}
function rest(){clearInterval(iv);const end=Date.now()+90000,t=$('t'),f=()=>{const s=Math.ceil((end-Date.now())/1000);t.textContent=s>0?'Отдых '+s+' с · закрыть':'Следующий подход!';if(s<=0){clearInterval(iv);navigator.vibrate?.(300)}};t.hidden=false;iv=setInterval(f,500);f()}
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);b.textContent='Скопировано ✓'}catch(e){prompt('Скопируйте:',t)}};
document.oninput=e=>{const x=e.target,r=x.closest('.r');if(r){sets(list()[r.dataset.i][0])[r.dataset.j][x.dataset.f]=x.value;save()}else if(x.dataset.p){d.p[x.dataset.p]=x.value;save()}};
document.onchange=e=>{if('day' in e.target.dataset){day=e.target.value;draw()}else if(e.target.dataset.p==='wake')draw()};
document.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset,r=b.closest('.r');
if(x.go){tab=x.go;draw();scrollTo(0,0)}
else if('ok' in x){const s=sets(list()[r.dataset.i][0])[r.dataset.j];s.ok=!s.ok;b.classList.toggle('on',s.ok);save();if(s.ok)rest()}
else if(x.add){sets(list()[x.add][0]).push({kg:'',r:'',ok:false});save();draw()}
else if(b.id==='t'){clearInterval(iv);b.hidden=true}
else if(b.id==='fin'){const l={t:Date.now(),day,ex:{},g:{}};for(const[n,g]of list()){const s=sets(n).filter(s=>s.ok);if(s.length){l.ex[n]=s;l.g[g]=(l.g[g]||0)+s.length}}if(!Object.keys(l.ex).length){b.textContent='Сначала отметьте подходы ✓';return}d.log.push(l);d.cur={};save();tab='Главная';draw();scrollTo(0,0)}
else if(b.id==='cl'){await copy(summary()+' Вопрос: '+$('q').value,b);$('out').innerHTML='Теперь откройте приложение Claude и вставьте текст в новый чат.'}
else if(b.id==='ds'){const o=$('out');o.textContent='Думаю…';b.disabled=true;try{const a=await fetch('https://api.deepseek.com/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+d.p.key.trim()},body:JSON.stringify({model:'deepseek-flash',messages:[{role:'system',content:summary()},{role:'user',content:$('q').value}]})});if(!a.ok)throw a.status;o.textContent=(await a.json()).choices[0].message.content}catch(err){o.textContent='Ошибка DeepSeek ('+(err.message||err)+'). Проверьте интернет, ключ и баланс или спросите Claude.'}b.disabled=false}
else if(b.id==='exp'){const c=structuredClone(d);c.p.key='';copy(JSON.stringify(c),b)}
else if(b.id==='imp'){try{const c=JSON.parse($('bk').value);if(!c.p||!Array.isArray(c.log))throw 0;c.p.key=d.p.key;d=c;d.cur||={};save();draw()}catch(e){b.textContent='Это не копия'}}};
draw();navigator.serviceWorker?.register('sw.js');
