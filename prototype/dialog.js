const nativeDialogFade = CSS.supports('overlay: auto') && CSS.supports('transition-behavior: allow-discrete');
const reducedDialogMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pendingDialogCloses = new WeakMap();

function showDialog(dialog) {
  pendingDialogCloses.get(dialog)?.();
  if (!dialog.open) dialog.showModal();
}

function closeDialog(dialog, value) {
  if (!dialog.open || pendingDialogCloses.has(dialog)) return;
  if (nativeDialogFade || reducedDialogMotion.matches) {
    dialog.close(value);
    return;
  }

  // 部分浏览器会在 close() 时立刻移出顶层，先让本体和遮罩在原位淡出。
  dialog.dataset.closing = '';
  const fade = dialog.getAnimations().find(animation => animation.transitionProperty === 'opacity');
  if (!fade) {
    dialog.close(value);
    delete dialog.dataset.closing;
    return;
  }

  const wasInert = dialog.inert;
  dialog.inert = true;
  function reset() {
    pendingDialogCloses.delete(dialog);
    delete dialog.dataset.closing;
    dialog.inert = wasInert;
  }
  function finish() {
    if (pendingDialogCloses.get(dialog) !== reset) return;
    dialog.close(value);
    reset();
  }
  pendingDialogCloses.set(dialog, reset);
  fade.finished.then(finish, finish);
}

if (!nativeDialogFade) {
  document.addEventListener('cancel', event => {
    if (!(event.target instanceof HTMLDialogElement) || event.defaultPrevented || reducedDialogMotion.matches) return;
    event.preventDefault();
    closeDialog(event.target);
  }, true);

  document.addEventListener('submit', event => {
    const form = event.target;
    const method = event.submitter?.hasAttribute('formmethod') ? event.submitter.formMethod : form.method;
    if (method !== 'dialog' || event.defaultPrevented || reducedDialogMotion.matches) return;
    const dialog = form.closest('dialog');
    if (!dialog) return;
    event.preventDefault();
    closeDialog(dialog, event.submitter?.value);
  });
}
