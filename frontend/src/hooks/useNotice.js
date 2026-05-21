import { useState } from 'react';

export function useNotice() {
  const [notice, setNoticeState] = useState('');

  const setNotice = (message) => {
    setNoticeState(message);
    window.setTimeout(() => setNoticeState(''), 4000);
  };

  return { notice, setNotice };
}
