import { useEffect, useState } from 'react';
import Button from './ui/Button';
import Message from './ui/Message';

export default function StackCheck() {
  const [ready, setReady] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        disabled={!ready}
        onClick={() => setComplete(true)}
      >
        Comprobar React
      </Button>
      <Message>{complete ? 'React funciona.' : 'Prueba sin ejecutar.'}</Message>
    </div>
  );
}
