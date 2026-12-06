import { useState } from 'react';

const COLORES = ['#58CC02', '#1CB0F6', '#FFC800', '#FF4B4B', '#CE82FF'];

interface PiezaConfetti {
  izquierda: number;
  color: string;
  retraso: number;
  duracion: number;
  ancho: number;
}

function generarPiezas(): PiezaConfetti[] {
  return Array.from({ length: 36 }, (_, i) => ({
    izquierda: Math.random() * 100,
    color: COLORES[i % COLORES.length],
    retraso: Math.random() * 0.4,
    duracion: 1.4 + Math.random() * 0.9,
    ancho: 6 + Math.random() * 6
  }));
}

export default function Confetti() {
  const [PIEZAS] = useState(generarPiezas);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
      {PIEZAS.map((pieza, i) => (
        <span
          key={i}
          className="absolute top-0 block rounded-sm"
          style={{
            left: `${pieza.izquierda}%`,
            width: pieza.ancho,
            height: pieza.ancho * 0.4,
            backgroundColor: pieza.color,
            animation: `confetti-fall ${pieza.duracion}s ease-in ${pieza.retraso}s forwards`
          }}
        />
      ))}
    </div>
  );
}
