import { DEFAULT_DURATIONS } from '../config.js';
import { icon as i } from '../icons.js';
import { brand } from '../shell.js';
import '../styles/guide.css';

const listeners = {
  general: {
    label: '朋友',
    icon: 'messages',
    tip: '从朋友熟悉的事讲起。',
    example: '就像你把练习册的答案全背熟了，一换题就不会做。模型也可能只记住了绿纸，没学会认圆规。',
  },
  research: {
    label: '组会导师',
    icon: 'cap',
    tip: '分清观察和猜测，再说你打算怎么验证。',
    example: '换成白纸后，识别准确率下降了。我们怀疑模型依赖背景色，下一步想固定光照，只换纸的颜色来验证。',
  },
  work: {
    label: '项目负责人',
    icon: 'case',
    tip: '先给建议，再说需要对方做什么决定。',
    example: '我建议先别推广。模型换个背景就容易出错，能不能把明天的演示改成一次不同背景下的测试？',
  },
};

function vision() {
  return `<main class="vision-copy">
    <p class="guide-label">Ouillon Works · 我们的理念</p>
    <h1 tabindex="-1">好好生活，<br><span>是一种值得学习的能力。</span></h1>
    <p>我们希望用 AI 帮助更多人拥有这种能力，过得更幸福。</p>
    <p>想给朋友讲个新发现，或在组会上说清自己卡在哪一步？在言知，你可以先讲一遍，听听哪里还想改。</p>
    <div class="actions">
      <button class="btn" id="show-guide">看看怎么练 ${i('next', 19)}</button>
      <button class="link" id="setup">设置训练偏好</button>
    </div>
    <small class="guide-local">${i('lock', 14)} 无需登录，练习记录保存在本机</small>
  </main>`;
}

function walkthrough(durations) {
  const stages = [
    ['book', '学习', durations.learn, '在首页点「开始训练」，读一张知识卡，挑一个你能讲明白的例子。'],
    ['pen', '构思', durations.think, '合上材料，想想要讲给谁听。在笔记里写下第一句话。'],
    ['mic', '表达', durations.record, '点「开始录音」，用自己的话讲一遍。不方便开口就选「改用文字」。'],
    ['repeat', '复盘', null, '回听录音或重读文字，挑一句想改的话。保存复盘后，点「再练一次」。'],
  ];
  return `<main class="guide-content">
    <p class="guide-label">使用引导</p>
    <h1 tabindex="-1">同一件事，换个人怎么讲？</h1>
    <div class="guide-columns">
      <section class="guide-example">
        <div class="guide-scenario">
          <h2>过拟合 <span lang="en">Overfitting</span></h2>
          <p>教模型认圆规时，照片里的圆规都放在绿纸上。换成白纸，模型就常常认不出来了。</p>
        </div>
        <h3 id="choose-listener">选一位听众，试着说一句</h3>
        <div class="guide-listeners" role="group" aria-labelledby="choose-listener">
          ${Object.entries(listeners).map(([key, person]) => `<button type="button" data-listener="${key}" aria-pressed="${key === 'general'}">${i(person.icon, 17)}${person.label}</button>`).join('')}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p id="guide-tip"></p>
          <blockquote id="example"></blockquote>
        </div>
      </section>
      <section class="guide-steps">
        <h2>正式练习怎么做？</h2>
        <ol>${stages.map(([icon, name, seconds, description]) => `<li>
          <span>${i(icon, 20)}</span>
          <div><h3>${name}${seconds ? `<small>${seconds / 60} 分钟</small>` : ''}</h3><p>${description}</p></div>
        </li>`).join('')}</ol>
      </section>
    </div>
    <footer>
      <button class="link" id="back-vision">${i('back', 17)} 我们的理念</button>
      <button class="btn" id="setup">设置训练偏好 ${i('next', 18)}</button>
    </footer>
  </main>`;
}

export function showGuide(root, { onSetup, onExit, prefs, startAtExample = false }) {
  const get = (selector) => root.querySelector(selector);
  function draw(example) {
    root.innerHTML = `<div class="intro ${example ? 'walkthrough' : 'vision'}">
      <header>${brand}<button class="link" id="skip">${prefs ? '返回今日训练' : '跳过引导'} ${i('next', 17)}</button></header>
      ${example ? walkthrough(prefs?.durations || DEFAULT_DURATIONS) : vision()}
    </div>`;
    get('#skip').onclick = onExit;
    get('#setup').onclick = onSetup;
    get('.brand').onclick = (event) => {
      event.preventDefault();
      draw(false);
    };
    if (example) {
      get('#back-vision').onclick = () => draw(false);
      const buttons = root.querySelectorAll('[data-listener]');
      function select(button) {
        const person = listeners[button.dataset.listener];
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        get('#guide-tip').textContent = person.tip;
        get('#example').textContent = `“${person.example}”`;
      }
      for (const button of buttons) button.onclick = () => select(button);
      select(buttons[0]);
    } else get('#show-guide').onclick = () => draw(true);
    get('h1').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  draw(startAtExample);
}
