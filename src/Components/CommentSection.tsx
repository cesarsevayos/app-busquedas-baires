// CommentSection.tsx
import { useUser } from "@clerk/clerk-react";
import { useState, useEffect, useMemo } from "react";
import { useAppContext } from "../context/context";

/* ========= Helpers ========= */
const normalizeKey = (s: string) =>
  (s || "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, "-");

const getBarrioName = (b: any): string => {
  if (!b) return "";
  if (typeof b === "string") return b;
  return b.nombre ?? b.name ?? b.barrio ?? "";
};

const storageKeyFrom = (barrioName: string) =>
  `comentarios-${normalizeKey(barrioName)}`;

const readComments = (barrioName: string) => {
  const raw = localStorage.getItem(storageKeyFrom(barrioName));
  const arr = raw ? JSON.parse(raw) : [];
  return (arr as any[]).map((c) => ({
    rating: 0,
    id: c.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ...c,
  }));
};

const writeComments = (barrioName: string, comments: any[]) => {
  localStorage.setItem(storageKeyFrom(barrioName), JSON.stringify(comments));
};

const COMMENTS_PER_PAGE = 4;

// Estrellas de solo lectura
const ReadonlyStars = ({ value }: { value: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        className={`text-sm leading-none ${i <= value ? "text-yellow-500" : "text-gray-300"}`}
      >
        ★
      </span>
    ))}
  </div>
);

// Estrellas interactivas para el formulario
const InteractiveStars = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) => {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          className="focus:outline-none"
        >
          <span
            className={`text-lg leading-none cursor-pointer transition-colors ${
              i <= (hover || value) ? "text-yellow-500" : "text-gray-300"
            }`}
          >
            ★
          </span>
        </button>
      ))}
    </div>
  );
};

/* ========= Componente ========= */

const CommentSection = () => {
  const { barrioSelected, direction } = useAppContext();
  const { user } = useUser();
  const barrioName = useMemo(() => getBarrioName(barrioSelected), [barrioSelected]);

  const [detalle, setDetalle] = useState("");
  const [rating, setRating] = useState(0);
  const [comments, setComments] = useState<any[]>([]);
  const [visibleCount, setVisibleCount] = useState(COMMENTS_PER_PAGE);

  // Cargar por barrio
  useEffect(() => {
    if (!barrioName) return;
    setComments(readComments(barrioName));
    setVisibleCount(COMMENTS_PER_PAGE);
  }, [barrioName]);

  // Crear comentario
  const handleComentario = () => {
    if (!detalle.trim() || !user || !barrioName || rating === 0) return;

    const nuevo = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      idUser: user.id,
      name: user.fullName || user.username || "Usuario",
      avatar: user.imageUrl,
      comment: detalle.trim(),
      rating,
      date: new Date().toLocaleDateString("es-AR"),
      barrio: barrioName,
      comuna: direction?.comuna,
    };

    const next = [...comments, nuevo];
    setComments(next);
    writeComments(barrioName, next);
    setDetalle("");
    setRating(0);
  };

  const visibleComments = comments.slice(0, visibleCount);
  const hasMore = visibleCount < comments.length;

  return (
    <div className="p-6">
      {/* Caja de comentario */}
      {user && (
        <div className="flex items-start gap-4 mb-8">
          <img src={user.imageUrl} alt="User" className="w-10 h-10 rounded-full mt-1" />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm text-gray-500">Tu calificación:</span>
              <InteractiveStars value={rating} onChange={setRating} />
            </div>
            <div className="relative">
              <input
                type="text"
                className="w-full border rounded-full px-4 py-2 pr-28 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder={`Escribir un comentario${barrioName ? ` en ${barrioName}` : ""}...`}
                value={detalle}
                onChange={(e) => setDetalle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleComentario();
                }}
              />
              <button
                onClick={handleComentario}
                className="absolute top-1/2 -translate-y-1/2 right-2 bg-blue-500 text-white text-sm px-5 py-1.5 rounded-full hover:bg-blue-600 transition disabled:opacity-50"
                disabled={!detalle.trim() || rating === 0}
              >
                Comentar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <div className="text-sm text-gray-500">
            {barrioName ? `No hay comentarios en ${barrioName}.` : "Sin barrio seleccionado."}
          </div>
        ) : (
          visibleComments.map((c) => (
            <div key={c.id} className="flex gap-4">
              <img src={c.avatar} alt={c.name} className="w-10 h-10 rounded-full mt-1" />
              <div className="flex-1 border rounded-xl p-4 bg-white shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">{c.name}</span>
                    <ReadonlyStars value={c.rating || 0} />
                  </div>
                  <span className="text-sm text-gray-400">{c.date}</span>
                </div>
                <p className="text-gray-700 text-sm">{c.comment}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Ver más comentarios */}
      {hasMore && (
        <div className="text-right mt-4">
          <button
            onClick={() => setVisibleCount((prev) => prev + COMMENTS_PER_PAGE)}
            className="text-blue-500 hover:text-blue-700 text-sm font-medium transition"
          >
            Ver más comentarios
          </button>
        </div>
      )}
    </div>
  );
};

export default CommentSection;
