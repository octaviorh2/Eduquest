import { Trophy, Flame } from 'lucide-react';

export interface EstudianteRanking {
  id: string;
  nombre: string;
  nombre_institucion: string | null;
  experiencia_total: number;
  dias_racha: number;
}

interface RankingPanelProps {
  ranking: EstudianteRanking[];
  cargando: boolean;
  usuarioId?: string;
}

const MEDALLAS = ['#FFC800', '#C0C0C0', '#CD7F32'];

export default function RankingPanel({ ranking, cargando, usuarioId }: RankingPanelProps) {
  return (
    <div className="bg-white rounded-3xl border-2 border-b-4 border-slate-200 p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-5 h-5 text-[#FFC800] fill-[#FFC800]" />
        <h3 className="text-sm font-black text-slate-800">Tabla de Líderes</h3>
      </div>

      {cargando ? (
        <div className="py-6 text-center text-xs font-bold text-slate-400 animate-pulse">
          Cargando ranking...
        </div>
      ) : ranking.length === 0 ? (
        <div className="py-6 text-center text-xs font-bold text-slate-400">
          Aún no hay estudiantes con experiencia registrada.
        </div>
      ) : (
        <ol className="space-y-2">
          {ranking.map((est, i) => {
            const esUsuarioActual = est.id === usuarioId;
            return (
              <li
                key={est.id}
                className={`flex items-center gap-3 rounded-2xl p-2.5 border-2 ${
                  esUsuarioActual
                    ? 'border-[#58CC02] bg-emerald-50'
                    : 'border-transparent bg-slate-50'
                }`}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
                  style={{ backgroundColor: MEDALLAS[i] ?? '#94A3B8' }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-slate-800 truncate">
                    {est.nombre} {esUsuarioActual && <span className="text-[#58CC02]">(Tú)</span>}
                  </p>
                  {est.nombre_institucion && (
                    <p className="text-[10px] font-bold text-slate-400 truncate">{est.nombre_institucion}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-black text-[#46A302]">{est.experiencia_total} XP</p>
                  {est.dias_racha > 0 && (
                    <p className="text-[10px] font-bold text-[#FF9600] flex items-center justify-end gap-0.5">
                      <Flame className="w-3 h-3 fill-[#FF9600]" /> {est.dias_racha}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
