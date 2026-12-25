/* ---------- Что нового ----------
   После обновления заказчица видела только строку «Готова новая версия» и не знала, что поменялось.
   Теперь при первом входе в новой версии открывается окно: каждое изменение показано парой «было / стало»
   с подвижной границей. Примеры в окне нарисованы, данных из программы в них нет: код публикуется открыто. */
const NEWS = [
  { v: 18, date: '2026-12-25', items: [
    { t: 'Пожелания',
      d: 'Слева внизу появилась кнопка «Пожелания». Записывайте туда всё, что хочется улучшить или что не работает: программа сама отметит, в каком разделе вы были. Пожелание сразу уходит разработчикам, пересылать ничего не нужно. Без интернета оно подождёт и отправится позже.',
      ex: 'wish', only: 'side', act: { t: 'Написать пожелание', a: 'openWish()' } },
  ] },
  { v: 16, date: '2026-12-25', items: [
    { t: 'Вкладка «Расчёт цен»',
      d: 'Цены → «Расчёт цен». Программа сама раскладывает изделия по видам и переводит коэффициенты из Excel: там внутри сидели НДС и скидка, здесь они считаются отдельно. Поменяйте коэффициент и сразу увидите новые цены рядом с прежними, а ещё сколько изделий останется в убытке. Записывается одной кнопкой, можно отменить.',
      ex: 'calc', only: 'side', act: { t: 'Открыть «Расчёт цен»', a: "openTab('calc')" } },
    { t: 'Карточка не меняет цену незаметно',
      d: 'Если при сохранении карточки окончательная цена изменится, программа пишет об этом заметной строкой: какая была, какая станет и на сколько процентов. Снимите отметку, и цена останется прежней.',
      ex: 'keep', only: 'side' },
  ] },
  { v: 15, date: '2026-12-25', items: [
    { t: 'Разбор по артикулам',
      d: 'Цены → «Номенклатура» → «Разобрать по артикулам». В карточке артикула сразу видны короб, пакет и этикетка: выберите реальные и переходите к следующему. Искать один артикул в нескольких списках больше не нужно. Всё назначенное записывается одной кнопкой и так же отменяется.',
      ex: 'byart', only: 'side', act: { t: 'Открыть «Номенклатуру»', a: 'openNom()' } },
    { t: 'Сверка цен с закупкой',
      d: 'После загрузки оборотной ведомости программа показывает, где цена в справочнике заметно отличается от средней закупочной. Можно взять закупочную или оставить свою. Цены изделий от этого сами не меняются.',
      ex: 'gap', only: 'side' },
  ] },
  { v: 14, date: '2026-12-25', items: [
    { t: 'Новый вид программы',
      d: 'Разделы переехали в меню слева: таблицам досталось больше высоты. Меню сворачивается до значков кнопкой внизу. На главной теперь видны главные цифры, наценка по изделиям и из чего складывается себестоимость. По плиткам можно щёлкать.',
      ex: 'look', only: 'side' },
    { t: 'Вкладка «Номенклатура»',
      d: 'Цены → «Номенклатура». Если в одной строке записано несколько материалов со средней ценой, программа делит их на реальные и собирает похожие артикулы вместе. Нажмите на нужный вариант, и он назначится всей строке. Подсказки подбираются по размеру изделия и по тому, что вы уже выбрали для таких же артикулов.',
      ex: 'split', only: 'side', act: { t: 'Открыть «Номенклатуру»', a: 'openNom()' } },
    { t: 'Одно название для Excel и 1С',
      d: 'Загрузите список материалов из 1С или вставьте столбец с названиями: программа предложит пары, уверенные подтверждаются одной кнопкой. После этого цены из приходов сами ложатся на нужные материалы. Если хотите, материалы можно сразу назвать как в 1С.',
      ex: 'names', only: 'side' },
    { t: 'Замена материала в карточке',
      d: 'В составе изделия у каждой строки есть кнопка ⇄: материал меняется, количество остаётся. У сборного материала реальный выбирается из списка прямо в строке.',
      ex: 'swap', only: 'side' },
  ] },
  { v: 13, date: '2026-12-18', items: [
    { t: 'Вкладка «Загрузки» и журнал',
      d: 'Цены → «Загрузки»: обе загрузки в одном месте, а ниже журнал. В нём видно каждую загрузку: когда, кто, какие цены материалов изменились и в какие изделия записан состав. Строку журнала можно открыть. В списках материалов и изделий загруженное помечено «из 1С» и «техпроцесс». Короткое обучение с примерами покажет, где что лежит.',
      ex: 'loads', only: 'side', act: { t: 'Открыть обучение', a: 'openGuide()' } },
  ] },
  { v: 12, date: '2026-12-18', items: [
    { t: 'Состав изделия из техпроцесса',
      d: 'Цены → «Загрузить техпроцесс». Перетащите PDF, скан или фото: программа найдёт таблицу «Материалы основные», прочитает материалы и расход и предложит состав. Каждую строку видно рядом с вырезкой из скана: расход можно поправить, строку добавить или убрать, материал выбрать другой. Потом отметьте артикулы, куда записать, или заведите новое изделие. Файлы читаются на этом компьютере и никуда не отправляются.',
      ex: 'tech', only: 'side' },
    { t: 'Цена из прихода: с НДС или без',
      d: 'Переключатель «без НДС / с НДС» есть в окне загрузки прихода и в Настройках → Параметры. Он решает, какую цену записать в материал: сумму без НДС или всего с НДС, делённую на количество.',
      ex: 'vat' },
  ] },
  { v: 11, date: '2026-12-18', items: [
    { t: 'Цены материалов из приходов 1С',
      d: 'Справочник материалов → «Загрузить приход из 1С». Перетащите приходные ордера М-4, хоть несколько сразу: программа сама найдёт материалы, возьмёт цену последнего поступления и покажет, что было и что станет. Остаётся проверить и нажать «Принять». Выбор запоминается, в следующий раз всё сопоставится само.',
      ex: 'imp1c', only: 'side' },
  ] },
  { v: 10, date: '2026-12-18', items: [
    { t: 'Цифры в столбцах стоят ровно',
      d: 'Каждая цифра теперь одной ширины, поэтому рубли и копейки встают точно друг под другом. Суммы в длинных таблицах сравниваются на глаз, без прищура.',
      ex: 'digits' },
    { t: 'Тексты стали проще',
      d: 'Пояснения и предупреждения переписаны без длинных тире, а пустые значения подписаны словом «нет», а не чёрточкой, которую легко принять за минус.',
      ex: 'text' },
    { t: 'Таблицами можно пользоваться с клавиатуры',
      d: 'Tab переводит на строку, стрелки ↑ ↓ ходят по строкам, Enter открывает карточку. Где сейчас курсор, видно по синей рамке. Заголовок группы так же сворачивается и разворачивается.',
      ex: 'keys' },
    { t: 'Поля и рамки заметнее',
      d: 'Границы полей ввода стали контрастнее: их видно и на ярком мониторе, и при плохом освещении. Зелёный цвет «всё в порядке» стал чуть темнее и читается лучше.',
      ex: 'fields' },
    { t: 'Кнопки отвечают на нажатие',
      d: 'Нажатая кнопка чуть сжимается, а окна открываются мягко, без рывка. Попробуйте нажать кнопки в примере.',
      ex: 'press', only: 'side' },
  ] },
];

const NEWS_EX = {
  wish: old => old ? `<div class="nx-msg w">Идея пришла во время работы, а к вечеру забылась.</div>`
    : `<table class="nx-t"><tbody><tr><td>Добавить сортировку по цене<br><span class="muted">Цены → Материалы</span></td></tr><tr><td>Крупнее шрифт в таблице<br><span class="muted">Калькуляции</span></td></tr></tbody></table><div class="nx-keys"><span class="muted">Отправлено</span></div>`,
  keep: old => old ? `<div class="nx-msg w">Поправили название, а вместе с ним пересчиталась и цена.</div>`
    : `<div class="nx-pill" style="border-radius:10px;padding:10px 12px;font-weight:400">☑ Пересчитать цену: 100,00 → 112,00 ₽ (+12%)</div><div class="nx-keys"><span class="muted">Снять отметку, чтобы оставить 100,00 ₽</span></div>`,
  calc: old => old ? `<table class="nx-t"><tbody><tr><td>Все изделия</td><td class="n">1,5</td></tr></tbody></table><div class="nx-msg w" style="margin-top:10px">Коэффициент один на всех, новые цены видны только после пересчёта.</div>`
    : `<table class="nx-t"><thead><tr><th>Группа</th><th class="n">Коэффициент</th><th class="n">Цены</th></tr></thead><tbody><tr><td>Папки</td><td class="n"><b>1,6</b></td><td class="n">+4%</td></tr><tr><td>Обложки</td><td class="n"><b>1,4</b></td><td class="n">+2%</td></tr><tr><td>Файлы</td><td class="n"><b>1,3</b></td><td class="n">0%</td></tr></tbody></table>`,
  byart: old => old ? `<div class="nx-msg w">Артикул 0001: найти в списке коробов, потом в списке пакетов, потом в списке этикеток.</div>`
    : `<table class="nx-t"><thead><tr><th>0001, 6 изделий</th><th>Выбрано</th></tr></thead><tbody><tr><td>Короб</td><td><b>№2</b></td></tr><tr><td>Пакет</td><td><b>200х300</b></td></tr><tr><td>Стикер</td><td><b>40х60</b></td></tr></tbody></table>`,
  gap: old => old ? `<div class="nx-msg w">Цена в справочнике устарела, но это нигде не видно.</div>`
    : `<table class="nx-t"><thead><tr><th>Материал</th><th class="n">В программе</th><th class="n">Закупка</th></tr></thead><tbody><tr><td>Пакет 20*30</td><td class="n">3,10 ₽</td><td class="n"><b>2,40 ₽</b></td></tr><tr><td>Короб №2</td><td class="n">50,00 ₽</td><td class="n"><b>58,00 ₽</b></td></tr></tbody></table>`,
  look: old => { const bar = (w, on) => `<i style="display:block;height:7px;border-radius:4px;width:${w}%;background:${on ? '#8fb0ff' : 'rgba(255,255,255,.35)'}"></i>`, box = 'border:1px solid var(--line);border-radius:10px;overflow:hidden;height:150px;';
    return old ? `<div style="${box}background:#f3f5f9"><div style="background:#101a2e;height:26px;display:flex;gap:8px;align-items:center;padding:0 10px">${bar(18, 1)}${bar(14)}${bar(14)}</div><div style="padding:12px;display:grid;gap:8px"><div style="height:24px;border-radius:7px;background:#fff"></div><div style="height:24px;border-radius:7px;background:#fff"></div><div style="height:24px;border-radius:7px;background:#fff"></div></div></div>`
      : `<div style="${box}display:grid;grid-template-columns:52px 1fr;background:#e6edfb"><div style="background:linear-gradient(180deg,#22376a,#0d1526);padding:12px 8px;display:grid;gap:10px;align-content:start">${bar(90, 1)}${bar(80)}${bar(80)}${bar(80)}</div><div style="padding:10px;display:grid;gap:8px;grid-template-rows:34px 1fr"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">${'<div style="border-radius:8px;background:linear-gradient(160deg,#3d68e3,#1b2c52)"></div>'.repeat(3)}</div><div style="border-radius:8px;background:#fff;display:flex;align-items:flex-end;gap:6px;padding:8px">${[40, 70, 55, 90, 62].map(x => `<i style="flex:1;height:${x}%;border-radius:4px 4px 2px 2px;background:linear-gradient(180deg,#7ea2ff,#2f5bd8)"></i>`).join('')}</div></div></div>`; },
  split: old => old ? `<table class="nx-t"><tbody><tr><td>Короб №1, №2, №3</td><td class="n">50,00 ₽</td></tr></tbody></table><div class="nx-msg w" style="margin-top:10px">Цена средняя, какой короб на самом деле, не видно.</div>`
    : `<table class="nx-t"><thead><tr><th>Артикулы</th><th>Реальный материал</th></tr></thead><tbody><tr><td>0001, 3 шт.</td><td><b>Короб №1</b></td></tr><tr><td>0002, 5 шт.</td><td><b>Короб №2</b></td></tr><tr><td>0003, 2 шт.</td><td><b>Короб №3</b></td></tr></tbody></table>`,
  names: old => old ? `<div class="nx-msg">В программе «Картон 2 мм», в приходе «Картон переплётный 2,0 700*1000». Сопоставлять вручную.</div>`
    : `<table class="nx-t"><thead><tr><th>В программе</th><th>В 1С</th></tr></thead><tbody><tr><td>Картон 2 мм</td><td>Картон переплётный 2,0</td></tr><tr><td>Пакет 20*30</td><td>Пакет ПП 200х300</td></tr></tbody></table><div class="nx-keys"><span class="muted">Подтвердить уверенные (2)</span></div>`,
  swap: old => old ? `<div class="nx-msg">Удалить строку, найти новый материал, заново вписать количество.</div>`
    : `<table class="nx-t"><tbody><tr><td>Плёнка 200 мкм</td><td class="n">0,24</td><td class="n"><span class="btn sm">⇄</span></td></tr></tbody></table><div class="nx-keys"><span class="muted">Количество остаётся прежним</span></div>`,
  loads: old => old ? `<div class="nx-msg">Загруженные цены и составы нигде не собраны: неясно, что загрузилось и куда.</div>`
    : `<table class="nx-t"><thead><tr><th>Журнал загрузок</th><th class="n">Изменилось</th></tr></thead><tbody>
    <tr><td>Приход №0001</td><td class="n">2 цены</td></tr><tr><td>Техпроцесс 0000.А</td><td class="n">1 изделие</td></tr></tbody></table>
    <div class="nx-keys"><span class="muted">Цены → Загрузки</span></div>`,
  tech: old => old ? `<div class="nx-msg">Открыть техпроцесс, найти каждый материал в справочнике, переписать расход в карточку изделия. И так для каждого артикула.</div>`
    : `<table class="nx-t"><thead><tr><th>Из техпроцесса</th><th class="n">Расход</th></tr></thead><tbody>
    <tr><td>Плёнка 200 мкм <span class="muted">· 2 слоя</span></td><td class="n">0,2410</td></tr><tr><td>Картон 2 мм <span class="muted">· 2 шт.</span></td><td class="n">0,1180</td></tr>
    <tr><td>Коробка <span class="muted">· 1 на 40 изд.</span></td><td class="n">1</td></tr></tbody></table>
    <div class="nx-keys"><span class="muted">Сверить со сканом и нажать «Записать»</span></div>`,
  vat: old => `<div style="display:flex;justify-content:center;margin-top:24px"><div style="display:inline-flex;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:3px;gap:2px">
    ${old ? '<span style="padding:6px 14px;color:var(--muted)">цена всегда без НДС</span>' : '<span style="padding:6px 14px;border-radius:7px;background:var(--panel);font-weight:600;box-shadow:0 1px 3px rgba(21,32,51,.12)">без НДС</span><span style="padding:6px 14px;color:var(--muted)">с НДС</span>'}</div></div>`,
  imp1c: old => old ? `<div class="nx-msg">Открыть материал, найти цену в приходе, разделить сумму на количество, вписать, сохранить. И так для каждого материала.</div>
    <label class="nx-f"><span>Цена поставщика</span><input type="text" value="" placeholder="ввести вручную" tabindex="-1" readonly></label>`
    : `<table class="nx-t"><thead><tr><th>В приходе 1С</th><th class="n">Было</th><th class="n">Станет</th></tr></thead><tbody>
    <tr><td>Пакет 20*30</td><td class="n">3,10 ₽</td><td class="n"><b>3,25 ₽</b></td></tr><tr><td>Картон 2 мм</td><td class="n">71,40 ₽</td><td class="n"><b>74,90 ₽</b></td></tr>
    <tr><td>Плёнка 200 мкм</td><td class="n">нет</td><td class="n"><b>18,60 ₽</b></td></tr></tbody></table>
    <div class="nx-keys"><span class="muted">Проверить и нажать «Принять»</span></div>`,
  digits: old => `<table class="nx-t" style="font-variant-numeric:${old ? 'proportional-nums' : 'tabular-nums'}"><thead><tr><th class="n">Себестоимость</th><th class="n">Цена</th></tr></thead><tbody>
    <tr><td class="n">1 111,11</td><td class="n">8 808,80</td></tr><tr><td class="n">888,88</td><td class="n">1 111,11</td></tr>
    <tr><td class="n">11,11</td><td class="n">488,04</td></tr><tr><td class="n">8 084,08</td><td class="n">11,71</td></tr></tbody></table>`,
  text: old => `<div class="nx-msg">${old ? 'Цена со скидкой ниже себестоимости — убыток 12,40 ₽ с изделия.' : 'Цена со скидкой ниже себестоимости: убыток 12,40 ₽ с изделия.'}</div>
    <div class="nx-msg w">${old ? 'Курс меняется без записи — цены в изделиях — нет.' : 'Курс меняется без записи: цены в изделиях прежние.'}</div>
    <table class="nx-t"><tbody><tr><td>Доля курса</td><td class="n">${old ? '—' : '<span class="muted">нет</span>'}</td></tr><tr><td>Изменение</td><td class="n">−4,2%</td></tr></tbody></table>`,
  keys: old => `<table class="nx-t"><tbody><tr><td>Пример 1</td><td class="n">117,57</td></tr>
    <tr class="${old ? '' : 'nx-focus'}"><td>Пример 2</td><td class="n">26,44</td></tr><tr><td>Пример 3</td><td class="n">94,06</td></tr></tbody></table>
    <div class="nx-keys">${old ? '<span class="muted">Строку можно открыть только мышью</span>' : '<kbd>Tab</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>Enter</kbd>'}</div>`,
  fields: old => `<label class="nx-f"><span>Курс юаня, ₽</span><input type="text" value="12,2" tabindex="-1" readonly style="border-color:${old ? '#d4d9e3' : 'var(--field-line)'}"></label>
    <label class="nx-f"><span>Маржинальность, %</span><input type="text" value="30" tabindex="-1" readonly style="border-color:${old ? '#d4d9e3' : 'var(--field-line)'}"></label>
    <div class="nx-pill" style="color:${old ? '#16804a' : 'var(--ok)'}">Замечаний нет</div>`,
  press: old => `<div class="row" style="justify-content:center;margin-top:18px"><button type="button" class="btn pri ${old ? 'nx-flat' : ''}">Сохранить</button><button type="button" class="btn ${old ? 'nx-flat' : ''}">Отмена</button></div>
    <div class="nx-keys"><span class="muted">${old ? 'Нажатие ничем не отмечалось' : 'Нажмите и подержите кнопку'}</span></div>`,
};

// Какую версию человек уже видел. Без отметки: если программой уже пользовались (есть пользователи),
// значит, это обновление с версии до 10 и окно нужно показать; если запуск первый, показывать нечего.
function newsSeen(){
  let s = +LS.get('ceny.newsSeen');
  if (!s) { s = USERS().length ? 9 : APP_VERSION; LS.set('ceny.newsSeen', String(s)); }
  return s;
}
var NEWS_SEEN0 = newsSeen();
// Обучение живёт в разделе «Цены» (там настоящие кнопки, которые оно подсвечивает); открываем раздел и просим его
function openGuide(){
  const d = document.getElementById('news'); if (d && d.open) { LS.set('ceny.newsSeen', String(APP_VERSION)); d.close(); }
  // раздел мог ещё не загрузиться: ждём, пока он ответит
  show('price', 'load'); let n = 0; const t = setInterval(() => { const a = api('price'); if (a && a.guide) { clearInterval(t); setTimeout(() => a.guide(), 200); } else if (++n > 100) clearInterval(t); }, 100);
}
function openWish(){ const d = document.getElementById('news'); if (d && d.open) { LS.set('ceny.newsSeen', String(APP_VERSION)); d.close(); } dlgWish(); }
function openTab(k){
  const d = document.getElementById('news'); if (d && d.open) { LS.set('ceny.newsSeen', String(APP_VERSION)); d.close(); }
  show('price', k);
}
function openNom(){
  const d = document.getElementById('news'); if (d && d.open) { LS.set('ceny.newsSeen', String(APP_VERSION)); d.close(); }
  show('price', 'nom'); let n = 0; const t = setInterval(() => { const a = api('price'); if (a && a.nom) { clearInterval(t); a.nom(); } else if (++n > 100) clearInterval(t); }, 100);
}
function newsSince(v){ return NEWS.filter(n => n.v > v && n.v <= APP_VERSION).sort((a, b) => a.v - b.v); }
function maybeNews(){ const l = newsSince(+LS.get('ceny.newsSeen') || NEWS_SEEN0); if (l.length) setTimeout(() => dlgNews(l), 500); }

function dlgNews(list){
  list = list && list.length ? list : NEWS.filter(n => n.v === Math.max(...NEWS.map(x => x.v)));
  const items = list.flatMap(n => n.items.map(it => ({ ...it, v: n.v })));
  const vs = list.map(n => n.v), last = list[list.length - 1];
  let d = document.getElementById('news'); if (!d) { d = document.createElement('dialog'); d.id = 'news'; document.body.appendChild(d); }
  d.setAttribute('aria-labelledby', 'nw_t');
  d.innerHTML = `<div class="nw-h"><div><div class="nw-k">Программа обновилась</div><h2 id="nw_t">Что нового в версии ${vs.length > 1 ? vs[0] + '–' + vs[vs.length - 1] : vs[0]}</h2>
      <p class="muted">${fd(last.date)} · ${items.length} ${plural(items.length, 'изменение', 'изменения', 'изменений')} · ваши данные остались прежними</p></div>
      <button type="button" class="tbtn icon" id="nw_x" aria-label="Закрыть">✕</button></div>
    <div class="nw-b"><ol class="nw-nav" id="nw_nav">${items.map((it, i) => `<li><button type="button" data-i="${i}"><span class="nw-n">${i + 1}</span><span>${esc(it.t)}</span></button></li>`).join('')}</ol>
      <div class="nw-stage" id="nw_st"></div></div>
    <div class="nw-f"><span class="muted" id="nw_c"></span><button type="button" class="btn" id="nw_p">Назад</button><button type="button" class="btn pri" id="nw_n">Дальше</button></div>`;
  let cur = 0, mode = LS.get('ceny.newsMode') === 'wipe' ? 'wipe' : 'side';
  const done = () => { LS.set('ceny.newsSeen', String(APP_VERSION)); d.close(); };
  const draw = (i, first) => {
    cur = i; const it = items[i], m = it.only || mode;
    document.querySelectorAll('#nw_nav button').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i ? 'step' : 'false'); });
    document.getElementById('nw_st').innerHTML = `<h3>${esc(it.t)}</h3><p>${esc(it.d)}</p>${it.act ? `<button type="button" class="btn pri" style="margin:0 0 12px" onclick="${it.act.a}">${esc(it.act.t)}</button>` : ''}
      ${it.only?'':`<div class="seg" role="radiogroup" aria-label="Как сравнивать">${[['side','Рядом'],['wipe','Шторкой']].map(([k,t])=>`<button type="button" role="radio" data-m="${k}" aria-checked="${m===k}">${t}</button>`).join('')}</div>`}
      <div class="cmp${m==='side'?' side':''}" id="cmp" style="--x:50%" role="group" aria-label="Сравнение: было и стало">
        <div class="cmp-p old" aria-label="Было"><span class="cmp-l">Было</span><div class="cmp-in">${NEWS_EX[it.ex](true)}</div></div>
        <div class="cmp-p new" aria-label="Стало"><span class="cmp-l">Стало</span><div class="cmp-in">${NEWS_EX[it.ex](false)}</div></div>
        <div class="cmp-bar" id="cmp_bar" aria-hidden="true"><span class="cmp-knob">‹ ›</span></div>
        <input type="range" class="cmp-r" id="cmp_r" min="0" max="100" value="50" aria-label="Граница между «было» и «стало»" aria-valuetext="50% «стало»"></div>
      <div class="cmp-hint muted">${m==='side'?'Слева как было, справа как стало.':'Перетащите синюю границу: слева от неё как было, справа как стало.'}</div>`;
    document.querySelectorAll('#nw_st .seg button').forEach(b=>b.onclick=()=>{ mode=b.dataset.m; LS.set('ceny.newsMode',mode); draw(cur, true); document.querySelector(`#nw_st .seg button[data-m="${mode}"]`).focus(); });
    document.getElementById('nw_c').textContent = `${i + 1} из ${items.length}`;
    document.getElementById('nw_p').disabled = i === 0;
    document.getElementById('nw_n').textContent = i === items.length - 1 ? 'Понятно' : 'Дальше';
    wireCmp(first && m === 'wipe');
  };
  const wireCmp = intro => {
    const box = document.getElementById('cmp'), r = document.getElementById('cmp_r'), bar = document.getElementById('cmp_bar');
    const set = x => { x = Math.max(0, Math.min(100, x)); box.style.setProperty('--x', x + '%'); r.value = Math.round(x); r.setAttribute('aria-valuetext', `${Math.round(100 - x)}% «стало»`); };
    r.oninput = () => set(+r.value);
    // граница тянется за ручку; щелчки по примерам проходят к ним (кнопки в примере нажимаются)
    let drag = false;
    const at = e => { const b = box.getBoundingClientRect(); set((e.clientX - b.left) / b.width * 100); };
    bar.onpointerdown = e => { drag = true; bar.setPointerCapture(e.pointerId); box.classList.add('drag'); at(e); };
    bar.onpointermove = e => { if (drag) at(e); };
    bar.onpointerup = bar.onpointercancel = () => { drag = false; box.classList.remove('drag'); };
    // один раз при открытии граница проезжает по примеру и показывает, что её можно двигать
    if (intro && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t0 = performance.now(), D = 900, ease = t => 1 - Math.pow(1 - t, 3);
      const step = now => { const t = Math.min(1, (now - t0) / D); set(88 - 38 * ease(t)); if (t < 1 && !drag) requestAnimationFrame(step); };
      set(88); requestAnimationFrame(step);
    }
  };
  d.querySelectorAll('#nw_nav button').forEach(b => b.onclick = () => draw(+b.dataset.i));
  document.getElementById('nw_nav').onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = Math.max(0, Math.min(items.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1))); draw(n); d.querySelector(`#nw_nav button[data-i="${n}"]`).focus(); } };
  document.getElementById('nw_p').onclick = () => cur > 0 && draw(cur - 1);
  document.getElementById('nw_n').onclick = () => cur < items.length - 1 ? draw(cur + 1) : done();
  document.getElementById('nw_x').onclick = done;
  d.addEventListener('cancel', () => LS.set('ceny.newsSeen', String(APP_VERSION)), { once: true });
  d.showModal(); draw(0, true); document.getElementById('nw_n').focus();
}

function NEWS_CSS(){ return `
#news{border:0;border-radius:18px;padding:0;width:min(940px,94vw);max-height:min(720px,92vh);display:flex;flex-direction:column;overflow:hidden;color:var(--ink)}
#news:not([open]){display:none}
.nw-h{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:22px 26px 16px;border-bottom:1px solid var(--line)}
.nw-h h2{margin:2px 0 4px;font-size:22px;letter-spacing:-.015em;line-height:1.2}.nw-h p{margin:0}
.nw-k{font-size:12px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--accent)}
#news .tbtn{color:var(--ink);border-color:var(--line);background:var(--panel)}
.nw-b{display:grid;grid-template-columns:250px 1fr;min-height:0;flex:1;overflow:hidden}
.nw-nav{list-style:none;margin:0;padding:14px 10px;border-right:1px solid var(--line);background:var(--soft);overflow:auto}
.nw-nav button{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:0;background:none;padding:9px 10px;border-radius:10px;font:inherit;font-size:13.5px;line-height:1.35;color:var(--ink);cursor:pointer}
.nw-nav button:hover{background:#eceff5}.nw-nav button.on{background:var(--panel);box-shadow:0 1px 2px rgba(20,32,60,.08),inset 0 0 0 1px var(--line);font-weight:600}
.nw-n{flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:7px;background:#e4e8f0;color:var(--muted);font-size:12px;font-weight:600;font-variant-numeric:tabular-nums}
.nw-nav button.on .nw-n{background:var(--accent);color:#fff}
.nw-stage{padding:20px 26px 18px;overflow:auto}
.nw-stage h3{margin:0 0 6px;font-size:18px;letter-spacing:-.01em}.nw-stage>p{margin:0 0 16px;max-width:62ch;color:#3a465d;line-height:1.55}
.cmp{--x:50%;position:relative;display:grid;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--panel);user-select:none;min-height:236px}
.cmp-p{grid-area:1/1;padding:40px 22px 20px;background:var(--panel)}
.cmp-p.old{background:#fafbfc}
.cmp-p.new{clip-path:inset(0 0 0 var(--x))}
.cmp-l{position:absolute;top:12px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;border-radius:6px}
.cmp-p.old .cmp-l{left:12px;background:#eceff4;color:var(--muted)}.cmp-p.new .cmp-l{right:12px;background:var(--accent-soft);color:var(--accent)}
.cmp-in{max-width:440px;margin:0 auto}
.cmp-bar{position:absolute;top:0;bottom:0;left:var(--x);width:28px;margin-left:-14px;cursor:ew-resize;touch-action:none;z-index:2;display:grid;place-items:center}
.cmp-bar::before{content:"";position:absolute;top:0;bottom:0;left:13px;width:2px;background:var(--accent);box-shadow:0 0 0 1px rgba(255,255,255,.7)}
.cmp-knob{position:relative;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;font-size:12px;font-weight:700;letter-spacing:-.05em;box-shadow:0 2px 8px rgba(20,32,60,.25);transition:transform .16s var(--ease-out)}
.cmp.drag .cmp-knob,.cmp-bar:hover .cmp-knob{transform:scale(1.08)}
.cmp-r{position:absolute;left:0;right:0;bottom:0;width:100%;height:12px;margin:0;opacity:0;pointer-events:none}
.cmp-r:focus-visible{opacity:1;pointer-events:auto;accent-color:var(--accent)}
.cmp:has(.cmp-r:focus-visible){box-shadow:var(--focus)}
.cmp-hint{margin-top:8px;font-size:12px}
.seg{display:inline-flex;gap:2px;padding:3px;border-radius:10px;background:#eceff4;margin:0 0 10px}
.seg button{border:0;background:none;font:inherit;font-size:13px;padding:5px 12px;border-radius:8px;color:var(--muted);cursor:pointer}
.seg button[aria-checked="true"]{background:var(--panel);color:var(--ink);font-weight:600;box-shadow:0 1px 2px rgba(20,32,60,.12)}
.cmp.side{grid-template-columns:1fr 1fr}.cmp.side .cmp-p{grid-area:auto;clip-path:none;position:relative}.cmp.side .cmp-p.old{border-right:1px solid var(--line)}
.cmp.side .cmp-bar,.cmp.side .cmp-r{display:none}.cmp.side .cmp-p{padding:40px 16px 18px}
.nw-f{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:14px 26px;border-top:1px solid var(--line)}.nw-f .muted{margin-right:auto;font-variant-numeric:tabular-nums}
.nx-t{width:100%;border-collapse:collapse;font-size:14px}.nx-t th,.nx-t td{padding:7px 10px;border-bottom:1px solid var(--line);text-align:left}.nx-t th{font-size:12px;color:var(--muted);font-weight:600;background:var(--soft)}
.nx-t .n{text-align:right}
.nx-msg{min-height:1.4em;padding:9px 12px;border-radius:10px;background:var(--err-soft);color:var(--err);font-size:13.5px;margin-bottom:8px}.nx-msg.w{background:var(--warn-soft);color:var(--warn)}
.nx-focus td{background:var(--row-hover);box-shadow:inset 0 2px 0 var(--accent),inset 0 -2px 0 var(--accent)}.nx-focus td:first-child{box-shadow:inset 2px 2px 0 var(--accent),inset 0 -2px 0 var(--accent)}.nx-focus td:last-child{box-shadow:inset -2px 2px 0 var(--accent),inset 0 -2px 0 var(--accent)}
.nx-keys{display:flex;gap:6px;justify-content:center;margin-top:14px;font-size:13px}
.nx-keys kbd{font-family:inherit;font-size:12px;font-weight:600;line-height:1;padding:6px 9px;border-radius:7px;background:var(--panel);border:1px solid var(--field-line);border-bottom-width:2px;color:var(--ink)}
.nx-f{display:block;margin-bottom:10px}.nx-f span{display:block;font-size:12px;color:var(--muted);margin-bottom:4px}.nx-f input{width:100%;box-sizing:border-box;border:1px solid;border-radius:9px;padding:8px 10px;font:inherit;background:var(--panel)}
.nx-pill{display:inline-block;margin-top:4px;padding:4px 10px;border-radius:999px;background:var(--ok-soft);font-size:13px;font-weight:600}
.btn.nx-flat{transition:none}.btn.nx-flat:active:not(:disabled){transform:none}
@media (max-width:720px){.nw-b{grid-template-columns:1fr;overflow:auto}.nw-nav{display:flex;gap:4px;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);padding:8px}.nw-nav li{flex:none}.nw-nav button span:last-child{display:none}}
`; }
