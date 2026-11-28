// Keyboard, mouse and touch controls: jump, duck/hide, pause, start.

export function createInput(canvas) {
  const held = new Set();
  const pressedNow = new Set();

  const KEYMAP = {
    Space: 'jump',
    ArrowUp: 'jump',
    KeyW: 'jump',
    ArrowDown: 'duck',
    KeyS: 'duck',
    KeyP: 'pause',
    Escape: 'pause',
    Enter: 'start',
    KeyR: 'start',
  };

  addEventListener('keydown', (e) => {
    const action = KEYMAP[e.code];
    if (action) {
      e.preventDefault();
      if (!held.has(action)) pressedNow.add(action);
      held.add(action);
      if (action === 'jump') pressedNow.add('start');
    }
  });
  addEventListener('keyup', (e) => {
    const action = KEYMAP[e.code];
    if (action) held.delete(action);
  });

  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const y = (e.clientY - rect.top) / rect.height;
    pressedNow.add('start');
    if (y > 0.62) {
      held.add('duck');
    } else {
      pressedNow.add('jump');
      held.add('jump');
    }
  });
  canvas.addEventListener('pointerup', () => {
    held.delete('duck');
    held.delete('jump');
  });
  canvas.addEventListener('pointerleave', () => {
    held.delete('duck');
    held.delete('jump');
  });

  return {
    held: (action) => held.has(action),
    pressed: (action) => pressedNow.has(action),
    endFrame: () => pressedNow.clear(),
  };
}
