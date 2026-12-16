export {};

export type GuideSectionKey = 'start' | 'deadlines' | 'club' | 'fan' | 'leagues' | 'faq';

export interface GuideHelpers {
  e: (s: any) => string;
  S: { tok: string; code: string; me: any; st: any };
  teamName: (id: string) => string;
  compName: (id: string) => string;
  getClubTid?: () => string;
}

declare global {
  interface Window {
    __RPL_GUIDE__?: {
      renderGuidePage: (app: HTMLElement, helpers: GuideHelpers, section?: string) => void;
      renderHomeWelcomeBanner: (host: HTMLElement, helpers: GuideHelpers) => void;
    };
  }
}

const GUIDE_SEEN_KEY = 'rpl_guide_seen';
const GUIDE_CHECK_KEY = 'rpl_guide_checklist_v1';

const IMG_HERO = '/src/assets/images/guide_hero_stadium_1797430456388.jpg';
const IMG_FAN = '/src/assets/images/guide_fan_predictions_1797430455918.jpg';
const IMG_COACH = '/src/assets/images/guide_coach_tactics_1797430455831.jpg';
const IMG_AWAY = '/src/assets/images/guide_away_logistics_1797430457274.jpg';

interface ChecklistItem {
  id: string;
  role: 'all' | 'club' | 'fan';
  title: string;
  desc: string;
  href: string;
  linkText: string;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'tg_profile',
    role: 'all',
    title: 'Откройте Mini App через Telegram-бота',
    desc: 'Имя и аватар Telegram подтягиваются автоматически — отдельной регистрации не требуется.',
    href: '#/predictions',
    linkText: 'Проверить профиль',
  },
  {
    id: 'time_mode',
    role: 'all',
    title: 'Переключите «ИГРА» и «РЕАЛ» в расписании',
    desc: 'ИГРА показывает календарь сезона, а РЕАЛ — точное время старта эфиров по Москве (МСК).',
    href: '#/fixtures/rpl',
    linkText: 'В расписание',
  },
  {
    id: 'first_prediction',
    role: 'fan',
    title: 'Соберите первый купон в «Прогноз на тур»',
    desc: 'Выберите исход или точный счёт, зарабатывайте VLF Coins и поднимайтесь в рейтинге друзей.',
    href: '#/predictions',
    linkText: 'К прогнозам',
  },
  {
    id: 'club_login',
    role: 'club',
    title: 'Войдите по коду клуба (если выдал админ)',
    desc: 'Код формата XXXX-XXXX вводится во вкладке «Войти» — сразу откроется панель «Мой клуб».',
    href: '#/login',
    linkText: 'Ввести код',
  },
  {
    id: 'club_squad_staff',
    role: 'club',
    title: 'Проверьте заявку (лимит 12+7) и слоты штаба',
    desc: 'Убедитесь, что все обязательные тренеры/врачи назначены и соблюдён лимит на легионеров.',
    href: '#/club',
    linkText: 'В «Мой клуб»',
  },
  {
    id: 'club_logistics',
    role: 'club',
    title: 'Оформите выездную логистику за 1 час до матча',
    desc: 'Перед гостевой игрой выберите транспорт и отель во вкладке «✈️ Выезд» (дедлайн — 60 мин).',
    href: '#/club',
    linkText: 'Открыть выезды',
  },
  {
    id: 'club_lineup',
    role: 'club',
    title: 'Сохраните стартовые 11 и тактику за 10 минут до игры',
    desc: '11 готовых игроков и минимум 1 вратарь на поле — иначе сработает техническое поражение 0:3.',
    href: '#/club',
    linkText: 'Выставить состав',
  },
];

interface FaqItem {
  id: string;
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'get-code',
    q: 'Где взять код для управления клубом и обязательно ли он нужен?',
    a: 'Код выдаёт администратор лиги лично тем участникам, которые берут клуб под управление. Но играть можно и без кода: открыв Mini App в боте, вы сразу участвуете как болельщик и прогнозист — смотрите LIVE-матчи, голосуете в «Симпатиях», соревнуетесь в «Прогнозах на тур» и следите за сборной и «Матч ТВ».',
  },
  {
    id: 'two-dates',
    q: 'Почему в расписании указаны две даты — ИГРА и РЕАЛ?',
    a: '«ИГРА» — это дата внутри футбольного сезона (осенние и весенние туры 2026/27, паузы на сборную и сборы). «РЕАЛ» — реальная дата и время по Москве (МСК), когда матч реально запустится в LIVE. Все дедлайны подачи состава (10 мин) и выезда (60 мин) считаются строго по времени РЕАЛ.',
  },
  {
    id: 'owner-vs-ai',
    q: 'Чем отличается «Клуб с владельцем» от клуба «Без владельца (ИИ)»?',
    a: 'За клуб с владельцем отвечает живой менеджер: нужно следить за заявкой, штабом, гостевыми выездами и составом до дедлайна (иначе действует контроль обязательств вплоть до штрафа или ТП 0:3). За свободные клубы без владельца состав и тактику автоматически выбирает ИИ, и техническое поражение им не назначается.',
  },
  {
    id: 'lineup-lock',
    q: 'Почему кнопка сохранения состава неактивна перед самым матчем?',
    a: 'Ровно за 10 минут до реального старта игры состав и тактика блокируются для расчёта симуляции. Ориентируйтесь на плашку «Таймер правок» в правом нижнем углу экрана — она заранее показывает обратный отсчёт. Исключение — матчи с пометкой «Без ограничений», где админ снял проверки.',
  },
  {
    id: 'legion-limit',
    q: 'Как работает лимит на легионеров 12+7 и кто не считается легионером?',
    a: 'В РПЛ и Первой лиге действует лимит 12+7: до 12 легионеров в сезонной заявке и до 7 одновременно на поле (общий резерв клуба не ограничен). Граждане стран ЕАЭС и Беларуси (Беларусь, Казахстан, Армения, Киргизия) под лимит не подпадают. Если игрок с российским паспортом заигран за чужую сборную — он считается легионером.',
  },
  {
    id: 'doubles-transfer',
    q: 'Как переводить игроков в дубль или вторую команду?',
    a: 'Если у вашего клуба есть вторая команда (например, во Второй лиге), наверху страницы «Мой клуб» появляется панель «Команды клуба» и кнопка «Перевод». Там можно переводить игроков между основой и дочерними командами клуба.',
  },
  {
    id: 'cache-vpn',
    q: 'Что делать, если в Telegram зависла старая версия или не грузится эфир?',
    a: '1) Отключите VPN или смените сервер VPN — часто именно он режет соединение с эфиром. 2) Сделайте двойной тап (два быстрых нажатия) по полупрозрачному номеру версии в правом нижнем углу экрана (например, v1.0.1) — это мгновенно очистит кэш Telegram Mini App и перезагрузит свежую версию.',
  },
  {
    id: 'postponed-match',
    q: 'Что означают значки «Перенесён» и «Без ограничений» в расписании?',
    a: '«Перенесён» означает сдвиг времени матча по календарю (клубы, подавшие состав ранее, не могут менять его во время переноса). «Без ограничений» означает, что администратор снял для этого матча все проверки (выезд, дедлайн 10 мин, лимит легионеров, травмы, штаб и обязательные 11 игроков).',
  },
];

function safeReadChecks(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(GUIDE_CHECK_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function safeWriteChecks(map: Record<string, boolean>) {
  try {
    localStorage.setItem(GUIDE_CHECK_KEY, JSON.stringify(map));
  } catch {}
}

function normalizeSection(raw?: string): GuideSectionKey {
  const v = String(raw || '').toLowerCase().trim();
  if (v === 'deadlines' || v === 'tactics' || v === 'limits') return 'deadlines';
  if (v === 'club' || v === 'owner') return 'club';
  if (v === 'fan' || v === 'viewer' || v === 'predictions') return 'fan';
  if (v === 'leagues' || v === 'regulations' || v === 'rules' || v === 'cup') return 'leagues';
  if (v === 'faq' || v === 'help' || v === 'tips') return 'faq';
  return 'start';
}

function getUserContextSummary(helpers: GuideHelpers) {
  const { S, teamName, compName, getClubTid } = helpers;
  const tg = window.__TG_USER__;
  const isAdmin = S.me?.role === 'admin';
  const isClub = S.me?.role === 'club';
  const clubTid = isClub ? ((typeof getClubTid === 'function' ? getClubTid() : '') || S.me?.teamId || '') : '';
  const clubObj = clubTid ? (S.st?.teams || []).find((t: any) => t.id === clubTid) : null;
  const clubTitle = clubObj?.name || S.me?.teamName || (clubTid ? teamName(clubTid) : '');
  const leagueTitle = clubObj?.comp ? compName(clubObj.comp) : '';

  if (isAdmin) {
    return {
      roleKind: 'admin' as const,
      roleText: 'Администратор лиги',
      subText: 'Полный доступ ко всем клубам, расписанию, жеребьёвке и боту',
    };
  }
  if (isClub) {
    return {
      roleKind: 'club' as const,
      roleText: `Владелец клуба · ${clubTitle || 'Клуб'}`,
      subText: leagueTitle ? `Турнир: ${leagueTitle} · открыт раздел «Мой клуб»` : 'Открыт доступ ко всем инструментам управления клубом',
    };
  }
  if (tg?.displayName) {
    return {
      roleKind: 'tg' as const,
      roleText: `Зритель в Telegram · ${tg.displayName}`,
      subText: tg.linkedTeamId
        ? 'Telegram привязан к клубу — после ввода кода откроется кабинет владельца'
        : 'Профиль уже работает: доступны прогнозы, голосования, LIVE-матчи и статистика',
    };
  }
  return {
    roleKind: 'guest' as const,
    roleText: 'Гость (зритель)',
    subText: 'Откройте из Telegram-бота для автопрофиля или введите код клуба во вкладке «Войти»',
  };
}

function figureCardHtml(src: string, alt: string, caption: string, fallbackIcon = '⚽'): string {
  return `
    <div class="g-illus-frame">
      <img src="${src}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex'" />
      <div class="g-illus-fallback" style="display:none"><span>${fallbackIcon}</span><b>${alt}</b></div>
      ${caption ? `<div class="g-illus-caption">${caption}</div>` : ''}
    </div>
  `;
}

function renderHomeWelcomeBanner(host: HTMLElement, helpers: GuideHelpers) {
  if (!host) return;
  let seen = false;
  try {
    seen = localStorage.getItem(GUIDE_SEEN_KEY) === '1';
  } catch {}
  if (seen) {
    host.innerHTML = '';
    return;
  }

  const { e, S } = helpers;
  const ctx = getUserContextSummary(helpers);
  const isClub = S.me?.role === 'club';
  const primarySection = isClub ? '#/guide/deadlines' : '#/guide/start';

  host.innerHTML = `
    <section class="guide-welcome-banner" aria-label="Знакомство с симулятором">
      <div class="g-welcome-grid">
        <div class="g-welcome-media">
          <img src="${IMG_HERO}" alt="Арена Вирт РПЛ" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
          <div class="g-welcome-media-scrim">
            <div class="guide-kicker-line">Гид новичка · ${e(ctx.roleText)}</div>
            <h2 class="guide-welcome-title">Впервые в Вирт РПЛ и Кубке России?</h2>
            <p class="guide-welcome-desc">
              ${isClub
                ? 'Ваш клуб подключён! Собрали наглядную шпаргалку с картинками: шкала дедлайнов (60 мин на выезд и 10 мин на состав), схема лимита 12+7 и карта вкладок «Моего клуба».'
                : 'Наглядный гид с примерами и схемами: как играть сразу без кода (прогнозы, LIVE-матчи, симпатии) или управлять клубом по личному коду.'}
            </p>
            <div class="guide-welcome-actions">
              <a href="${primarySection}" class="btn guide-btn-primary">📘 Открыть наглядный гайд</a>
              <button type="button" class="btn alt" id="guide_banner_dismiss">Понятно, скрыть</button>
            </div>
          </div>
        </div>

        <div class="g-welcome-cards">
          <a href="#/guide/fan" class="guide-mini-step">
            <img class="g-mini-thumb" src="${IMG_FAN}" alt="Зрителю и прогнозы" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
            <div class="g-mini-text">
              <b>1. Без кода: Прогнозы и LIVE</b>
              <span>Профиль из Telegram, купоны на тур за VLF Coins и текстовые трансляции.</span>
            </div>
          </a>
          <a href="#/guide/deadlines" class="guide-mini-step">
            <img class="g-mini-thumb" src="${IMG_COACH}" alt="Тактика и дедлайны" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
            <div class="g-mini-text">
              <b>2. Владельцу: 60 мин и 10 мин</b>
              <span>Живой симулятор тактики 4-3-3, лимит 12+7 и шкала дедлайнов без ТП 0:3.</span>
            </div>
          </a>
          <a href="#/guide/leagues" class="guide-mini-step">
            <img class="g-mini-thumb" src="/logos/leagues/rpl.svg" alt="Лиги и Кубок" style="object-fit:contain;background:rgba(255,255,255,0.1);padding:5px" onerror="this.style.display='none'" />
            <div class="g-mini-text">
              <b>3. Пирамида лиг и Кубок</b>
              <span>РПЛ, ФНЛ, 2-я лига, Медиалига, зоны таблицы и сетка Кубка России.</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  `;

  const dismissBtn = host.querySelector('#guide_banner_dismiss') as HTMLButtonElement | null;
  if (dismissBtn) {
    dismissBtn.onclick = () => {
      try {
        localStorage.setItem(GUIDE_SEEN_KEY, '1');
      } catch {}
      host.innerHTML = '';
    };
  }
}

function renderInteractiveTimeMockup(mode: 'game' | 'real'): string {
  const isGame = mode === 'game';
  return `
    <div class="g-demo-box">
      <div class="g-demo-top">
        <div>
          <div class="g-demo-title">Интерактивный пример · Как переключаются две даты матча</div>
          <div class="small muted">Нажмите любую кнопку справа и посмотрите, что меняется в строке расписания:</div>
        </div>
        <div class="g-seg" role="group" aria-label="Режим времени">
          <button type="button" class="g-seg-btn ${isGame ? 'on' : ''}" data-demo-tmode="game">🎮 ИГРА</button>
          <button type="button" class="g-seg-btn ${!isGame ? 'on' : ''}" data-demo-tmode="real">⏰ РЕАЛ (МСК)</button>
        </div>
      </div>

      <div class="g-mock-fx">
        <div class="g-mock-fx-date">
          <span>${isGame ? '19 окт · 19:30' : 'Сегодня · 20:00 МСК'}</span>
          <span class="time-mode-badge ${isGame ? 'game' : 'real'}">${isGame ? 'ИГРА' : 'РЕАЛ'}</span>
        </div>
        <div class="g-mock-fx-teams">
          <div class="g-mock-team r">
            <b>Спартак</b>
            <img src="/logos/spartak.svg" alt="Спартак" onerror="this.style.display='none'" />
          </div>
          <div class="g-mock-sc">${isGame ? '19:30' : '20:00'}</div>
          <div class="g-mock-team">
            <img src="/logos/zenit.svg" alt="Зенит" onerror="this.style.display='none'" />
            <b>Зенит</b>
          </div>
        </div>
        <div class="g-mock-fx-tags">
          <span>⭐ Матч тура</span>
          <span>·</span>
          <span>⛅ +9°C</span>
          <span>·</span>
          <span>Дерби двух столиц</span>
        </div>
      </div>

      <div class="g-callout-row">
        <div class="g-callout-item ${isGame ? 'is-active' : ''}">
          <b>🎮 В режиме «ИГРА»</b>
          <span>Видно дату внутри футбольного сезона 2026/27: какой это месяц чемпионата и есть ли рядом пауза на сборную.</span>
        </div>
        <div class="g-callout-item ${!isGame ? 'is-active' : ''}">
          <b>⏰ В режиме «РЕАЛ (МСК)»</b>
          <span>Видно реальное время запуска трансляции по Москве. Именно от него считаются <b>60 мин</b> на выезд и <b>10 мин</b> на состав!</span>
        </div>
      </div>
    </div>
  `;
}

function renderSectionStart(helpers: GuideHelpers, checks: Record<string, boolean>, demoTMode: 'game' | 'real'): string {
  const { e, S } = helpers;
  const completedCount = CHECKLIST_ITEMS.filter((it) => Boolean(checks[it.id])).length;
  const pct = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);
  const isClub = S.me?.role === 'club';

  return `
    <div class="guide-section-stack">
      <div class="panel">
        <div class="guide-section-head">
          <div>
            <h2>Глава 1 · Два способа играть в Вирт РПЛ</h2>
            <p class="muted small" style="margin:4px 0 0">Выберите свою роль — код клуба для старта не обязателен.</p>
          </div>
        </div>

        <div class="g-visual-split-cards">
          <article class="g-illus-card ${!isClub ? 'is-highlighted' : ''}">
            ${figureCardHtml(IMG_FAN, 'Зритель и прогнозист в Вирт РПЛ', 'Открыли бота — профиль Telegram сразу готов к прогнозам и эфирам', '🎯')}
            <div class="g-illus-card-body">
              <div class="guide-role-meta">Без кода · Старт за 5 секунд</div>
              <h3>👤 Зритель и прогнозист</h3>
              <ul class="guide-list">
                <li><b>Автопрофиль из Telegram:</b> ваше имя и аватар сразу видны в рейтинге прогнозов.</li>
                <li><b>Прогноз на тур:</b> ставьте на исход, тотал и точный счёт — копите <b>VLF Coins</b> и очки.</li>
                <li><b>LIVE-эфиры и ТВ:</b> поминутный репортаж, xG, оценки игроков и студия «Матч ТВ».</li>
                <li><b>Симпатии и аналитика:</b> голосуйте за лучших месяца и года, изучайте все таблицы и сборную.</li>
              </ul>
              <div class="guide-card-actions">
                <a href="#/predictions" class="btn sm">🎯 Прогнозы</a>
                <button type="button" class="btn alt sm" data-guide-jump="fan">Подробнее о фишках →</button>
              </div>
            </div>
          </article>

          <article class="g-illus-card ${isClub ? 'is-highlighted' : ''}">
            ${figureCardHtml(IMG_COACH, 'Владелец и тренер клуба', 'Планшет тактики, секундомер дедлайна и полный контроль над составом', '🏟️')}
            <div class="g-illus-card-body">
              <div class="guide-role-meta">По коду XXXX-XXXX · Для менеджеров клубов</div>
              <h3>🏟️ Владелец клуба</h3>
              <ul class="guide-list">
                <li><b>Тактика и состав:</b> расстановка 11 на поле, скамейка, стандарты и замены по минутам.</li>
                <li><b>Финансы и стадион:</b> бюджет в евро (€), спонсоры, бонусы РФС, Adsgram, билеты и VLF Банк.</li>
                <li><b>Два важных таймера:</b> <b>60 мин</b> до выезда (логистика) и <b>10 мин</b> до старта (состав).</li>
                <li><b>Рынок и развитие:</b> трансферы, аренды, зарубежные офферы, сборы и Цели совета.</li>
              </ul>
              <div class="guide-card-actions">
                ${isClub
                  ? `<a href="#/club" class="btn sm">⚽ В «Мой клуб»</a>`
                  : `<a href="#/login" class="btn sm">🔑 Ввести код</a>`}
                <button type="button" class="btn alt sm" data-guide-jump="deadlines">Шкала дедлайнов →</button>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="panel">
        <h2 style="margin-top:0">Как читать время матчей (наглядный пример)</h2>
        ${renderInteractiveTimeMockup(demoTMode)}
      </div>

      <div class="panel">
        <div class="row sp" style="gap:10px;align-items:center;margin-bottom:8px">
          <div>
            <h2 style="margin:0">Чек-лист первого дня</h2>
            <p class="muted small" style="margin:4px 0 0">Отмечайте выполненные пункты — удобно ориентироваться при первом визите.</p>
          </div>
          <div class="guide-progress-readout">
            Выполнено: <b id="guide_chk_progress">${completedCount} / ${CHECKLIST_ITEMS.length}</b>
          </div>
        </div>
        <div class="g-progress-track" aria-hidden="true">
          <div class="g-progress-fill" id="guide_chk_bar" style="width:${pct}%"></div>
        </div>

        <div class="guide-checklist">
          ${CHECKLIST_ITEMS.map((item) => {
            const done = Boolean(checks[item.id]);
            const scopeLabel = item.role === 'all' ? 'Для всех' : (item.role === 'club' ? 'Владельцу' : 'Зрителю');
            return `
              <div class="guide-check-row ${done ? 'is-done' : ''}">
                <label class="guide-check-label">
                  <input type="checkbox" data-guide-chk="${e(item.id)}" ${done ? 'checked' : ''} />
                  <div class="guide-check-body">
                    <div class="guide-check-title">
                      <span>${e(item.title)}</span>
                      <span class="guide-check-scope"> · ${scopeLabel}</span>
                    </div>
                    <div class="guide-check-desc">${e(item.desc)}</div>
                  </div>
                </label>
                <a href="${e(item.href)}" class="btn alt sm guide-check-link">${e(item.linkText)} →</a>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="g-next-chapter-bar">
        <span class="muted small">Дальше покажем, как не получить техпоражение 0:3 и как работает лимит 12+7</span>
        <button type="button" class="btn" data-guide-jump="deadlines">Глава 2: Дедлайны и тактика →</button>
      </div>
    </div>
  `;
}

type PitchScenario = 'valid' | 'legion' | 'nogk';

function renderInteractivePitchDemo(scenario: PitchScenario): string {
  const isLegionErr = scenario === 'legion';
  const isNoGkErr = scenario === 'nogk';

  const statusHtml = isLegionErr
    ? `<div class="g-pitch-alert is-err"><b>❌ Нарушение лимита легионеров (8 / 7 на поле)</b><span>На поле одновременно 8 легионеров при максимуме 7. Замените одного на игрока с паспортом РФ или ЕАЭС (Беларусь, Казахстан, Армения, Киргизия).</span></div>`
    : isNoGkErr
      ? `<div class="g-pitch-alert is-err"><b>❌ Нет вратаря или менее 11 готовых игроков (ТП 0:3)</b><span>В основе обязательно должен стоять вратарь (ВР) и ровно 11 доступных футболистов без травм и дисквалификаций.</span></div>`
      : `<div class="g-pitch-alert is-ok"><b>✅ Состав валиден · Допуск к матчу получен</b><span>В основе 11 игроков, 1 вратарь и 6 легионеров из 7 разрешённых. Граждане ЕАЭС (например, Беларусь и Казахстан) не тратят слот легионера!</span></div>`;

  const token = (pos: string, num: string, name: string, natKind: 'ru' | 'eaeu' | 'leg' | 'err', extra = '') => {
    const badge = natKind === 'eaeu' ? 'ЕАЭС' : (natKind === 'leg' || natKind === 'err' ? 'ЛЕГ' : 'РФ');
    return `
      <div class="g-p-node ${natKind === 'err' ? 'is-err' : ''} ${extra}">
        <div class="g-p-jersey ${natKind}">${isNoGkErr && pos === 'ВР' ? '!' : num}</div>
        <div class="g-p-name">${isNoGkErr && pos === 'ВР' ? 'Нет ВР!' : name}</div>
        <div class="g-p-nat ${natKind}">${pos} · ${badge}</div>
      </div>
    `;
  };

  return `
    <div class="g-demo-box">
      <div class="g-demo-top">
        <div>
          <div class="g-demo-title">Интерактивный симулятор · Как проверяется старт 4-3-3 и лимит 12+7</div>
          <div class="small muted">Попереключайте сценарии и посмотрите, на что смотрит система перед стартом матча:</div>
        </div>
        <div class="g-seg" role="group" aria-label="Сценарий проверки состава">
          <button type="button" class="g-seg-btn ${scenario === 'valid' ? 'on' : ''}" data-demo-pitch="valid">✅ Всё верно</button>
          <button type="button" class="g-seg-btn ${scenario === 'legion' ? 'on' : ''}" data-demo-pitch="legion">🌍 8 легионеров</button>
          <button type="button" class="g-seg-btn ${scenario === 'nogk' ? 'on' : ''}" data-demo-pitch="nogk">🧤 Без вратаря</button>
        </div>
      </div>

      ${statusHtml}

      <div class="g-pitch-board">
        <div class="g-pitch-lines">
          <div class="g-pitch-half"></div>
          <div class="g-pitch-circle"></div>
          <div class="g-pitch-box-top"></div>
          <div class="g-pitch-box-bot"></div>
        </div>
        <div class="g-pitch-rows">
          <div class="g-pitch-row">
            ${token('ЛВ', '11', 'Маркиньос', 'leg')}
            ${token('ЦФ', '9', 'Угальде', 'leg')}
            ${token('ПВ', '7', 'Солари', 'leg')}
          </div>
          <div class="g-pitch-row">
            ${token('ЦП', '8', 'Барко', 'leg')}
            ${token('ОП', '18', 'Умяров', isLegionErr ? 'err' : 'ru')}
            ${token('АП', '10', 'Мартинс', 'leg')}
          </div>
          <div class="g-pitch-row">
            ${token('ЛЗ', '2', 'Рябчук', 'leg')}
            ${token('ЦЗ', '4', 'Джику', isLegionErr ? 'err' : 'ru')}
            ${token('ЦЗ', '6', 'Алип (КЗ)', 'eaeu')}
            ${token('ПЗ', '97', 'Денисов', 'ru')}
          </div>
          <div class="g-pitch-row">
            ${token('ВР', '98', 'Максименко', isNoGkErr ? 'err' : 'ru', isNoGkErr ? 'is-missing' : '')}
          </div>
        </div>
      </div>

      <div class="g-pitch-legend">
        <span><i class="g-dot ru"></i> РФ (лимит не занимает)</span>
        <span><i class="g-dot eaeu"></i> ЕАЭС и Беларусь (тоже без лимита!)</span>
        <span><i class="g-dot leg"></i> Легионер (макс. 7 на поле, 12 в заявке)</span>
      </div>
    </div>
  `;
}

function renderSectionDeadlines(pitchScenario: PitchScenario): string {
  return `
    <div class="guide-section-stack">
      <div class="panel">
        <h2 style="margin-top:0">Глава 2 · Шкала времени перед матчем</h2>
        <p class="muted small" style="margin-top:0">Если у вашего клуба статус <b>👤 С владельцем</b>, перед каждым официальным матчем действуют два чётких дедлайна по реальному времени (МСК).</p>

        <div class="g-timeline">
          <div class="g-tl-step">
            <div class="g-tl-badge is-neutral">Заранее</div>
            <div class="g-tl-body">
              <h3>Заявка и тренерский штаб</h3>
              <p>Проверьте, чтобы обязательные специалисты штаба были наняты, а игроки в старте не имели травм или дисквалификации (4 жёлтые карточки = пропуск игры).</p>
            </div>
          </div>

          <div class="g-tl-step">
            <div class="g-tl-badge is-warn">− 60 мин</div>
            <div class="g-tl-body">
              <h3>Закрывается ✈️ Логистика выезда</h3>
              <p>Перед гостевым матчем нужно выбрать транспорт и отель не позднее чем за 1 час до начала (для вторых команд/дублей часовая блокировка снята). Расчёт цен: <b>1 € = 105 ₽</b>.</p>
            </div>
          </div>

          <div class="g-tl-step">
            <div class="g-tl-badge is-urgent">− 10 мин</div>
            <div class="g-tl-body">
              <h3>Закрываются ⚽ Состав и тактика</h3>
              <p>За 10 минут до стартового свистка форма состава замораживается. На поле должно быть ровно 11 доступных игроков с вратарём — иначе засчитают <b>ТП 0:3</b>.</p>
            </div>
          </div>

          <div class="g-tl-step">
            <div class="g-tl-badge is-live">00:00</div>
            <div class="g-tl-body">
              <h3>Стартовый свисток и LIVE</h3>
              <p>Начинается прямая трансляция матча с комментаторами, тактическими заменами и обновлением таблицы.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="g-media-feature">
          ${figureCardHtml(IMG_AWAY, 'Выездная логистика команды', 'Чартер или скоростной поезд + отель заранее берегут свежесть игроков на выезде', '✈️')}
          <div class="g-media-feature-body">
            <div class="guide-kicker-line">Раздел «✈️ Выезд» и Таймер правок</div>
            <h3>Как не забыть про выезд и дедлайн?</h3>
            <p>В самом приложении о приближающихся дедлайнах напоминает виджет <b>«⏳ Таймер правок»</b> в правом нижнем углу экрана — он показывает, сколько минут осталось до закрытия выезда и состава.</p>
            <div class="g-mini-corner-preview">
              <div class="g-mini-corner-hdr">⏳ Таймер правок · Дедлайны клуба</div>
              <div class="g-mini-corner-row">
                <span>✈️ Выезд в Краснодар</span>
                <b>42:15 до закрытия (60 мин)</b>
              </div>
              <div class="g-mini-corner-row">
                <span>⚽ Состав на игру</span>
                <b>01:32:15 до блока (10 мин)</b>
              </div>
            </div>
            <p class="small muted" style="margin:8px 0 0">Нейросеть оценивает уровень выбранного транспорта и условия отдыха — удачная логистика помогает в выездной игре, а отсутствие поездки у клуба с владельцем грозит штрафом или техпоражением.</p>
          </div>
        </div>
      </div>

      <div class="panel">
        ${renderInteractivePitchDemo(pitchScenario)}
      </div>

      <div class="g-next-chapter-bar">
        <button type="button" class="btn alt" data-guide-jump="start">← Назад: Старт</button>
        <button type="button" class="btn" data-guide-jump="club">Глава 3: Кабинет «Мой клуб» изнутри →</button>
      </div>
    </div>
  `;
}

function renderSectionClub(helpers: GuideHelpers): string {
  const { S } = helpers;
  const isClub = S.me?.role === 'club';

  return `
    <div class="guide-section-stack">
      <div class="panel">
        <div class="row sp" style="gap:10px;align-items:center;margin-bottom:12px">
          <div>
            <h2 style="margin:0">Глава 3 · Шапка клуба: что означают все показатели</h2>
            <p class="muted small" style="margin:4px 0 0">Наглядный разбор верхней карточки на странице «Мой клуб».</p>
          </div>
          ${isClub ? `<a href="#/club" class="btn sm">Открыть «Мой клуб» →</a>` : `<a href="#/login" class="btn alt sm">Войти по коду</a>`}
        </div>

        <div class="g-club-anatomy">
          <div class="g-club-mock-hero">
            <img src="/logos/cska.svg" alt="Логотип клуба" onerror="this.style.display='none'" />
            <div>
              <div class="g-club-mock-badges">
                <span class="g-badge-ex is-green">👤 С владельцем</span>
                <span class="g-badge-ex is-blue">🏟 ВЭБ Арена</span>
                <span class="g-badge-ex is-gold">⭐ Репутация: 82/100</span>
                <span class="g-badge-ex is-green">🔥 Народный рейтинг: 68/100 ↑</span>
                <span class="g-badge-ex is-gold">💰 Бюджет: €14 500 000</span>
              </div>
              <div style="font:700 18px Unbounded,sans-serif;color:var(--deep);margin-top:6px">Пример шапки клуба</div>
            </div>
          </div>

          <div class="g-anatomy-grid">
            <div class="g-anatomy-item">
              <b>👤 С владельцем vs 🤖 Без владельца</b>
              <span>У клубов с владельцем включён контроль заявки, штаба, выезда и состава (риск ТП 0:3). Остальными управляет ИИ.</span>
            </div>
            <div class="g-anatomy-item">
              <b>⭐ Репутация и 🔥 Народный рейтинг</b>
              <span>Репутация влияет на привлекательность клуба для игроков и спонсоров, а Народный рейтинг (10–100) — на интерес болельщиков и посещаемость.</span>
            </div>
            <div class="g-anatomy-item">
              <b>🏛 Команды клуба (Основа и Дубль)</b>
              <span>Если у клуба есть вторая команда, над вкладками появляется панель быстрого переключения и кнопка «🔄 Перевод игроков».</span>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <h2 style="margin-top:0">Навигатор по всем вкладкам «Моего клуба»</h2>
        <div class="g-club-groups">
          <div class="g-club-group">
            <div class="g-club-group-hdr is-green">⚽ Поле, состав и тренеры</div>
            <div class="g-club-group-list">
              <div><b>Матчи и тактика:</b> выбор схемы, стартовых 11, запасных (до 12), ролей (капитан, пенальти, штрафные, угловые) и сценариев замен по минуте/счёту.</div>
              <div><b>Состав и заявка:</b> управление заявкой на сезон (в ТО + 2 тура после него), проверка травм, ЖК и кнопка «Поговорить» для морали игроков.</div>
              <div><b>Штаб и Рынок тренеров:</b> найм главного тренера, ассистентов, тренера вратарей, физподготовки и врачей (красные слоты нужно закрыть обязательно).</div>
              <div><b>Перевод (если есть дубль):</b> перемещение футболистов между основной и дочерними командами клуба.</div>
            </div>
          </div>

          <div class="g-club-group">
            <div class="g-club-group-hdr is-amber">✈️ Выезд и 🏟️ Стадион</div>
            <div class="g-club-group-list">
              <div><b>Выезд:</b> счётчик незапланированных поездок, покупка транспорта и отеля не позже чем за 1 час до гостевого матча (МСК).</div>
              <div><b>Стадион:</b> цены на билеты и абонементы, состояние газона, улучшения и акции дня матча (особенно в «⭐ Матчах тура»!).</div>
            </div>
          </div>

          <div class="g-club-group">
            <div class="g-club-group-hdr is-blue">💰 Финансы, спонсоры и Совет</div>
            <div class="g-club-group-list">
              <div><b>Спонсоры:</b> спонсорские контракты с задачами, бонусы РФС и просмотр Adsgram для честного пополнения бюджета.</div>
              <div><b>VLF Банк:</b> движение средств клуба, кредиты, вклады и график погашений.</div>
              <div><b>Цели совета:</b> основные и бонусные задачи руководства на сезон — за выполнение дают премии, за провал могут уволить/оштрафовать.</div>
            </div>
          </div>

          <div class="g-club-group">
            <div class="g-club-group-hdr is-slate">🔄 Рынок, сборы и дисциплина</div>
            <div class="g-club-group-list">
              <div><b>Трансферы и Зарубежные предложения:</b> сделки и аренды между клубами лиг + входящие офферы от заграничных клубов.</div>
              <div><b>Товарищеские и Сборы:</b> организация спаррингов (в т.ч. закрытых и с выбором формата таймов) и участие в межсезонных турнирах.</div>
              <div><b>КДК и Фэйр-плэй · Общество:</b> дисциплинарные штрафы, карточки и социальные акции для роста народной любви.</div>
            </div>
          </div>
        </div>
      </div>

      <div class="g-next-chapter-bar">
        <button type="button" class="btn alt" data-guide-jump="deadlines">← Назад: Дедлайны и тактика</button>
        <button type="button" class="btn" data-guide-jump="fan">Глава 4: Прогнозы, LIVE и ТВ →</button>
      </div>
    </div>
  `;
}

function renderInteractiveCouponDemo(pick: 'p1' | 'draw' | 'exact'): string {
  const oddMap = {
    p1: { label: 'Победа Спартака (П1)', odd: 1.95, coins: 195, pts: 4 },
    draw: { label: 'Ничья (Х)', odd: 3.4, coins: 340, pts: 6 },
    exact: { label: 'Точный счёт 2:1', odd: 7.2, coins: 720, pts: 12 },
  };
  const cur = oddMap[pick];
  return `
    <div class="g-demo-box">
      <div class="g-demo-top">
        <div>
          <div class="g-demo-title">Интерактивный пример · Как устроен LIVE-матч и купон «Прогноз на тур»</div>
          <div class="small muted">Нажмите на любой вариант прогноза ниже, чтобы увидеть расчёт очков и VLF Coins:</div>
        </div>
      </div>

      <div class="g-fan-demo-split">
        <div class="g-mock-scoreboard">
          <div class="g-mock-sb-meta"><span class="live-dot"></span>LIVE · 76' · ⭐ Матч тура</div>
          <div class="g-mock-sb-line">
            <div class="g-mock-sb-team">
              <img src="/logos/spartak.svg" alt="Спартак" onerror="this.style.display='none'" />
              <b>Спартак</b>
            </div>
            <div class="g-mock-sb-num">2 : 1</div>
            <div class="g-mock-sb-team">
              <img src="/logos/cska.svg" alt="ЦСКА" onerror="this.style.display='none'" />
              <b>ЦСКА</b>
            </div>
          </div>
          <div class="g-mock-sb-comm">🎙️ <b>Комментатор:</b> «Удар в дальний угол — и штанга спасает армейцев! xG 1.94 – 1.18»</div>
        </div>

        <div class="g-mock-coupon">
          <div class="g-mock-coupon-hdr">🎯 Купон прогноза · Ставка 100 VLF Coins</div>
          <div class="g-mock-odd-row">
            <button type="button" class="g-odd-btn ${pick === 'p1' ? 'on' : ''}" data-demo-pick="p1">
              <span>П1</span><b>1.95</b>
            </button>
            <button type="button" class="g-odd-btn ${pick === 'draw' ? 'on' : ''}" data-demo-pick="draw">
              <span>Х</span><b>3.40</b>
            </button>
            <button type="button" class="g-odd-btn ${pick === 'exact' ? 'on' : ''}" data-demo-pick="exact">
              <span>Счёт 2:1</span><b>7.20</b>
            </button>
          </div>
          <div class="g-mock-coupon-res">
            <div>Выбрано: <b>${cur.label}</b></div>
            <div>При заходе: <b>+${cur.coins} VLF Coins</b> и <b>+${cur.pts} очк.</b> (с бонусом за ⭐ Матч тура)</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSectionFan(demoPick: 'p1' | 'draw' | 'exact'): string {
  return `
    <div class="guide-section-stack">
      <div class="panel">
        <div class="g-media-feature">
          ${figureCardHtml(IMG_FAN, 'Прогнозы на тур и эфиры для болельщиков', 'Участвовать в прогнозах, голосованиях и эфирах можно сразу после входа в бота', '🎯')}
          <div class="g-media-feature-body">
            <div class="guide-kicker-line">Глава 4 · Для всех участников (даже без клуба)</div>
            <h3>Играйте как прогнозист, эксперт и болельщик</h3>
            <p>Как только вы открыли Mini App в Telegram, ваш профиль готов к турниру прогнозистов. Имя, юзернейм и фото подгружаются из Telegram автоматически.</p>
            <div class="guide-card-actions">
              <a href="#/predictions" class="btn sm">🎯 Перейти к прогнозам</a>
              <a href="#/awards" class="btn alt sm">🏅 Симпатии</a>
              <a href="#/tv" class="btn alt sm">📺 Матч ТВ</a>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        ${renderInteractiveCouponDemo(demoPick)}
      </div>

      <div class="panel">
        <h2 style="margin-top:0">Что ещё открыто каждому пользователю</h2>
        <div class="g-feature-cards">
          <div class="g-feature-card">
            <img src="/logos/match-tv.png" alt="Матч ТВ" onerror="this.style.display='none'" />
            <div>
              <h3>📺 ТВ и студия «Матч ТВ»</h3>
              <p>Программа передач, предматчевые шоу, разборы туров с экспертами и прямые трансляции главных игр.</p>
            </div>
          </div>

          <div class="g-feature-card">
            <img src="/logos/leagues/cup-trophy.svg" alt="Жеребьёвка LIVE" onerror="this.style.display='none'" />
            <div>
              <h3>🎲 Жеребьёвка LIVE</h3>
              <p>Когда админ запускает жеребьёвку сезона или Кубка, в верхнем меню загорается красная кнопка прямого эфира с шарами и корзинами.</p>
            </div>
          </div>

          <div class="g-feature-card">
            <img src="/logos/russia.svg" alt="Сборная России" onerror="this.style.display='none'" />
            <div>
              <h3>🇷🇺 Сборная России и U21</h3>
              <p>Матчи основной и молодёжной сборных, списки вызванных игроков из клубов РПЛ/ФНЛ и предложения кандидатов.</p>
            </div>
          </div>

          <div class="g-feature-card">
            <img src="/logos/leagues/rpl.svg" alt="Статистика и Wrapped" onerror="this.style.display='none'" />
            <div>
              <h3>📊 Статистика, Стадионы и ✨ Итоги (Wrapped)</h3>
              <p>Лучшие бомбардиры, вратари, дуэты, суперджокеры, паспорта всех арен, фэйр-плей и красивые карточки итогов периода.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="g-next-chapter-bar">
        <button type="button" class="btn alt" data-guide-jump="club">← Назад: Кабинет клуба</button>
        <button type="button" class="btn" data-guide-jump="leagues">Глава 5: Лиги, Кубок и FAQ →</button>
      </div>
    </div>
  `;
}

function renderSectionLeagues(): string {
  return `
    <div class="guide-section-stack">
      <div class="panel">
        <h2 style="margin-top:0">Глава 5 · Пирамида российских лиг и зоны таблицы</h2>
        <p class="muted small" style="margin-top:0">Слева от каждой команды в турнирной таблице есть цветная полоса — она сразу показывает судьбу клуба по итогам сезона.</p>

        <div class="g-standings-mini">
          <div class="g-st-row zone-gold"><b>1</b><img src="/logos/krasnodar.svg" alt="" onerror="this.style.display='none'" /><span>Чемпионство / Прямое золото</span><small>Золотая полоса</small></div>
          <div class="g-st-row zone-top"><b>2</b><img src="/logos/zenit.svg" alt="" onerror="this.style.display='none'" /><span>Повышение в классе (1–2 место в ФНЛ / 2А)</span><small>Зелёная полоса</small></div>
          <div class="g-st-row zone-playoff"><b>13</b><img src="/logos/pari-nn.svg" alt="" onerror="this.style.display='none'" /><span>Стыковые матчи (борьба за лигу)</span><small>Оранжевая полоса</small></div>
          <div class="g-st-row zone-bad"><b>16</b><img src="/logos/sochi.svg" alt="" onerror="this.style.display='none'" /><span>Зона вылета в лигу ниже</span><small>Красная полоса</small></div>
        </div>

        <div class="g-leagues-grid">
          <div class="g-league-card">
            <img src="/logos/leagues/rpl.svg" alt="РПЛ" onerror="this.style.display='none'" />
            <div>
              <h3>РПЛ (16 клубов)</h3>
              <p><b>1:</b> Чемпион России · <b>13–14:</b> Стыки с Первой лигой · <b>15–16:</b> Вылет в ФНЛ.</p>
            </div>
          </div>

          <div class="g-league-card">
            <img src="/logos/leagues/fnl.svg" alt="Первая лига" onerror="this.style.display='none'" />
            <div>
              <h3>Первая лига / ФНЛ</h3>
              <p><b>1–2:</b> Прямой выход в РПЛ · <b>3–4:</b> Стыки за РПЛ · <b>16–18:</b> Вылет во Вторую лигу «А».</p>
            </div>
          </div>

          <div class="g-league-card">
            <img src="/logos/leagues/2la.svg" alt="Вторая лига А" onerror="this.style.display='none'" />
            <div>
              <h3>Вторая лига «А» (Золото / Серебро)</h3>
              <p><b>Золото 1–2:</b> в ФНЛ (3 — стык), 7–10 в Серебро. <b>Серебро 1–4:</b> в Золото, 7–10 во 2-ю «Б».</p>
            </div>
          </div>

          <div class="g-league-card">
            <img src="/logos/leagues/2lb.svg" alt="Вторая лига Б" onerror="this.style.display='none'" />
            <div>
              <h3>Вторая лига «Б» (4 группы: Юг, Запад, Центр, Урал)</h3>
              <p><b>1-е место в группе:</b> выход в дивизион «А» (Серебро) · <b>аутсайдеры:</b> вылет в Третью лигу.</p>
            </div>
          </div>

          <div class="g-league-card">
            <img src="/logos/leagues/media.svg" alt="Медиалига" onerror="this.style.display='none'" />
            <div>
              <h3>Медиалига (Winline MFL, 2-й див., Кубок Лиги)</h3>
              <p><b>1–4:</b> 1/2 финала плей-офф MFL · <b>5–8:</b> квалификационные стыки плей-офф.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <h2 style="margin-top:0">Схема Кубка России и Суперкубка</h2>
        <div class="g-cup-diagram">
          <div class="g-cup-col">
            <div class="g-cup-node">
              <img src="/logos/leagues/cup.svg" alt="Путь РПЛ" onerror="this.style.display='none'" />
              <div>
                <b>Путь РПЛ</b>
                <span>4 группы (A, B, C, D) → Плей-офф на вылет в 2 матча</span>
              </div>
            </div>
            <div class="g-cup-node">
              <img src="/logos/leagues/2lb.svg" alt="Путь регионов" onerror="this.style.display='none'" />
              <div>
                <b>Путь регионов</b>
                <span>Квалификация и одноматчевый плей-офф для клубов всех лиг + выбывших из Пути РПЛ</span>
              </div>
            </div>
          </div>

          <div class="g-cup-arrow" aria-hidden="true">→</div>

          <div class="g-cup-col">
            <div class="g-cup-node is-gold">
              <img src="/logos/leagues/cup-trophy.svg" alt="Суперфинал" onerror="this.style.display='none'" />
              <div>
                <b>🏆 Суперфинал Кубка России</b>
                <span>Победитель Пути РПЛ против победителя Пути регионов в главном финале</span>
              </div>
            </div>
            <div class="g-cup-node">
              <img src="/logos/leagues/supercup.svg" alt="Суперкубок" onerror="this.style.display='none'" />
              <div>
                <b>⚔️ Суперкубок России</b>
                <span>Чемпион РПЛ против обладателя Кубка перед стартом нового сезона</span>
              </div>
            </div>
          </div>
        </div>

        <div class="guide-card-actions" style="margin-top:14px">
          <a href="#/table/rpl" class="btn sm">🏆 Таблица РПЛ</a>
          <a href="#/table/cup" class="btn alt sm">🏅 Сетка Кубка России</a>
          <button type="button" class="btn alt sm" data-guide-jump="faq">Частые вопросы и лайфхаки →</button>
        </div>
      </div>
    </div>
  `;
}

function renderSectionFaq(e: (s: any) => string, openIds: Set<string>): string {
  return `
    <div class="guide-section-stack">
      <div class="panel">
        <h2 style="margin-top:0">Глава 6 · Частые вопросы и полезные приёмы</h2>
        <p class="muted small" style="margin:0 0 12px">Нажмите на любой вопрос, чтобы раскрыть подробный ответ.</p>

        <div class="g-cache-tip-card">
          <div class="g-cache-tip-copy">
            <b>Лайфхак №1 · Если в Telegram залипла старая версия</b>
            <span>В правом нижнем углу экрана еле заметно указана версия (<code>v1.0.1</code>). Нажмите на неё <b>дважды подряд</b> (двойной тап) — кэш очистится сам и интерфейс обновится.</span>
          </div>
          <div class="g-cache-mock" aria-hidden="true">
            <div class="g-cache-mock-screen">Экран приложения</div>
            <div class="g-cache-mock-tag">v1.0.1 👆×2</div>
          </div>
        </div>

        <div class="guide-faq-list">
          ${FAQ_ITEMS.map((item) => {
            const isOpen = openIds.has(item.id);
            return `
              <div class="guide-faq-item ${isOpen ? 'is-open' : ''}">
                <button type="button" class="guide-faq-btn" data-faq-toggle="${e(item.id)}" aria-expanded="${isOpen ? 'true' : 'false'}">
                  <span>${e(item.q)}</span>
                  <span class="guide-faq-chevron" aria-hidden="true">${isOpen ? '−' : '+'}</span>
                </button>
                <div class="guide-faq-ans" style="${isOpen ? '' : 'display:none'}">
                  <p>${e(item.a)}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="panel">
        <h2 style="margin-top:0">Куда перейти прямо сейчас</h2>
        <div class="guide-card-actions">
          <a href="#/" class="btn alt sm">🏠 Главная</a>
          <a href="#/fixtures/rpl" class="btn alt sm">📅 Расписание</a>
          <a href="#/predictions" class="btn alt sm">🎯 Прогноз на тур</a>
          <a href="#/awards" class="btn alt sm">🏅 Симпатии</a>
          <a href="#/leaders" class="btn alt sm">📊 Статистика</a>
          <a href="#/stadiums" class="btn alt sm">🏟️ Стадионы</a>
          <a href="#/login" class="btn sm">🔑 Войти по коду клуба</a>
        </div>
      </div>
    </div>
  `;
}

const GUIDE_TABS: Array<{ key: GuideSectionKey; step: string; label: string }> = [
  { key: 'start', step: 'Шаг 1', label: '🚀 Старт и роли' },
  { key: 'deadlines', step: 'Шаг 2', label: '⏱️ Дедлайны и тактика' },
  { key: 'club', step: 'Шаг 3', label: '🏟️ Кабинет клуба' },
  { key: 'fan', step: 'Шаг 4', label: '🎯 Прогнозы и ТВ' },
  { key: 'leagues', step: 'Шаг 5', label: '🏆 Лиги и Кубок' },
  { key: 'faq', step: 'Справка', label: '❓ Вопросы и советы' },
];

function renderGuidePage(app: HTMLElement, helpers: GuideHelpers, rawSection?: string) {
  const { e, S } = helpers;
  let activeSection: GuideSectionKey = normalizeSection(rawSection);
  let demoTMode: 'game' | 'real' = 'game';
  let pitchScenario: PitchScenario = 'valid';
  let demoPick: 'p1' | 'draw' | 'exact' = 'p1';
  const openFaq = new Set<string>(['get-code', 'two-dates']);
  const checks = safeReadChecks();
  const ctx = getUserContextSummary(helpers);
  const seasonName = String(S.st?.season || '2026/27');

  try {
    localStorage.setItem(GUIDE_SEEN_KEY, '1');
  } catch {}

  const paint = () => {
    const bodyHtml =
      activeSection === 'deadlines'
        ? renderSectionDeadlines(pitchScenario)
        : activeSection === 'club'
          ? renderSectionClub(helpers)
          : activeSection === 'fan'
            ? renderSectionFan(demoPick)
            : activeSection === 'leagues'
              ? renderSectionLeagues()
              : activeSection === 'faq'
                ? renderSectionFaq(e, openFaq)
                : renderSectionStart(helpers, checks, demoTMode);

    app.innerHTML = `
      <div class="guide-page">
        <section class="g-hero-split">
          <div class="g-hero-copy">
            <div class="guide-hero-meta">
              <span>Вирт РПЛ и Кубок России</span>
              <span aria-hidden="true">·</span>
              <span>Сезон ${e(seasonName)}</span>
              <span aria-hidden="true">·</span>
              <span>${e(ctx.roleText)}</span>
            </div>
            <h1>Наглядный гид новичка</h1>
            <p class="guide-hero-lead">${e(ctx.subText)}. Интерактивные примеры, схемы поля, реальные значки лиг и пошаговый разбор без скучных стен текста.</p>
            <div class="guide-hero-cta">
              ${S.me?.role === 'club'
                ? `<a href="#/club" class="btn guide-hero-btn-gold">⚽ Открыть «Мой клуб»</a>`
                : `<a href="#/predictions" class="btn guide-hero-btn-gold">🎯 Сделать прогноз на тур</a>`}
              ${S.me ? '' : `<a href="#/login" class="btn guide-hero-btn-ghost">🔑 Войти по коду клуба</a>`}
            </div>
          </div>
          <div class="g-hero-art">
            <img src="${IMG_HERO}" alt="Стадион Вирт РПЛ" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
          </div>
        </section>

        <div class="g-chapter-nav" role="tablist" aria-label="Главы инструкции">
          ${GUIDE_TABS.map((t) => `
            <button
              type="button"
              role="tab"
              aria-selected="${activeSection === t.key ? 'true' : 'false'}"
              class="g-chapter-btn ${activeSection === t.key ? 'on' : ''}"
              data-guide-tab="${t.key}"
            >
              <span class="g-chapter-step">${t.step}</span>
              <span class="g-chapter-name">${t.label}</span>
            </button>
          `).join('')}
        </div>

        <div id="guide_body">${bodyHtml}</div>
      </div>
    `;

    app.querySelectorAll('[data-guide-tab]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        activeSection = normalizeSection((btn as HTMLElement).dataset.guideTab);
        const targetHash = `#/guide/${activeSection}`;
        if (location.hash !== targetHash && window.history?.replaceState) {
          try {
            window.history.replaceState(null, '', targetHash);
          } catch {}
        }
        paint();
      };
    });

    app.querySelectorAll('[data-guide-jump]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        activeSection = normalizeSection((btn as HTMLElement).dataset.guideJump);
        const targetHash = `#/guide/${activeSection}`;
        if (location.hash !== targetHash && window.history?.replaceState) {
          try {
            window.history.replaceState(null, '', targetHash);
          } catch {}
        }
        paint();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });

    app.querySelectorAll('[data-demo-tmode]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        demoTMode = (btn as HTMLElement).dataset.demoTmode === 'real' ? 'real' : 'game';
        paint();
      };
    });

    app.querySelectorAll('[data-demo-pitch]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        const val = (btn as HTMLElement).dataset.demoPitch;
        pitchScenario = val === 'legion' || val === 'nogk' ? val : 'valid';
        paint();
      };
    });

    app.querySelectorAll('[data-demo-pick]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        const val = (btn as HTMLElement).dataset.demoPick;
        demoPick = val === 'draw' || val === 'exact' ? val : 'p1';
        paint();
      };
    });

    app.querySelectorAll('[data-guide-chk]').forEach((chk) => {
      (chk as HTMLInputElement).onchange = () => {
        const id = (chk as HTMLElement).dataset.guideChk || '';
        if (!id) return;
        checks[id] = (chk as HTMLInputElement).checked;
        safeWriteChecks(checks);
        const row = chk.closest('.guide-check-row');
        if (row) row.classList.toggle('is-done', checks[id]);
        const doneCnt = CHECKLIST_ITEMS.filter((it) => Boolean(checks[it.id])).length;
        const progEl = app.querySelector('#guide_chk_progress');
        if (progEl) progEl.textContent = `${doneCnt} / ${CHECKLIST_ITEMS.length}`;
        const barEl = app.querySelector('#guide_chk_bar') as HTMLElement | null;
        if (barEl) barEl.style.width = `${Math.round((doneCnt / CHECKLIST_ITEMS.length) * 100)}%`;
      };
    });

    app.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        const id = (btn as HTMLElement).dataset.faqToggle || '';
        if (!id) return;
        if (openFaq.has(id)) openFaq.delete(id);
        else openFaq.add(id);
        const itemEl = btn.closest('.guide-faq-item');
        const ansEl = itemEl?.querySelector('.guide-faq-ans') as HTMLElement | null;
        const chevEl = btn.querySelector('.guide-faq-chevron');
        const nowOpen = openFaq.has(id);
        btn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        if (itemEl) itemEl.classList.toggle('is-open', nowOpen);
        if (ansEl) ansEl.style.display = nowOpen ? '' : 'none';
        if (chevEl) chevEl.textContent = nowOpen ? '−' : '+';
      };
    });
  };

  paint();
}

window.__RPL_GUIDE__ = {
  renderGuidePage,
  renderHomeWelcomeBanner,
};
