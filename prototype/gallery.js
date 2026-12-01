(() => {
  const sections = [...document.querySelectorAll('.component-group > section')];
  const catalog = document.querySelector('.catalog');
  const groups = new Map();
  for (const section of sections) {
    const category = section.dataset.category;
    if (!groups.has(category)) {
      const group = document.createElement('div');
      const heading = document.createElement('h2');
      heading.textContent = category;
      group.append(heading);
      catalog.append(group);
      groups.set(category, group);
    }
    const link = document.createElement('a');
    link.href = '#' + section.id;
    link.textContent = section.querySelector('h3').textContent;
    groups.get(category).append(link);
  }

  const links = [...document.querySelectorAll('.catalog a')];
  function markLocation() {
    const edge = 32;
    const row = sections.filter(section => section.getBoundingClientRect().top <= edge);
    const top = row.at(-1)?.getBoundingClientRect().top;
    const peers = row.filter(section => section.getBoundingClientRect().top === top);
    const current = peers.find(section => '#' + section.id === location.hash) || peers[0] || sections[0];
    for (const link of links) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  let pending = false;
  window.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; markLocation(); });
  }, {passive: true});
  window.addEventListener('hashchange', markLocation);
  const target = sections.find(section => '#' + section.id === location.hash);
  if (target) target.scrollIntoView();
  markLocation();
})();

const exampleDialog = document.querySelector('#example-dialog');
document.querySelector('#show-dialog').onclick = () => {
  exampleDialog.returnValue = '';
  showDialog(exampleDialog);
};
exampleDialog.addEventListener('close', () => {
  if (exampleDialog.returnValue === 'save') showNotice('示例备注已保存');
});
const favorite = document.querySelector('#favorite');
favorite.onclick = () => {
  const selected = favorite.getAttribute('aria-pressed') === 'false';
  favorite.setAttribute('aria-pressed', String(selected));
};

const volume = document.querySelector('#volume');
volume.oninput = () => {
  const percentage = volume.value + '%';
  volume.style.setProperty('--fill', percentage);
  document.querySelector('#volume-value').value = percentage;
};

const tabs = [...document.querySelectorAll('[role=tab]:enabled')];
function updateTabIndicator() {
  const selected = tabs.find(tab => tab.getAttribute('aria-selected') === 'true');
  const tablist = selected.closest('[role=tablist]');
  tablist.style.setProperty('--tab-x', selected.offsetLeft + 'px');
  tablist.style.setProperty('--tab-y', selected.offsetTop + 'px');
  tablist.style.setProperty('--tab-width', selected.offsetWidth + 'px');
  tablist.style.setProperty('--tab-height', selected.offsetHeight + 'px');
}
function selectTab(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
  updateTabIndicator();
}
updateTabIndicator();
const tabResizeObserver = new ResizeObserver(updateTabIndicator);
tabResizeObserver.observe(tabs[0].closest('[role=tablist]'));
tabs.forEach(tab => tabResizeObserver.observe(tab));
for (const tab of tabs) {
  tab.onclick = () => selectTab(tab);
  tab.onkeydown = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1) : tabs[(tabs.indexOf(tab) + direction + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  };
}

const notice = document.querySelector('#notice');
let noticeTimer;
function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(hideNotice, 3000);
}
function hideNotice() {
  notice.classList.remove('visible');
  noticeTimer = setTimeout(() => { notice.textContent = ''; }, 180);
}
document.querySelector('#show-notice').onclick = () => showNotice('备注已保存');
notice.addEventListener('pointerenter', () => clearTimeout(noticeTimer));
notice.addEventListener('pointerleave', () => {
  noticeTimer = setTimeout(hideNotice, 3000);
});
const detailPicker = document.querySelector('#detail-picker');
const detailSummary = detailPicker.querySelector('summary');
const options = detailPicker.querySelectorAll('button');
for (const option of options) {
  option.onclick = () => {
    for (const button of options) button.setAttribute('aria-pressed', String(button === option));
    detailSummary.querySelector('span').textContent = option.textContent;
    detailSummary.setAttribute('aria-label', '内容详略：' + option.textContent);
    detailPicker.open = false;
    detailSummary.focus();
  };
}

const datePicker = document.querySelector('#date-picker');
const dateSummary = datePicker.querySelector('summary');
const calendar = document.querySelector('#calendar');
const today = new Date();
today.setHours(0, 0, 0, 0);
let focusedDate = new Date(today);
const month = new Date();
month.setHours(0, 0, 0, 0);
month.setDate(1);
const dateFormat = new Intl.DateTimeFormat('zh-CN', {dateStyle: 'long'});
const monthFormat = new Intl.DateTimeFormat('zh-CN', {year: 'numeric', month: 'long'});
let selectedDate;

function renderCalendar(restoreFocus = false) {
  document.querySelector('#calendar-month').textContent = monthFormat.format(month);
  calendar.replaceChildren();
  for (const weekday of '日一二三四五六') {
    const label = document.createElement('span');
    label.textContent = weekday;
    calendar.append(label);
  }
  for (let index = 0; index < month.getDay(); index++) calendar.append(document.createElement('span'));
  const lastDay = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  for (let day = 1; day <= lastDay; day++) {
    const date = new Date(month);
    date.setDate(day);
    const formatted = dateFormat.format(date);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = day;
    button.setAttribute('aria-label', formatted);
    button.setAttribute('aria-pressed', String(selectedDate === formatted));
    if (date.getTime() === today.getTime()) button.setAttribute('aria-current', 'date');
    button.tabIndex = day === focusedDate.getDate() ? 0 : -1;
    button.addEventListener('focus', () => {
      focusedDate = new Date(date);
      for (const other of calendar.querySelectorAll('button')) other.tabIndex = other === button ? 0 : -1;
    });
    button.onkeydown = event => {
      const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -date.getDay(), End: 6 - date.getDay() };
      if (!(event.key in offsets)) return;
      event.preventDefault();
      focusedDate = new Date(date);
      focusedDate.setDate(date.getDate() + offsets[event.key]);
      month.setFullYear(focusedDate.getFullYear(), focusedDate.getMonth(), 1);
      renderCalendar(true);
    };
    button.onclick = () => {
      selectedDate = formatted;
      dateSummary.textContent = formatted;
      datePicker.open = false;
      dateSummary.focus();
      renderCalendar();
    };
    calendar.append(button);
  }
  if (restoreFocus) calendar.querySelector('button[tabindex="0"]')?.focus();
  if (datePicker.open) positionPicker(datePicker);
}
function changeMonth(offset) {
  month.setMonth(month.getMonth() + offset);
  const day = Math.min(focusedDate.getDate(), new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate());
  focusedDate = new Date(month.getFullYear(), month.getMonth(), day);
  renderCalendar();
}
document.querySelector('#previous-month').onclick = () => changeMonth(-1);
document.querySelector('#next-month').onclick = () => changeMonth(1);
renderCalendar();

const pickers = [...document.querySelectorAll('details.picker')];
function positionPicker(picker) {
  const panel = picker.querySelector('.picker-panel');
  const trigger = picker.querySelector('summary').getBoundingClientRect();
  const viewport = window.visualViewport;
  const viewportTop = viewport?.offsetTop ?? 0;
  const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
  const below = Math.max(0, viewportBottom - trigger.bottom - 14);
  const above = Math.max(0, trigger.top - viewportTop - 14);
  panel.style.removeProperty('--picker-max-height');
  const opensUp = panel.offsetHeight > below && above > below;
  picker.classList.toggle('opens-up', opensUp);
  panel.style.setProperty('--picker-max-height', `${opensUp ? above : below}px`);
}
let pickerPositionFrame;
function schedulePickerPosition() {
  cancelAnimationFrame(pickerPositionFrame);
  pickerPositionFrame = requestAnimationFrame(() => {
    for (const picker of pickers) if (picker.open) positionPicker(picker);
  });
}
window.addEventListener('resize', schedulePickerPosition);
window.addEventListener('scroll', schedulePickerPosition, { passive: true });
window.visualViewport?.addEventListener('resize', schedulePickerPosition);
window.visualViewport?.addEventListener('scroll', schedulePickerPosition);
document.addEventListener('click', event => {
  for (const picker of pickers) {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  }
});
for (const picker of pickers) {
  picker.querySelector('summary').addEventListener('click', () => {
    // 在浏览器展开 details 之前确定方向，让入场首帧贴着触发控件。
    if (!picker.open) positionPicker(picker);
  });
  picker.addEventListener('toggle', () => {
    if (picker.open) {
      for (const other of pickers) if (other !== picker) other.open = false;
      positionPicker(picker);
    }
  });
  picker.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !picker.open) return;
    picker.open = false;
    picker.querySelector('summary').focus();
  });
}

for (const button of document.querySelectorAll('[data-feedback]')) {
  button.onclick = () => showNotice(button.dataset.feedback);
}

const message = document.querySelector('#message-input');
message.oninput = () => {
  message.style.height = 'auto';
  message.style.height = (message.scrollHeight + message.offsetHeight - message.clientHeight) + 'px';
};

const search = document.querySelector('#search-input');
const results = [...document.querySelectorAll('#search-results li')];
search.oninput = () => {
  const query = search.value.trim();
  for (const result of results) result.hidden = !result.textContent.includes(query);
  document.querySelector('#empty-results').hidden = results.some(result => !result.hidden);
};

const density = document.querySelector('#table-density');
density.onchange = () => document.querySelector('.sample-table').classList.toggle('compact', density.checked);

const progress = document.querySelector('#learning-progress');
const advance = document.querySelector('#advance-progress');
advance.onclick = () => {
  progress.value = progress.value === progress.max ? 0 : Math.min(progress.value + 10, progress.max);
  document.querySelector('#progress-value').value = progress.value + '%';
  advance.textContent = progress.value === progress.max ? '重新开始' : '推进一步';
};

for (const trigger of document.querySelectorAll('[data-dialog]')) {
  trigger.onclick = () => showDialog(document.getElementById(trigger.dataset.dialog));
}

const removeItem = document.querySelector('#remove-item');
const countOutput = document.querySelector('#item-count');
let itemCount = 0;
function changeCount(delta) {
  itemCount += delta;
  countOutput.value = itemCount + ' 个条目';
  removeItem.disabled = itemCount === 0;
}
document.querySelector('#add-item').onclick = () => changeCount(1);
removeItem.onclick = () => changeCount(-1);

const titleField = document.querySelector('#title-input');
const titleStatus = document.querySelector('#title-status');
document.querySelector('#title-form').onsubmit = event => {
  event.preventDefault();
  if (!titleField.value.trim()) {
    titleField.setAttribute('aria-invalid', 'true');
    titleStatus.textContent = '请输入资料标题。';
    titleField.focus();
    return;
  }
  titleField.removeAttribute('aria-invalid');
  titleStatus.textContent = '已保存「' + titleField.value.trim() + '」。';
};
titleField.oninput = () => {
  titleField.removeAttribute('aria-invalid');
  titleStatus.textContent = '';
};
