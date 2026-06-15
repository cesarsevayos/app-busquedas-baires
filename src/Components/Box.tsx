import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/context";

interface BoxProps {
  imageUrl: string;
  title: string;
  description: string;
  rating?: number;
}

const StarRating = ({ value }: { value: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        className={`text-xs ${i <= value ? "text-yellow-400" : "text-gray-300"}`}
      >
        ★
      </span>
    ))}
  </div>
);

const Box = ({ imageUrl, title, description, rating = 0 }: BoxProps) => {
  const { lugares, setPositionMap } = useAppContext();
  const navigate = useNavigate();

  const handleClick = async (lugar: string) => {
    const lugarEncontrado = lugares.find((item: any) => item.nombre === lugar);
    if (!lugarEncontrado) return;
    setPositionMap({
      lat: lugarEncontrado.coordenadas.lat,
      lon: lugarEncontrado.coordenadas.lon,
      barrio: lugarEncontrado.nombre,
    });
    navigate("/page3");
  };

  return (
    <div
      className="flex bg-white rounded-xl shadow-md overflow-hidden cursor-pointer min-h-[120px] max-h-[160px] h-[140px] transition hover:shadow-lg border-l-4 border-blue-500"
      onClick={() => handleClick(title)}
    >
      <div className="relative w-40 h-full flex-shrink-0">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {rating > 0 && (
          <div className="absolute top-2 right-2 bg-black/50 rounded px-1.5 py-0.5">
            <StarRating value={rating} />
          </div>
        )}
      </div>
      <div className="flex flex-col justify-center p-4 flex-1">
        <h3 className="font-roboto font-semibold text-lg">{title}</h3>
        <p className="font-roboto text-sm text-gray-600 line-clamp-3">{description}</p>
      </div>
    </div>
  );
};

export default Box;