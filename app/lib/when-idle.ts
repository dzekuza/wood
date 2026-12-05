/** Runs `callback` once the window `load` event has fired and the browser is
 *  idle (or after a 2s ceiling where `requestIdleCallback` is missing). */
export function whenIdleAfterLoad(callback: () => void) {
  const schedule = () => {
    // Safari has no requestIdleCallback; the DOM typings say it always does.
    const idle = window.requestIdleCallback as
      | typeof window.requestIdleCallback
      | undefined;
    if (idle) {
      idle.call(window, callback, {timeout: 4000});
    } else {
      window.setTimeout(callback, 2000);
    }
  };
  if (document.readyState === 'complete') {
    schedule();
  } else {
    window.addEventListener('load', schedule, {once: true});
  }
}
