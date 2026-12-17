import './styles/main.css';
import { read } from './shell.js';
import { showGuide } from './views/guide.js';

const app = document.querySelector('#app');
const loading = document.querySelector('#loading');
const saved = read('prefs', null);
// The introduction is usable while the exercise library loads in the background.
const training = import('./main.js').catch(() => null);
async function openTraining(skipSetup) {
  app.replaceChildren(loading);
  const core = await training;
  if (!core) {
    loading.querySelector('p').textContent = '训练内容没能加载，请检查网络后重试。';
    return;
  }
  core.mount(saved, skipSetup);
}
if (saved) openTraining(false);
else showGuide(app, { onSetup: () => openTraining(false), onExit: () => openTraining(true) });
