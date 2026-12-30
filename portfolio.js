/* AUEZOV LIBRARY — bilingual competition portfolio, local static materials. */
(function(){
'use strict';
const base='assets/portfolio/';
const pdf=(n,kk,ru,pages)=>({type:'pdf',file:'section-'+n+'.pdf',kk,ru,pages});
const video=(file,kk,ru)=>({type:'video',file:file+'.mp4',poster:file+'.jpg',kk,ru});
const entries=[
 {id:'library-portfolio',kk:'Кітапхана портфолиосы',ru:'Портфолио библиотеки',descKk:'Үш оқу жылындағы кітап қоры, оқырмандар, келушілер, кітап беру көрсеткіштері және цифрландыру.',descRu:'Книжный фонд, читатели, посещения, книговыдача и цифровизация за три учебных года.',materials:[pdf(1,'Кітапхана портфолиосы','Портфолио библиотеки',12)]},
 {id:'library-video',kk:'«Заманауи кітапхана тынысы» бейнеролигі',ru:'Видеоролик «Жизнь современной библиотеки»',descKk:'Кітапхана кеңістігі, жабдықталуы және жобалары туралы бейнетаныстырылым.',descRu:'Видеопрезентация пространства, оснащения и проектов школьной библиотеки.',materials:[video('library-tour','Заманауи кітапхана тынысы','Жизнь современной библиотеки')]},
 {id:'author-project',kk:'Авторлық жоба',ru:'Авторский проект',descKk:'«Тіл керуені. Кітаптан өнерге» — оқуға қызығушылықты, шығармашылықты және ұлттық құндылықтарды дамытуға арналған үш жылдық мектепішілік жоба.',descRu:'«Тіл керуені. Кітаптан өнерге» («Караван языка. От книги к искусству») — трёхлетний школьный проект по развитию интереса к чтению, творчества и национальных ценностей.',materials:[pdf(3,'Тіл керуені. Кітаптан өнерге','Авторский проект',15)]},
 {id:'writers',kk:'Жазушылармен байланыс',ru:'Связь с писателями',descKk:'Қаламгерлермен және мәдениет өкілдерімен кездесулер, Мұхтар Әуезовтің әдеби мұрасын таныту.',descRu:'Встречи с писателями и деятелями культуры, знакомство с литературным наследием Мухтара Ауэзова.',materials:[pdf(4,'Қаламгерлермен байланыс','Взаимодействие с писателями',5)]},
 {id:'conferences',kk:'Оқырмандар конференциялары мен іс-шаралар',ru:'Читательские конференции и мероприятия',descKk:'Оқырман конференциялары, әдеби сайыстар, кездесулер мен кітапхана іс-шараларының материалдары.',descRu:'Материалы читательских конференций, литературных конкурсов, встреч и библиотечных мероприятий.',materials:[pdf(5,'Оқырмандар конференциялары мен іс-шаралары','Конференции и мероприятия',75)]},
 {id:'book-trailer',kk:'Буктрейлер бейнеролигі',ru:'Видеобуктрейлеры',descKk:'Оқырмандардың әдеби шығармаларды таныстыратын бейнежұмыстары.',descRu:'Видеоработы читателей, знакомящие зрителей с литературными произведениями.',materials:[video('reader-trailer','Оқырманның буктрейлері','Читательский буктрейлер'),video('animated-trailer','Қос терек туралы буктрейлер','Анимационный буктрейлер о двух тополях'),video('zhambyl-trailer','Жамбыл Жабаев','Жамбыл Жабаев'),video('jusan-trailer','Жусан иісі','Жусан иісі (Запах полыни)')]},
 {id:'book-fair',kk:'Кітап көрме-жәрмеңкесі',ru:'Книжная выставка-ярмарка',descKk:'8 наурызға арналған «5–4–3–2–1 кітап тренді» шығармашылық көрме-жәрмеңкесінің тәжірибесі.',descRu:'Опыт творческой книжной выставки-ярмарки «5–4–3–2–1 книжный тренд», посвящённой 8 Марта.',materials:[pdf(7,'Кітап көрме-жәрмеңкесі','Книжная выставка-ярмарка',5)]},
 {id:'media',kk:'БАҚ-та жариялануы',ru:'Публикации в СМИ',descKk:'Әдеби клубтар, көрмелер, конференциялар, кездесулер мен акциялар туралы жарияланымдар.',descRu:'Публикации о литературных клубах, выставках, конференциях, встречах и акциях.',materials:[pdf(8,'БАҚ-та жариялануы','Публикации в СМИ',2)]}
];
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const stats=[['2024–2025',53046,1334,7924,21232],['2025–2026',51643,1457,8315,21466],['2026–2027',45523,1563,9425,23040]];
function statistics(T){
 const labels=[T('Книжный фонд','Кітап қоры'),T('Читатели','Оқырмандар'),T('Посещения','Келу саны'),T('Выдано книг','Берілген кітаптар')];
 return '<section class="lp-stats" aria-label="'+E(T('Статистика библиотеки','Кітапхана статистикасы'))+'"><div class="lp-stat-grid">'+labels.map((label,i)=>'<div class="lp-stat"><strong>'+num(stats[2][i+1])+'</strong><span>'+E(label)+'</span></div>').join('')+'</div><p class="lp-stat-note">'+T('По данным портфолио за 2026–2027 учебный год','2026–2027 оқу жылының портфолио деректері бойынша')+'</p><details class="lp-comparison"><summary>'+T('Динамика за три учебных года','Үш оқу жылындағы динамика')+'</summary><div class="tablebox"><table><thead><tr><th>'+T('Учебный год','Оқу жылы')+'</th>'+labels.map(l=>'<th>'+E(l)+'</th>').join('')+'</tr></thead><tbody>'+stats.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(n=>'<td>'+num(n)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details></section>';
}
function media(m,kk,T){
 const title=kk?m.kk:m.ru,path=base+m.file;
 if(m.type==='pdf')return '<article class="lp-material"><div class="lp-material-label"><span class="lp-format">PDF</span><div><strong>'+E(title)+'</strong><small>'+m.pages+' '+T('стр.','бет')+'</small></div></div><div class="lp-actions"><button type="button" class="primary compact" data-lp-pdf="'+E(path)+'" data-lp-title="'+E(title)+'" data-lp-lang="'+(kk?'kk':'ru')+'">'+T('Читать на сайте','Сайтта оқу')+'</button><a class="secondary compact" href="'+E(path)+'" target="_blank" rel="noopener">'+T('Открыть PDF','PDF ашу')+' ↗</a><a class="secondary compact" href="'+E(path)+'" download>'+T('Скачать','Жүктеу')+'</a></div></article>';
 return '<article class="lp-material lp-video"><h3>'+E(title)+'</h3><video controls playsinline preload="none" data-lp-src="'+E(path)+'" data-lp-poster="'+E(base+m.poster)+'" aria-label="'+E(title)+'"></video><div class="lp-actions"><a class="secondary compact" href="'+E(path)+'" target="_blank" rel="noopener">'+T('Открыть видео','Бейнені ашу')+' ↗</a></div><p class="lp-video-error" hidden>'+T('Видео не загрузилось. Попробуйте открыть его по ссылке.','Бейне жүктелмеді. Сілтемемен ашып көріңіз.')+'</p></article>';
}
function render(lang){
 const kk=lang==='kk',T=(ru,kz)=>kk?kz:ru;
 return '<section class="lp-portfolio"><div class="lp-heading"><h1 class="page-title">'+T('Лучшая библиотека','Үздік кітапхана')+'</h1><p>'+T('Конкурсное портфолио школьной библиотеки имени Мухтара Ауэзова','Мұхтар Әуезов атындағы мектеп кітапханасының байқау портфолиосы')+'</p></div>'+statistics(T)+'<div class="lp-grid">'+entries.map((entry,i)=>'<details class="lp-card" id="'+entry.id+'"><summary><span class="lp-number">'+String(i+1).padStart(2,'0')+'</span><div><h2>'+E(kk?entry.kk:entry.ru)+'</h2><span class="lp-count">'+entry.materials.length+' '+(entry.materials[0].type==='pdf'?T('PDF-документ','PDF құжат'):T('видео','бейне'))+'</span></div><span class="lp-chevron" aria-hidden="true"></span></summary><div class="lp-content"><p>'+E(kk?entry.descKk:entry.descRu)+'</p>'+entry.materials.map(m=>media(m,kk,T)).join('')+'</div></details>').join('')+'</div></section>';
}
function loadVideos(card){
 card.querySelectorAll('video[data-lp-src]').forEach(v=>{
  if(card.open){if(!v.hasAttribute('src')){v.poster=v.dataset.lpPoster;v.src=v.dataset.lpSrc;v.addEventListener('error',()=>{v.closest('.lp-video').querySelector('.lp-video-error').hidden=false});}}
  else v.pause();
 });
}
document.addEventListener('toggle',e=>{if(e.target.matches?.('.lp-card'))loadVideos(e.target)},true);
document.addEventListener('play',e=>{if(e.target.matches?.('.lp-video video'))document.querySelectorAll('.lp-video video').forEach(v=>{if(v!==e.target)v.pause()})},true);
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-lp-pdf]');if(!b)return;
 const kk=b.dataset.lpLang==='kk',T=(ru,kz)=>kk?kz:ru;
 const d=document.createElement('dialog');d.className='lp-pdf-dialog';d.setAttribute('aria-label',b.dataset.lpTitle);
 d.innerHTML='<div class="lp-pdf-head"><h2>'+E(b.dataset.lpTitle)+'</h2><button class="icon-btn" type="button" aria-label="'+T('Закрыть','Жабу')+'">×</button></div><div class="lp-actions"><a class="secondary compact" href="'+E(b.dataset.lpPdf)+'" target="_blank" rel="noopener">'+T('Открыть в отдельной вкладке','Жаңа қойындыда ашу')+' ↗</a><a class="secondary compact" href="'+E(b.dataset.lpPdf)+'" download>'+T('Скачать PDF','PDF жүктеу')+'</a></div><iframe title="'+E(b.dataset.lpTitle)+'" src="'+E(b.dataset.lpPdf)+'#view=FitH" allowfullscreen></iframe><p class="lp-stat-note">'+T('Если PDF не отображается, откройте его в отдельной вкладке.','PDF көрінбесе, оны жаңа қойындыда ашыңыз.')+'</p>';
 document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.addEventListener('close',()=>{d.remove();b.focus()},{once:true});d.showModal();
});
window.LibraryPortfolio={render};
})();
