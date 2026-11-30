window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  const target = object('5nBCvwlPzvG');
if (target && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  target.animate(
    [{ scale: '1', transformOrigin: '57% 44%' },
     { scale: '1.065', transformOrigin: '57% 44%' }],
    { duration: 1600, easing: 'ease-in-out', fill: 'forwards' }
  );
}
}

window.Script2 = function()
{
  const target = object('68Cp30IDYC9');
if (target && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  target.animate(
    [{ scale: '1', transformOrigin: '76% 48%' },
     { scale: '1.045', transformOrigin: '76% 48%' }],
    { duration: 2700, easing: 'ease-in-out', fill: 'forwards' }
  );
}
}

window.Script3 = function()
{
  const target = object('6pFSmBqqGK6');
const peakScale = (61 + 55 * 0.2) / 61;
const frames = [1, peakScale, 1].map(scale => ({
  scale: String(scale),
  easing: 'ease-in-out'
}));
target.animate(frames, {
  duration: 2400,
  delay: 650,
  iterations: Infinity
});
}

window.Script4 = function()
{
  const target = object('5qLNumfkgfX');
const peakScale = 1.2;
const frames = [1, peakScale, 1].map(scale => ({
  scale: String(scale),
  easing: 'ease-in-out'
}));
target.animate(frames, {
  duration: 2400,
  delay: 650,
  iterations: Infinity
});
}

window.Script5 = function()
{
  const target = object('5gpB8xrS1ty');
const peakScale = (61 + 55 * 0.2) / 61;
const frames = [1, peakScale, 1].map(scale => ({
  scale: String(scale),
  easing: 'ease-in-out'
}));
target.animate(frames, {
  duration: 2100,
  delay: 120,
  iterations: Infinity
});
}

window.Script6 = function()
{
  const target = object('6UfZTEats5r');
const peakScale = 1.2;
const frames = [1, peakScale, 1].map(scale => ({
  scale: String(scale),
  easing: 'ease-in-out'
}));
target.animate(frames, {
  duration: 2100,
  delay: 120,
  iterations: Infinity
});
}

window.Script7 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

window.Script8 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

window.Script9 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

window.Script10 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

window.Script11 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

window.Script12 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

window.Script13 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

window.Script14 = function()
{
  (() => {
  const installed = Symbol.for('help-desk-shift.lightbox-close-position');
  if (window[installed]) return;

  const paneSelector = '#lightBoxWrapper, .lightBoxSlide[role="dialog"]';
  const buttonSelector = '#light-box-close, button.lightbox-close-btn-floating';
  let pane;
  let framePending = false;

  const placeCloseButton = () => {
    framePending = false;
    const activePane = document.querySelector(paneSelector);
    if (activePane !== pane) {
      paneSize.disconnect();
      pane = activePane;
      if (pane) paneSize.observe(pane);
    }
    const close = document.querySelector(buttonSelector);
    if (!pane || !close) return;

    const panel = pane.getBoundingClientRect();
    if (!panel.width || !panel.height) return;

    close.style.removeProperty('translate');
    const button = close.getBoundingClientRect();
    if (!button.width || !button.height) return;

    // The player draws the black circle 15 px outside the icon's element.
    const inset = 24;
    const right = Math.min(panel.right, document.documentElement.clientWidth);
    const x = Math.max(inset, right - button.width - inset);
    const y = Math.max(panel.top, 0) + inset;
    close.style.translate = `${x - button.left}px ${y - button.top}px`;

    const icon = close.querySelector('svg');
    if (icon) {
      // The circle is symmetric around the button. Center the icon without a text baseline.
      Object.assign(icon.style, { position: 'absolute', inset: '0', margin: 'auto' });
    }

    // The player draws its keyboard focus box from the old model coordinates.
    if (document.activeElement === close && close.matches(':focus-visible')) {
      window.DS?.focusManager?.setFocusRectOn(close, null, 15);
    }
  };

  const schedulePosition = () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(placeCloseButton);
  };

  const paneSize = new ResizeObserver(schedulePosition);
  const lightboxChanges = new MutationObserver(schedulePosition);
  lightboxChanges.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', schedulePosition);
  window.addEventListener('resize', schedulePosition);
  window[installed] = true;
  schedulePosition();
})();
}

};
