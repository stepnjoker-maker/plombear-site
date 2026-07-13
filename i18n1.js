// ============================================
//   Plombear — i18n Language Module
//   EN (default) / RU
// ============================================

const translations = {
  en: {
    'nav.features':    'Features',
    'nav.security':    'Security',
    'nav.screenshots': 'Screenshots',
    'nav.joinBeta':    '🧪 Join Beta',

    'hero.badge':      '🐻 Built for PLO players',
    'hero.title':      'Master PLO with <span class="gradient-text">Plombear</span>',
    'hero.subtitle':   'Advanced equity calculator and range analysis tool designed specifically for Pot-Limit Omaha. Analyze boards, explore ranges, and make better decisions at the table.',
    'hero.cta':        'Join Beta Test',
    'hero.learnMore':  'Learn More ↓',
    'hero.stat1':      'Card Omaha',
    'hero.stat2':      'Specialized',
    'hero.stat3':      'Calculations',
    'hero.scroll':     'Scroll',

    'features.tag':              'Features',
    'features.title':            'Everything you need to <span class="gradient-text">crush PLO</span>',
    'features.subtitle':         'Powerful tools designed specifically for Pot-Limit Omaha analysis',
    'features.equity.title':     'Equity Calculator',
    'features.equity.desc':      'Calculate equity for any PLO hand against ranges with lightning-fast enumeration engine.',
    'features.range.title':      'Range Editor',
    'features.range.desc':       'Build and save custom PLO ranges with intuitive visual interface. Filter by suits, gaps, and hand categories.',
    'features.board.title':      'Board Analysis',
    'features.board.desc':       'Explore how different boards interact with ranges. See which flops favor your range vs opponents.',
    'features.instant.title':    'Instant Results',
    'features.instant.desc':     'Optimized for PLO complexity — get results in seconds, not minutes. Multi-threaded calculation engine.',
    'features.categories.title': 'Hand Categories',
    'features.categories.desc':  'Auto-classify hands into categories: wraps, rundowns, double-suited, paired, and more.',
    'features.save.title':       'Save & Export',
    'features.save.desc':        'Save your analysis sessions and export results. Build your PLO study library over time.',

    'trust.tag':                     '🛡️ Security',
    'trust.title':                   'Your PC is <span class="gradient-text">safe with us</span>',
    'trust.subtitle':                'We take security seriously. Here is why you can trust Plombear.',
    'trust.vt.title':                '0 / 70 detections on VirusTotal',
    'trust.vt.desc':                 'Scanned by 70+ antivirus engines — zero threats found',
    'trust.vt.btn':                  'View Full Report →',
    'trust.noAdmin.title':           'No Admin Rights',
    'trust.noAdmin.desc':            'Runs without elevated privileges. No system-level changes.',
    'trust.noScreen.title':          'No Screen Reading',
    'trust.noScreen.desc':           'Does not capture or read your screen, poker tables, or other apps.',
    'trust.noData.title':            'No Data Collection',
    'trust.noData.desc':             'Your hand histories and analysis stay on your machine. Nothing is sent to our servers.',
    'trust.offline.title':           'Offline-First',
    'trust.offline.desc':            'All calculations run locally. No internet needed for core features.',
    'trust.portable.title':          'Portable Version',
    'trust.portable.desc':           'Do not trust installers? Download the .zip portable version — no setup required.',
    'trust.sha.title':               'SHA-256 Verified',
    'trust.sha.desc':                'Every release includes a checksum so you can verify the file integrity.',
    'trust.details.toggle':          'Technical Security Details',
    'trust.details.hash':            'File Hash (SHA-256)',
    'trust.details.version':         'Latest Version',
    'trust.details.framework':       'Framework',
    'trust.details.network':         'Network Access',
    'trust.details.networkVal':      'License check only (optional)',
    'trust.details.smartscreen':     'Windows SmartScreen',
    'trust.details.smartscreenVal':  'May show a warning for new software — <a href="#" class="trust-link" onclick="openSmartScreenModal(); return false;">how to bypass</a>',

    'smartscreen.title':    'Windows SmartScreen',
    'smartscreen.subtitle': 'This is normal for new, unsigned software',
    'smartscreen.step1':    'When you see <strong>"Windows protected your PC"</strong>, click <strong>"More info"</strong>',
    'smartscreen.step2':    'Then click <strong>"Run anyway"</strong>',
    'smartscreen.step3':    'This happens because we do not have a code-signing certificate yet — the app is safe to run. <strong>Verify with VirusTotal</strong> if unsure.',

    'screenshots.tag':      'Preview',
    'screenshots.title':    'See <span class="gradient-text">Plombear</span> in action',
    'screenshots.subtitle': 'Clean interface designed for efficient PLO analysis',
    'screenshots.main':     'Main Interface Screenshot',
    'screenshots.hint':     'Replace with your screenshot',
    'screenshots.range':    'Range Editor',
    'screenshots.equity':   'Equity Results',

    'beta.tag':         '🧪 Beta',
    'beta.title':       'Be the first to <span class="gradient-text">try Plombear</span>',
    'beta.subtitle':    'We are looking for PLO players to test the app and share feedback',
    'beta.cardTitle':   'Join the Beta Test',
    'beta.cardDesc':    'Get early access to Plombear before public launch. Help shape the product with your feedback.',
    'beta.free':        'Free access during beta',
    'beta.allFeatures': 'All features unlocked',
    'beta.directLine':  'Direct line to developers',
    'beta.discount':    'Discount on launch',
    'beta.request':     'Request Beta Access',
    'beta.note':        'Limited spots · No credit card required',

    'download.title':    'Ready to level up your <span class="gradient-text">PLO game</span>?',
    'download.subtitle': 'Sign up for the beta test and be the first to try Plombear.',
    'download.cta':      'Join Beta Test',
    'download.note':     'Free during beta · Windows 10+ · 64-bit',

    'footer.desc':     'Advanced PLO equity calculator<br>and range analysis tool.',
    'footer.product':  'Product',
    'footer.features': 'Features',
    'footer.betaTest': 'Beta Test',
    'footer.joinBeta': 'Join Beta',
    'footer.support':  'Support',
    'footer.legal':    'Legal',
    'footer.terms':    'Terms of Service',
    'footer.privacy':  'Privacy Policy',
    'footer.refund':   'Refund Policy',
    'footer.copy':     '© 2025 Plombear. All rights reserved.',

    'modal.title':           'Join the Beta Test',
    'modal.subtitle':        'Leave your contact and we will send you access',
    'modal.email':           'Email',
    'modal.telegram':        'Telegram',
    'modal.optional':        '(optional)',
    'modal.stakes':          'What stakes do you play?',
    'modal.stakesSelect':    'Select...',
    'modal.stakesMicro':     'Micro (NL2-NL25)',
    'modal.stakesLow':       'Low (NL50-NL100)',
    'modal.stakesMid':       'Mid (NL200-NL500)',
    'modal.stakesHigh':      'High (NL1000+)',
    'modal.submit':          'Request Access',
    'modal.successTitle':    'You are on the list!',
    'modal.successDesc':     'We will reach out soon with beta access details.',
    'modal.close':           'Close',
  },

  ru: {
    'nav.features':    'Возможности',
    'nav.security':    'Безопасность',
    'nav.screenshots': 'Скриншоты',
    'nav.joinBeta':    '🧪 Бета-тест',

    'hero.badge':      '🐻 Создано для PLO игроков',
    'hero.title':      'Покоряй PLO с <span class="gradient-text">Plombear</span>',
    'hero.subtitle':   'Продвинутый калькулятор эквити и анализатор диапазонов, разработанный специально для Пот-Лимит Омахи. Анализируйте борды, изучайте диапазоны и принимайте лучшие решения за столом.',
    'hero.cta':        'Подать заявку на бету',
    'hero.learnMore':  'Подробнее ↓',
    'hero.stat1':      'Карточная Омаха',
    'hero.stat2':      'Специализация',
    'hero.stat3':      'Вычисления',
    'hero.scroll':     'Листайте',

    'features.tag':              'Возможности',
    'features.title':            'Всё, чтобы <span class="gradient-text">доминировать в PLO</span>',
    'features.subtitle':         'Мощные инструменты для анализа Пот-Лимит Омахи',
    'features.equity.title':     'Калькулятор эквити',
    'features.equity.desc':      'Рассчитывайте эквити любой PLO руки против диапазонов с молниеносным движком перебора.',
    'features.range.title':      'Редактор диапазонов',
    'features.range.desc':       'Создавайте и сохраняйте PLO диапазоны с удобным визуальным интерфейсом. Фильтруйте по мастям, коннекторам и категориям рук.',
    'features.board.title':      'Анализ борда',
    'features.board.desc':       'Исследуйте взаимодействие бордов с диапазонами. Узнайте, какие флопы выгодны вашему диапазону.',
    'features.instant.title':    'Мгновенные результаты',
    'features.instant.desc':     'Оптимизировано для сложности PLO — результаты за секунды, а не минуты. Многопоточный движок вычислений.',
    'features.categories.title': 'Категории рук',
    'features.categories.desc':  'Автоматическая классификация рук: врапы, раньдауны, дабл-сьютед, пары и другие.',
    'features.save.title':       'Сохранение и экспорт',
    'features.save.desc':        'Сохраняйте сессии анализа и экспортируйте результаты. Создавайте свою библиотеку изучения PLO.',

    'trust.tag':                     '🛡️ Безопасность',
    'trust.title':                   'Ваш ПК <span class="gradient-text">в безопасности</span>',
    'trust.subtitle':                'Мы серьёзно относимся к безопасности. Вот почему вы можете доверять Plombear.',
    'trust.vt.title':                '0 / 70 обнаружений на VirusTotal',
    'trust.vt.desc':                 'Проверено 70+ антивирусами — угроз не обнаружено',
    'trust.vt.btn':                  'Полный отчёт →',
    'trust.noAdmin.title':           'Без прав администратора',
    'trust.noAdmin.desc':            'Работает без повышенных привилегий. Никаких системных изменений.',
    'trust.noScreen.title':          'Без чтения экрана',
    'trust.noScreen.desc':           'Не перехватывает и не считывает экран, покерные столы или другие приложения.',
    'trust.noData.title':            'Без сбора данных',
    'trust.noData.desc':             'Ваши истории рук и анализ остаются на вашем компьютере. Ничего не отправляется на наши серверы.',
    'trust.offline.title':           'Работа офлайн',
    'trust.offline.desc':            'Все вычисления выполняются локально. Интернет не нужен для основных функций.',
    'trust.portable.title':          'Портативная версия',
    'trust.portable.desc':           'Не доверяете установщикам? Скачайте .zip портативную версию — установка не требуется.',
    'trust.sha.title':               'SHA-256 верификация',
    'trust.sha.desc':                'Каждый релиз включает контрольную сумму для проверки целостности файла.',
    'trust.details.toggle':          'Технические детали безопасности',
    'trust.details.hash':            'Хеш файла (SHA-256)',
    'trust.details.version':         'Последняя версия',
    'trust.details.framework':       'Фреймворк',
    'trust.details.network':         'Сетевой доступ',
    'trust.details.networkVal':      'Только проверка лицензии (опционально)',
    'trust.details.smartscreen':     'Windows SmartScreen',
    'trust.details.smartscreenVal':  'Может показать предупреждение для нового ПО — <a href="#" class="trust-link" onclick="openSmartScreenModal(); return false;">как обойти</a>',

    'smartscreen.title':    'Windows SmartScreen',
    'smartscreen.subtitle': 'Это нормально для нового, неподписанного ПО',
    'smartscreen.step1':    'Когда увидите <strong>"Система Windows защитила ваш компьютер"</strong>, нажмите <strong>"Подробнее"</strong>',
    'smartscreen.step2':    'Затем нажмите <strong>"Выполнить в любом случае"</strong>',
    'smartscreen.step3':    'Это происходит потому, что у нас пока нет сертификата подписи кода — приложение безопасно. <strong>Проверьте на VirusTotal</strong>, если сомневаетесь.',

    'screenshots.tag':      'Превью',
    'screenshots.title':    'Смотрите <span class="gradient-text">Plombear</span> в действии',
    'screenshots.subtitle': 'Чистый интерфейс для эффективного анализа PLO',
    'screenshots.main':     'Скриншот основного интерфейса',
    'screenshots.hint':     'Замените на ваш скриншот',
    'screenshots.range':    'Редактор диапазонов',
    'screenshots.equity':   'Результаты эквити',

    'beta.tag':         '🧪 Бета',
    'beta.title':       'Будьте первыми, кто <span class="gradient-text">попробует Plombear</span>',
    'beta.subtitle':    'Ищем PLO игроков для тестирования и обратной связи',
    'beta.cardTitle':   'Подать заявку на бета-тест',
    'beta.cardDesc':    'Получите ранний доступ к Plombear до публичного запуска. Помогите сформировать продукт своей обратной связью.',
    'beta.free':        'Бесплатный доступ во время беты',
    'beta.allFeatures': 'Все функции разблокированы',
    'beta.directLine':  'Прямая связь с разработчиками',
    'beta.discount':    'Скидка при запуске',
    'beta.request':     'Подать заявку',
    'beta.note':        'Ограниченное количество мест · Карта не нужна',

    'download.title':    'Готовы прокачать вашу <span class="gradient-text">игру в PLO</span>?',
    'download.subtitle': 'Подайте заявку на бета-тест и будьте первыми, кто попробует Plombear.',
    'download.cta':      'Подать заявку',
    'download.note':     'Бесплатно в бете · Windows 10+ · 64-bit',

    'footer.desc':     'Продвинутый PLO калькулятор эквити<br>и анализатор диапазонов.',
    'footer.product':  'Продукт',
    'footer.features': 'Возможности',
    'footer.betaTest': 'Бета-тест',
    'footer.joinBeta': 'Подать заявку',
    'footer.support':  'Поддержка',
    'footer.legal':    'Документы',
    'footer.terms':    'Условия использования',
    'footer.privacy':  'Политика конфиденциальности',
    'footer.refund':   'Политика возврата',
    'footer.copy':     '© 2025 Plombear. Все права защищены.',

    'modal.title':           'Подать заявку на бета-тест',
    'modal.subtitle':        'Оставьте контакт — мы отправим доступ',
    'modal.email':           'Email',
    'modal.telegram':        'Telegram',
    'modal.optional':        '(необязательно)',
    'modal.stakes':          'На каких стейках играете?',
    'modal.stakesSelect':    'Выберите...',
    'modal.stakesMicro':     'Микро (NL2-NL25)',
    'modal.stakesLow':       'Низкие (NL50-NL100)',
    'modal.stakesMid':       'Средние (NL200-NL500)',
    'modal.stakesHigh':      'Высокие (NL1000+)',
    'modal.submit':          'Отправить заявку',
    'modal.successTitle':    'Вы в списке!',
    'modal.successDesc':     'Мы свяжемся с вами в ближайшее время с деталями доступа.',
    'modal.close':           'Закрыть',
  }
};

let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('plombear_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (translations[lang][key] !== undefined) {
      el.innerHTML = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key] !== undefined) {
      el.placeholder = translations[lang][key];
    }
  });

  const flag = document.getElementById('langFlag');
  const code = document.getElementById('langCode');
  if (flag && code) {
    flag.textContent = lang === 'en' ? '🇬🇧' : '🇷🇺';
    code.textContent = lang === 'en' ? 'EN' : 'RU';
  }
}

function toggleLanguage() {
  setLanguage(currentLang === 'en' ? 'ru' : 'en');
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('plombear_lang');
  if (saved && (saved === 'en' || saved === 'ru')) {
    setLanguage(saved);
  } else if (navigator.language && navigator.language.toLowerCase().startsWith('ru')) {
    setLanguage('ru');
  } else {
    setLanguage('en');
  }
});
