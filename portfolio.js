/* AUEZOV LIBRARY — bilingual competition portfolio. Add approved public materials to each item's materials array. */
(function(){
'use strict';
const entries=[
 {id:'library-portfolio',kk:'Кітапхана портфолиосы',ru:'Портфолио библиотеки',descKk:'Кітапхана туралы мәліметтер, құжаттар, жетістіктер және жұмыс нәтижелері.',descRu:'Сведения о библиотеке, документы, достижения и результаты работы.',materials:[]},
 {id:'library-video',kk:'«Заманауи кітапхана тынысы» бейнеролигі',ru:'Видеоролик «Жизнь современной библиотеки»',descKk:'Кітапхананың заманауи қызметін таныстыратын бейнематериал.',descRu:'Видеопрезентация современной деятельности библиотеки.',materials:[]},
 {id:'author-project',kk:'Авторлық жоба',ru:'Авторский проект',descKk:'Авторлық жобаның сипаттамасы, таныстырылымы және нәтижелері.',descRu:'Описание, презентация и результаты авторского проекта.',materials:[]},
 {id:'writers',kk:'Жазушылармен байланыс',ru:'Связь с писателями',descKk:'Жазушылармен кездесулер, сұхбаттар және шығармашылық байланыстар.',descRu:'Встречи, интервью и творческое взаимодействие с писателями.',materials:[]},
 {id:'conferences',kk:'Оқырмандар конференциялары мен іс-шаралар',ru:'Читательские конференции и мероприятия',descKk:'Оқырман конференциялары, әдеби кездесулер және өткізілген іс-шаралар материалдары.',descRu:'Материалы читательских конференций, литературных встреч и мероприятий.',materials:[]},
 {id:'book-trailer',kk:'Буктрейлер бейнеролигі',ru:'Видеоролик-буктрейлер',descKk:'Кітапты таныстыратын және оқуға қызығушылық оятатын бейнероликтер.',descRu:'Видеоролики, знакомящие с книгами и пробуждающие интерес к чтению.',materials:[]},
 {id:'book-fair',kk:'Кітап көрме-жәрмеңкесі',ru:'Книжная выставка-ярмарка',descKk:'Кітап көрмелерінің, жәрмеңкелердің фото және бейнематериалдары.',descRu:'Фото- и видеоматериалы книжных выставок и ярмарок.',materials:[]},
 {id:'media',kk:'БАҚ-та жариялануы',ru:'Публикации в СМИ',descKk:'Бұқаралық ақпарат құралдарындағы жарияланымдар мен сілтемелер.',descRu:'Публикации и ссылки на материалы средств массовой информации.',materials:[]}
];
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function materialUrl(value){ if(typeof value!=='string')return ''; try{const u=new URL(value,location.href);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function render(lang){
 const kk=lang==='kk',T=(ru,kz)=>kk?kz:ru;
 return '<section class="lp-portfolio"><div class="lp-heading"><h1 class="page-title">Үздік кітапхана</h1><p>'+T('Лучшая библиотека · портфолио и материалы','Кітапхана портфолиосы мен материалдары')+'</p></div><div class="lp-grid">'+entries.map((entry,i)=>{
 const materials=entry.materials.map(m=>({title:kk?m.titleKk:m.titleRu,url:materialUrl(m.url)})).filter(m=>m.url&&m.title);
 const links=materials.length?'<ul class="lp-materials">'+materials.map(m=>'<li><a class="secondary" href="'+E(m.url)+'" target="_blank" rel="noopener noreferrer">'+E(m.title)+' ↗</a></li>').join('')+'</ul>':'<p class="lp-empty">'+T('Материалы пока не опубликованы.','Материалдар әзірге жарияланбаған.')+'</p>';
 return '<details class="lp-card" id="'+entry.id+'"><summary><span class="lp-number">'+String(i+1).padStart(2,'0')+'</span><h2>'+E(kk?entry.kk:entry.ru)+'</h2><span class="lp-chevron" aria-hidden="true"></span></summary><div class="lp-content"><p>'+E(kk?entry.descKk:entry.descRu)+'</p>'+links+'</div></details>'
 }).join('')+'</div></section>'
}
window.LibraryPortfolio={render};
})();
