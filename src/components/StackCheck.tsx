import { useEffect, useState } from 'react';

export default function StackCheck() {
  const [ready, setReady] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        className="border border-slate-700 px-3 py-2 focus-visible:outline-2"
        type="button"
        disabled={!ready}
        onClick={() => setComplete(true)}
      >
        Comprobar React
      </button>
      <p role="status">{complete ? 'React funciona.' : 'Prueba sin ejecutar.'}</p>
    </div>
  );
}
