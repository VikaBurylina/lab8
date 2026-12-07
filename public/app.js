const form = document.querySelector('#form');
const input = document.querySelector('#title');
const status = document.querySelector('#status');
const list = document.querySelector('#projects');

async function api(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

const json = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});

async function render() {
  const projects = await api('/api/projects');
  list.replaceChildren();
  for (const project of projects) {
    const li = document.createElement('li');
    li.textContent = project.title + (project.done ? ' — виконано' : '');
    if (!project.done) {
      const btn = document.createElement('button');
      btn.textContent = 'Завершити ' + project.title;
      btn.onclick = async () => {
        try {
          await api('/api/projects/' + project.id, json('PATCH', { done: true }));
          await render();
        } catch { status.textContent = 'Помилка завершення'; }
      };
      li.append(' ', btn);
    }
    list.append(li);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  try {
    await api('/api/projects', json('POST', { title: input.value }));
    input.value = '';
    await render();
    status.textContent = 'Проєкт додано';
  } catch (error) {
    status.textContent = error.message === '400'
      ? 'Некоректна назва' : 'Помилка сервера';
  }
});

render().catch(() => { status.textContent = 'Помилка завантаження'; });
