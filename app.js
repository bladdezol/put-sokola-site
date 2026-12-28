const soundtrack = document.querySelector('#soundtrack');
const feedback = document.querySelector('#feedback');
const feedbackForm = document.querySelector('#feedback-form');
const feedbackStatus = document.querySelector('#feedback-status');
const feedbackSubmit = feedbackForm.querySelector('[type="submit"]');
const feedbackEndpoint = feedbackForm.dataset.endpoint.trim();

document.querySelector('#feedback-open').addEventListener('click', () => feedback.showModal());
document.querySelector('#feedback-close').addEventListener('click', () => feedback.close());
if (/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(feedbackEndpoint)) {
  feedbackSubmit.disabled = false;
  feedbackStatus.textContent = '';
}

feedbackForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (feedbackSubmit.disabled) return;
  feedbackSubmit.disabled = true;
  feedbackStatus.textContent = 'Отправляем…';
  try {
    const response = await fetch(feedbackEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(feedbackForm),
    });
    if (!response.ok) throw new Error('Submission rejected');
    feedbackForm.reset();
    feedbackStatus.textContent = 'Сообщение отправлено.';
  } catch {
    feedbackStatus.textContent = 'Не удалось отправить сообщение. Попробуйте ещё раз.';
  } finally {
    feedbackSubmit.disabled = false;
  }
});

const musicToggle = document.querySelector('#music-toggle');

function updateMusicButton() {
  musicToggle.textContent = soundtrack.paused ? 'Включить музыку' : 'Выключить музыку';
}

soundtrack.addEventListener('play', updateMusicButton);
soundtrack.addEventListener('pause', updateMusicButton);
soundtrack.addEventListener('error', () => {
  musicToggle.textContent = 'Музыка недоступна';
  musicToggle.disabled = true;
});
musicToggle.addEventListener('click', () => {
  if (soundtrack.paused) {
    soundtrack.play().catch(updateMusicButton);
  } else {
    soundtrack.pause();
  }
});
updateMusicButton();

const panels = [
  {
    image: 'assets/griffith-portrait.webp',
    source: 'https://www.elhumanista.net/kevin_erives/griffith-y-la-ruptura-del-arquetipo-del-villano/',
    position: '50% 25%',
  },
  {
    image: 'assets/griffith-rider.png',
    source: 'https://www.neogaf.com/threads/rttp-berserk-one-of-the-greatest-mangas-of-all-time.1227081/',
    position: '50% 30%',
  },
  {
    image: 'assets/griffith-resolve.jpg',
    source: 'https://ameblo.jp/yoshiki-0722/entry-11827765493.html',
    position: '50% 30%',
  },
];

const paths = [
  {
    tag: 'RED TEAM',
    title: 'Проверка защищённости',
    summary: 'Сценарии проверок и оценка работы защитных мер.',
    description: 'Red Team проверяет, как организация обнаруживает заранее согласованные сценарии и реагирует на них. Работу ведут в рамках письменно утверждённого периметра.',
    steps: ['Определи цель проверки, разрешённые активы и критерии остановки.', 'Составь учебный сценарий с синтетическими событиями для проверяемых мер защиты.', 'Подготовь отчёт о наблюдениях и предложи меры по устранению пробелов.'],
    quote: 'Он не побоялся бы бороться за мечту даже против меня',
    panel: 1,
  },
  {
    tag: 'BLUE TEAM',
    title: 'Мониторинг и защита',
    summary: 'Журналы, обнаружение и разбор оповещений.',
    description: 'Blue Team выстраивает мониторинг, проверяет подозрительные события и улучшает защиту по результатам разборов.',
    steps: ['Разберись, какие события записывают Windows и Linux.', 'Составь правило для серии неудачных входов на учебных журналах.', 'Опиши порядок проверки и передачи подтверждённого инцидента.'],
    quote: 'Мечта может поддержать человека или заставить его страдать',
    panel: 0,
  },
  {
    tag: 'DFIR',
    title: 'Расследование инцидентов',
    summary: 'Сохранение цифровых следов и восстановление хронологии.',
    description: 'Специалисты DFIR собирают артефакты, устанавливают масштаб инцидента и помогают безопасно восстановить работу систем.',
    steps: ['Сохрани учебные артефакты и запиши происхождение каждого.', 'Приведи метки времени к общей зоне и собери хронологию.', 'Отметь, какие выводы подтверждены, и опиши порядок восстановления.'],
    quote: 'Некоторые мечты подобны бурям',
    panel: 2,
  },
  {
    tag: 'OSINT',
    title: 'Открытые источники',
    summary: 'Поиск и проверка публично доступных сведений.',
    description: 'OSINT опирается на открытые реестры, официальные публикации и проверяемые архивы. Задача аналитика — проследить происхождение утверждения и подтвердить его независимыми источниками.',
    steps: ['Сформулируй вопрос, на который должен ответить поиск.', 'Сопоставь два открытых источника и проверь даты публикаций.', 'Зафиксируй ссылки, цитаты и уровень уверенности в выводах.'],
    quote: 'Есть то, к чему человек стремится ради себя самого',
    panel: 0,
  },
  {
    tag: 'CLOSE OSINT',
    title: 'Закрытые источники',
    summary: 'Поиск в архивах и базах с разрешённым доступом.',
    description: 'В этом разделе Close OSINT означает поиск по закрытым источникам с разрешения владельца: внутренним базам знаний, лицензированным сервисам и материалам, предоставленным для расследования.',
    steps: ['Уточни, какие источники доступны и для какой цели разрешён поиск.', 'Ищи по согласованным полям в учебном закрытом архиве.', 'В рабочем отчёте укажи происхождение записи и правила доступа к ней.'],
    quote: 'Настоящий друг не полагается на чужую мечту',
    panel: 2,
  },
];
const dialog = document.querySelector('#scene');
const container = document.querySelector('#cards');
const closeButton = dialog.querySelector('.close');
const nextButton = dialog.querySelector('.next');
const art = document.querySelector('#scene-image');
const source = document.querySelector('#scene-source');
const steps = document.querySelector('#scene-steps');
let currentIndex = 0;
let trigger;

function showScene(index) {
  currentIndex = index;
  const path = paths[index];
  const panel = panels[path.panel];

  document.querySelector('#scene-tag').textContent = path.tag;
  document.querySelector('#scene-title').textContent = path.title;
  document.querySelector('#scene-description').textContent = path.description;
  document.querySelector('#scene-quote').textContent = '«' + path.quote + '».';
  steps.replaceChildren(...path.steps.map((step) => {
    const item = document.createElement('li');
    item.textContent = step;
    return item;
  }));

  source.href = panel.source;
  source.hidden = false;
  art.alt = 'Гриффит, кадр из манги Berserk';
  art.style.objectPosition = panel.position;
  art.src = panel.image;

  dialog.classList.remove('scene-enter');
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus({ preventScroll: true });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => dialog.classList.add('scene-enter'));
  });
}

art.addEventListener('error', () => {
  if (art.getAttribute('src') === 'assets/castle.jpg') return;
  art.alt = 'Юный Гриффит смотрит на замок';
  art.style.objectPosition = '50% 70%';
  art.src = 'assets/castle.jpg';
  source.hidden = true;
});

paths.forEach((path, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'card';
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = '<span class="card-top"></span><strong></strong><span class="card-desc"></span><span class="card-arrow" aria-hidden="true">↗</span>';
  button.querySelector('.card-top').textContent = path.tag;
  button.querySelector('strong').textContent = path.title;
  button.querySelector('.card-desc').textContent = path.summary;
  button.addEventListener('click', () => {
    trigger = button;
    showScene(index);
  });
  container.append(button);
});

closeButton.addEventListener('click', () => dialog.close());
nextButton.addEventListener('click', () => showScene((currentIndex + 1) % paths.length));
dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

