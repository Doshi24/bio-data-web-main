import { useEffect, useRef, useState } from 'react';

// Show the result of a tap straight away, then correct it if the action fails.
export function useInstantFeedback(duration = 2500) {
  const [state, setState] = useState('idle');
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const run = (action) => {
    clearTimeout(timer.current);
    setState('done');
    timer.current = setTimeout(() => setState('idle'), duration);
    Promise.resolve()
      .then(action)
      .catch(() => setState('failed'));
  };

  return [state, run];
}
