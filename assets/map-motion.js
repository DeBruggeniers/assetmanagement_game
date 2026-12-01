(() => {
  'use strict';

  const app = document.getElementById('app');
  if (!app) return;

  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const mapWidth = 1672;
  const mapHeight = 941;
  const startTime = performance.now();

  function drawBirds(ctx, seconds) {
    const time = (seconds + 47) % 67;
    if (time > 19) return;
    const progress = time / 19;
    ctx.save();
    ctx.globalAlpha = Math.min(0.72, progress * 6, (1 - progress) * 6);
    ctx.strokeStyle = '#243b50';
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    for (const [index, offset] of [[0, 0], [1, 24], [2, 47]]) {
      const x = 310 + 1050 * progress - offset;
      const y = 54 - 15 * Math.sin(progress * Math.PI) + (index % 2 ? -7 : index * 5);
      const flap = 1.8 * Math.sin(time * 7 + index);
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 2 - flap);
      ctx.quadraticCurveTo(x - 2.8, y - 3, x, y + 1);
      ctx.quadraticCurveTo(x + 2.8, y - 3, x + 6, y - 2 - flap);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Coordinates in the original map, before the responsive centre crop.
  const turbines = [
    {x:1324, y:80, tips:[[-9,-42],[-30,30],[37,13]], period:23},
    {x:1439, y:87, tips:[[13,-41],[-35,24],[25,31]], period:26},
    {x:1525, y:83, tips:[[-15,-33],[-21,34],[30,6]], period:21},
  ];

  function restoreBackground(image) {
    // Repair only the baked-in blades. Sample the same row to preserve
    // the horizon and the horizontal bands of fields behind each turbine.
    const patch = document.createElement('canvas');
    patch.width = 300;
    patch.height = 115;
    const g = patch.getContext('2d');
    g.drawImage(image, 1270, 15, 300, 115, 0, 0, 300, 115);
    const original = g.getImageData(0, 0, 300, 115);
    g.clearRect(0, 0, 300, 115);
    g.lineCap = 'round';
    g.lineWidth = 7;
    for (const {x, y, tips} of turbines) {
      for (const [dx, dy] of tips) {
        g.beginPath();
        g.moveTo(x - 1270, y - 15);
        g.lineTo(x - 1270 + dx, y - 15 + dy);
        g.stroke();
      }
    }
    const mask = g.getImageData(0, 0, 300, 115);
    for (let y = 0; y < 115; y++) {
      for (let x = 1; x < 299; x++) {
        const pos = (y * 300 + x) * 4;
        if (!mask.data[pos + 3]) continue;
        let left = pos - 4;
        let right = pos + 4;
        while (mask.data[left + 3]) left -= 4;
        while (mask.data[right + 3]) right += 4;
        const t = (pos - left) / (right - left);
        for (let channel = 0; channel < 3; channel++) {
          mask.data[pos + channel] = original.data[left + channel] * (1 - t)
            + original.data[right + channel] * t;
        }
      }
    }
    g.putImageData(mask, 0, 0);
    return patch;
  }

  function drawTurbines(ctx, patch, seconds) {
    ctx.drawImage(patch, 1270, 15);
    for (const {x, y, tips, period} of turbines) {
      ctx.save();
      ctx.translate(x, y);
      const radius = Math.hypot(...tips[0]);
      const phase = Math.atan2(tips[0][1], tips[0][0]);
      ctx.rotate(phase + seconds * 2 * Math.PI / period);
      for (let blade = 0; blade < 3; blade++) {
        ctx.fillStyle = '#f1f5f5';
        ctx.beginPath();
        ctx.moveTo(0, -1);
        ctx.lineTo(radius * 0.25, -2.4);
        ctx.lineTo(radius, 0);
        ctx.lineTo(radius * 0.20, 1.4);
        ctx.closePath();
        ctx.fill();
        ctx.rotate(2 * Math.PI / 3);
      }
      ctx.fillStyle = '#c4ced0';
      ctx.beginPath();
      ctx.arc(0, 0, 2.4, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }
  }

  // Trace the surf below the marina in original image coordinates.
  const shoreline = [[0,417],[30,407],[58,398],[95,383],[125,369],
    [150,357],[168,344],[179,331],[185,320]];

  function drawSurf(ctx, seconds) {
    ctx.save();
    ctx.lineCap = 'round';
    // The lighthouse and its railing stand in front of the breaking waves.
    ctx.beginPath();
    ctx.rect(0, 300, 195, 125);
    ctx.rect(66, 327, 31, 98);
    ctx.clip('evenodd');
    for (let band = 0; band < 3; band++) {
      const cycle = seconds / 9 + band / 3;
      const phase = cycle % 1;
      const fade = Math.sin(Math.PI * phase) ** 2;
      const distance = 18 * (1 - phase) + 2;
      for (let i = 1; i < shoreline.length; i++) {
        const [ax, ay] = shoreline[i - 1];
        const [bx, by] = shoreline[i];
        ctx.beginPath();
        for (let step = 0; step <= 16; step++) {
          const t = step / 16;
          const x = ax + (bx - ax) * t;
          const ripple = Math.sin(x * 0.16 + cycle * 2 * Math.PI);
          const y = ay + (by - ay) * t - distance + ripple * 0.8;
          if (!step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const patchiness = 0.65 + 0.35 * Math.sin(i * 1.9 + cycle * 2 * Math.PI);
        ctx.strokeStyle = 'rgba(241,253,255,' + (0.64 * fade * patchiness) + ')';
        ctx.lineWidth = 0.9 + phase * 1.5;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawBeacon(ctx, seconds) {
    const angle = seconds * 2 * Math.PI / 12;
    const alpha = Math.max(0, Math.cos(angle)) ** 5;
    if (alpha < 0.01) return;
    ctx.save();
    ctx.translate(81, 348);
    const reach = Math.sin(angle) * 210;
    const gradient = ctx.createLinearGradient(0, 0, reach || 0.01, 12);
    gradient.addColorStop(0, 'rgba(255,248,196,0.86)');
    gradient.addColorStop(1, 'rgba(255,248,196,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(reach, 0);
    ctx.lineTo(reach, 24);
    ctx.lineTo(0, 2);
    ctx.fill();
    const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, 9);
    glow.addColorStop(0, '#fffbd9');
    glow.addColorStop(1, 'rgba(255,238,167,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-9, -9, 18, 18);
    ctx.restore();
  }

  let currentMap;
  let dispose = () => {};

  function addMotion(map) {
    const image = map.querySelector(':scope > img');
    if (!image) return () => {};
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};

    Object.assign(canvas.style, {
      position:'absolute',
      inset:'0',
      width:'100%',
      height:'100%',
      pointerEvents:'none',
    });
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'map-motion';
    image.after(canvas);

    let background;
    let frame = 0;
    let inView = false;
    let lastFrame = -Infinity;
    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;

    function paint(timestamp) {
      frame = 0;
      if (!inView || document.hidden || motionPreference.matches) return;
      if (timestamp - lastFrame >= 1000 / 30) {
        lastFrame = timestamp;
        const time = (timestamp - startTime) / 1000;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
        if (image.complete && image.naturalWidth === mapWidth) {
          background ||= restoreBackground(image);
          drawTurbines(ctx, background, time);
          drawSurf(ctx, time);
          drawBeacon(ctx, time);
        }
        drawBirds(ctx, time);
      }
      frame = requestAnimationFrame(paint);
    }

    function update() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (motionPreference.matches) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      if (inView && !document.hidden && !motionPreference.matches) frame = requestAnimationFrame(paint);
    }

    function resize() {
      const {width, height} = image.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      // Match the centre crop of the map's object-fit: cover image.
      scale = Math.max(width / mapWidth, height / mapHeight) * pixelRatio;
      offsetX = (canvas.width - mapWidth * scale) / 2;
      offsetY = (canvas.height - mapHeight * scale) / 2;
    }

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    sizeObserver.observe(image);
    visibilityObserver.observe(map);
    document.addEventListener('visibilitychange', update);
    motionPreference.addEventListener('change', update);
    resize();

    return () => {
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', update);
      motionPreference.removeEventListener('change', update);
      if (frame) cancelAnimationFrame(frame);
    };
  }

  const cameraStyle=document.createElement('style');
  cameraStyle.textContent=`
.event-reading{container-type:inline-size}
.event-camera{position:relative;overflow:hidden;border-radius:9px 9px 0 0;aspect-ratio:2.4}
.board-team .event-camera .world-image{
 position:absolute;width:100%;height:auto;aspect-ratio:16/9;border-radius:0;
 left:0;top:clamp(calc(100% - 56.25cqw),calc(50% - 56.25cqw * var(--event-y)),0px)
}
@media(min-width:921px){
 .board-team .team-main-row.event-reading{
  grid-template-columns:minmax(0,3fr) minmax(0,7fr);
  --plan-width:min(226.496cqw,calc(333.333cqw - 320px))
 }
 .event-reading .focus-map{align-self:stretch;display:flex;min-height:0}
 .event-reading .focus-map .world{display:flex;flex-direction:column;flex:1;min-width:0}
 .event-reading .event-camera{flex:1;min-height:210px;container-type:size;aspect-ratio:auto}
 .board-team .event-reading .event-camera .world-image{
  --scene-width:max(var(--plan-width),calc(100cqh * 16 / 9));
  width:var(--scene-width);height:calc(var(--scene-width) * .5625);
  left:clamp(calc(100% - var(--scene-width)),calc(50% - var(--scene-width) * var(--event-x)),0px);
  top:clamp(calc(100% - var(--scene-width) * .5625),calc(50% - var(--scene-width) * .5625 * var(--event-y)),0px)
 }
 .board-team .event-reading .task-pane-content{padding-inline:clamp(8px,2vw,32px)}
 .board-team .event-reading .task-pane-content>*{max-width:84ch;width:100%;margin-inline:auto;box-sizing:border-box}

}
@media(min-width:921px){
 .board-team .team-main-row:has(.plan-content .focused-projects){grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}
}
.board-team .plan-content:has(.focused-projects){display:flex;flex-direction:column;gap:6px}
.board-team .plan-content:has(.focused-projects)>*{flex:none;margin-block:0}
.board-team .plan-content:has(.focused-projects) .compact-intro :is(h2,p){display:inline;margin:0}
.board-team .plan-content:has(.focused-projects) .compact-intro h2{margin-right:.5em}
.board-team .plan-content:has(.focused-projects) .compact-budget{display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px 8px;padding:4px 8px}
.board-team .plan-content .focused-projects{display:grid;gap:5px}
.board-team .plan-content .project-choice{padding:6px 8px!important}
.board-team .plan-content .project-choice>span{gap:2px}
.board-team .focus-action:has([data-taskkey$="-PLAN"]){--task-font-size:14px;--task-line-height:1.25}
.board-team [data-taskkey$="-PLAN"] .path-list{display:flex;flex-direction:column;gap:6px;min-height:auto;flex:none;padding:3px}
.board-team [data-taskkey$="-PLAN"] .path-row{flex:none;height:auto;min-height:32px;padding-block:4px}
.board-team [data-taskkey$="-PLAN"] .path-row>span{display:flex;flex:1;align-items:baseline;justify-content:space-between;gap:2px 10px;flex-wrap:wrap}
.board-team [data-taskkey$="-PLAN"] .path-row small{white-space:normal;overflow:visible}
.board-team .focus-action,
.board-team .focus-action :where(*):not(svg,svg *){
 font-family:Inter,Arial,Helvetica,sans-serif!important;
 font-size:var(--task-font-size,16px)!important;
 line-height:var(--task-line-height,1.4)!important;
}
@media(min-width:921px) and (max-width:1200px){.board-team .team-main-row.event-reading{--plan-width:min(216.374cqw,calc(333.333cqw - 300px))}}
`;
  document.head.append(cameraStyle);

  function updateEventCamera(map) {
    const marker = map?.querySelector('.pin.board-active');
    const row = map?.closest('.board-team .team-main-row');
    if (!marker || !row) return;

    const viewport = document.createElement('div');
    viewport.className = 'event-camera';
    viewport.style.setProperty('--event-x', parseFloat(marker.style.left) / 100);
    viewport.style.setProperty('--event-y', parseFloat(marker.style.top) / 100);
    map.before(viewport);
    viewport.append(map);
    row.classList.add('event-reading');
    window.dispatchEvent(new Event('resize'));
  }

  function sync() {
    const map = app.querySelector('.world-image');
    if (map === currentMap) return;
    dispose();
    currentMap = map;
    updateEventCamera(map);
    dispose = map ? addMotion(map) : () => {};
  }

  new MutationObserver(sync).observe(app, {childList:true});
  sync();
})();
