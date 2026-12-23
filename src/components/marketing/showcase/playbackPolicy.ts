export type PlaybackState = { paused: boolean; keyboardFocused: boolean; touching: boolean; hidden: boolean; visible: boolean; reduced: boolean };

export const isKeyboardFocus = (target: Pick<Element, 'matches'>) => target.matches(':focus-visible');

export const shouldSuspendPlayback = (state: PlaybackState) =>
  state.paused || state.keyboardFocused || state.touching || state.hidden || !state.visible || state.reduced;
