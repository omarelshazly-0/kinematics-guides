'use strict';

const configs = {
  '2': {
    2: { link: 'AB', start: 'A', origin: 'o / a', angle: 45, x: 88, y: 92, dx: 60, dy: -60,
      steps: ['خلي ضلع الأرسطو الطويل موازي للينك AB. البداية عند A.', 'سنّد المسطرة على ضلع الأرسطو العمودي وامسكها ثابتة.', 'زحلق الأرسطو من غير ما تلفه لحد ما الضلع العمودي يعدّي على o / a، وبعدها مد الخط في الناحيتين عشان نجيب b.'] },
  },
  '3': {
    2: { link: 'AB', start: 'A', origin: 'a', angle: -12, x: 120, y: 48, dx: 14, dy: 67,
      steps: ['في رسم الميكانيزم خلي ضلع الأرسطو الطويل موازي لـAB، من A ناحية B.', 'سنّد المسطرة على ضلع الأرسطو العمودي على AB وامسكها مكانها.', 'زحلق الأرسطو لحد ما الضلع العمودي يعدّي على a. مد الخط في الناحيتين عشان يحدد اتجاه vB/A.'] },
    3: { link: 'P2B', start: 'B', origin: 'o / p2', angle: -110, x: 118, y: 122, dx: 62, dy: -23,
      steps: ['في الميكانيزم خلي ضلع الأرسطو موازيًا لـP2B، من P2 ناحية B.', 'سنّد المسطرة على ضلع الأرسطو العمودي وامسكها مكانها.', 'زحلق الأرسطو لحد ما الضلع العمودي يعدّي على o / p2. مد الخط عشان يقطع الخط اللي طالع من a.'] },
  },
  '4': {
    2: { link: 'AB', start: 'A', origin: 'a', angle: 180, x: 117, y: 116, dx: 0, dy: -65,
      steps: ['خلي ضلع الأرسطو الطويل موازي لذراع AB في رسم الميكانيزم.', 'سنّد المسطرة على الضلع العمودي على AB وامسكها ثابتة.', 'زحلق الأرسطو رأسيًا لحد ما الضلع العمودي يعدّي على a. مد الخط عشان يحدد اتجاه vB/A.'] },
      5: { link: 'CD', start: 'C', origin: 'c', angle: 10, x: 112, y: 90, dx: -12, dy: 66,
      steps: ['في رسم الميكانيزم خلي ضلع الأرسطو موازيًا لـCD.', 'سنّد المسطرة على ضلع الأرسطو العمودي على CD وامسكها ثابتة.', 'زحلق الأرسطو لحد ما الضلع العمودي يعدّي على c. مد الخط عشان يقطع خط سرعة السلايدر D.'] },
  },
};

const styles = document.createElement('style');
styles.textContent = String.raw`
.demo-launch{display:block;margin-top:10px;border-color:#86a89b;background:#e7f3ed;color:#25483e}
.aristo-tour{width:min(520px,calc(100% - 24px));max-height:calc(100dvh - 24px);padding:16px;border:1px solid #d8e5df;border-radius:16px;background:white;color:#233e35;font-family:var(--site-font)}
.aristo-tour::backdrop{background:#172b29b3}
.aristo-head,.aristo-controls{display:flex;align-items:center;justify-content:space-between;gap:10px}
.aristo-head h2{margin:0;font-size:clamp(17px,5vw,22px)}
.aristo-tour .chip{min-height:42px;padding:6px 12px}
.aristo-board{position:relative;container-type:inline-size;aspect-ratio:320/174;margin-top:12px;overflow:hidden;border:1px solid #dbe7e1;border-radius:10px;background:linear-gradient(#62877921 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,#62877921 1px,transparent 1px) 0 0/18px 18px,#f9fcfa}
.aristo-ruler,.aristo-link,.aristo-square,.aristo-normal,.aristo-point{position:absolute}
.aristo-ruler{left:calc((var(--px) - 44)*.3125cqw);top:calc(var(--py)*.3125cqw);width:80%;height:calc(6*.3125cqw);transform:rotate(var(--normal-angle));transform-origin:13.75cqw 50%;border:1px solid #9d7136;border-radius:0 2px 2px 3px;background:repeating-linear-gradient(90deg,#8c642c 0 1px,transparent 1px 9px) 4px 0/100% 4px no-repeat,#f3d7a2}
.aristo-link{left:calc(var(--px)*.3125cqw);top:calc(var(--py)*.3125cqw);width:calc(64*.3125cqw);height:3px;transform:translateY(-50%) rotate(var(--link-angle));transform-origin:left center;border-radius:3px;background:#36548b}
.aristo-square{left:calc(var(--px)*.3125cqw);top:calc(var(--py)*.3125cqw);width:calc(100*.3125cqw);height:calc(81*.3125cqw);transform:rotate(var(--square-angle));transform-origin:0 0;clip-path:polygon(0 0,100% 0,0 100%);background:#bde9d9;transition:translate .7s ease-in-out}
.aristo-board[data-step="3"] .aristo-square{translate:calc(var(--dx)*.3125cqw) calc(var(--dy)*.3125cqw)}
.aristo-normal{left:calc(var(--line-x)*.3125cqw);top:calc(var(--line-y)*.3125cqw);width:calc(140*.3125cqw);height:3px;transform:translateY(-50%) rotate(var(--normal-angle));transform-origin:left center;opacity:0;background:repeating-linear-gradient(90deg,#af452c 0 8px,transparent 8px 13px);transition:opacity .16s ease-in}
.aristo-board[data-step="3"] .aristo-normal{opacity:1}
.aristo-point{display:grid;place-items:center;width:24px;height:24px;transform:translate(-50%,-60%);border:1px solid #d7e3dc;border-radius:5px;background:#f9fcfae6;font:700 13px var(--site-font)}
.aristo-start{left:calc(var(--px)*.3125cqw);top:calc(var(--py)*.3125cqw);color:#36548b}
.aristo-origin{left:calc((var(--px) + var(--dx))*.3125cqw);top:calc((var(--py) + var(--dy))*.3125cqw);color:#af452c}
.aristo-copy{min-height:106px;margin:12px 0 14px}.aristo-copy h3,.aristo-copy p{margin:0;line-height:1.65}.aristo-copy h3{font-size:1.03rem}.aristo-copy p{margin-top:4px}
.aristo-controls .demo-primary{border-color:#25483e;background:#25483e;color:white}.aristo-controls button:disabled{opacity:.45;cursor:default}
@media(max-width:420px){.aristo-copy{min-height:140px}}@media(prefers-reduced-motion:reduce){.aristo-square{transition:none}}
`;
document.head.append(styles);

function openDemo(config, opener) {
  const dialog = document.createElement('dialog');
  dialog.className = 'aristo-tour';
  const board = document.createElement('div');
  board.className = 'aristo-board';
  board.dataset.step = '1';
  board.setAttribute('aria-hidden', 'true');
  board.innerHTML = '<span class="aristo-ruler"></span><span class="aristo-link"></span><span class="aristo-square"></span><span class="aristo-normal"></span><span class="aristo-point aristo-start"></span><span class="aristo-point aristo-origin"></span>';
  const heading = document.createElement('h2');
  heading.textContent = 'ننقل اتجاه الحركة إزاي؟';
  const close = document.createElement('button');
  close.className = 'chip'; close.type = 'button'; close.textContent = 'اقفل';
  const header = document.createElement('div'); header.className = 'aristo-head'; header.append(heading, close);
  const text = document.createElement('div'); text.className = 'aristo-copy'; text.setAttribute('aria-live', 'polite');
  const stepHeading = document.createElement('h3'); const description = document.createElement('p'); text.append(stepHeading, description);
  const back = document.createElement('button'); back.className = 'chip'; back.type = 'button'; back.textContent = 'اللي فات →';
  const next = document.createElement('button'); next.className = 'chip demo-primary'; next.type = 'button';
  const controls = document.createElement('div'); controls.className = 'aristo-controls'; controls.append(back, next);
  dialog.append(header, board, text, controls); document.body.append(dialog);
  const angle = config.angle;
  const normalAngle = (angle + 90) * Math.PI / 180;
  const lineStartX = config.x + config.dx - 70 * Math.cos(normalAngle);
  const lineStartY = config.y + config.dy - 70 * Math.sin(normalAngle);
  for (const [key, value] of Object.entries({ '--px': config.x, '--py': config.y, '--dx': config.dx, '--dy': config.dy, '--line-x': lineStartX, '--line-y': lineStartY, '--link-angle': angle + 'deg', '--square-angle': angle - 90 + 'deg', '--normal-angle': angle + 90 + 'deg' })) board.style.setProperty(key, value);
  board.querySelector('.aristo-start').textContent = config.start; board.querySelector('.aristo-origin').textContent = config.origin;
  let current = 0;
  function showStep(step) {
    current = (step + config.steps.length) % config.steps.length;
    board.dataset.step = String(current + 1);
    stepHeading.textContent = 'الخطوة ' + (current + 1) + ' من ' + config.steps.length;
    description.textContent = config.steps[current];
    back.disabled = current === 0;
    next.textContent = current === config.steps.length - 1 ? 'ورّيني الخط كامل ↻' : 'كمّل ←';
  }
  close.addEventListener('click', () => dialog.close());
  back.addEventListener('click', () => showStep(current - 1));
  next.addEventListener('click', () => showStep(current + 1));
  dialog.addEventListener('close', () => { dialog.remove(); opener.focus(); }, { once: true });
  showStep(0); dialog.showModal();
}

function addAristoForStep(container, stepIndex, page, openerText = 'ورّيني حركة الأرسطو') {
  const config = configs[page]?.[stepIndex];
  if (!config) return;
  const button = document.createElement('button');
  button.className = 'chip demo-launch'; button.type = 'button'; button.textContent = openerText;
  button.addEventListener('click', () => openDemo(config, button)); container.append(button);
}

window.addAristoForStep = addAristoForStep;
