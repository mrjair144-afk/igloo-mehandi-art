import { useCallback, useEffect, useState } from 'react';
import { isFirebaseConfigured } from '../utils/firebaseConfig.js';

const loadService = () => import('../services/contentService.js');

export default function useCollection(name) {
  const [state, setState] = useState({ data: [], loading: isFirebaseConfigured, error: '' });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    let active = true;
    loadService()
      .then((service) => service.list(name))
      .then((data) => active && setState({ data, loading: false, error: '' }))
      .catch((error) => {
        console.warn(`Could not load ${name}`, error);
        if (active) setState((s) => ({ ...s, loading: false, error: 'Could not load the latest content.' }));
      });
    return () => {
      active = false;
    };
  }, [name, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}
