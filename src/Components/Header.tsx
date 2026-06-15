import { useState } from "react";
import { useUser, SignOutButton } from "@clerk/clerk-react";
import { ModalLogin } from "./ModalLogin";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/context";
import useMap from "../hooks/useMap";
import useBarrios from "../hooks/useBarrios";

interface HeaderProps {
  showSearch?: boolean;
}

const Header = ({ showSearch = false }: HeaderProps) => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { isSignedIn, user } = useUser();
  const navigate = useNavigate();
  const { positionMap, setPositionMap, setLugares, setBarrioSelected } = useAppContext();
  const { getPositionMap } = useMap();
  const { getLugares } = useBarrios();
  const [searchQuery, setSearchQuery] = useState(positionMap?.barrio || "");

  const goHome = () => {
    navigate("/");
  };

  const handleSearch = async (value: string) => {
    if (!value.trim()) return;
    const resp = await getPositionMap(value);
    if (resp) {
      const dataLugares = await getLugares(resp.barrio);
      if (dataLugares?.lugares) {
        setLugares(dataLugares.lugares);
      }
      setPositionMap(resp);
      setBarrioSelected({ nombre: resp.barrio });
      navigate("/page2");
    }
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 py-2 shadow border-b bg-white font-roboto">
      <span
        onClick={goHome}
        className="text-xl font-bold text-blue-600 hover:text-blue-800 cursor-pointer transition"
      >
        LOGO
      </span>
      {showSearch && (
        <div className="flex-1 max-w-lg mx-4">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Buscar por barrio"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch(searchQuery);
              }}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        {!isSignedIn ? (
          <>
            <button
              onClick={() => setIsLoginOpen(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition"
            >
              Ingresar
            </button>
            <ModalLogin
              isOpen={isLoginOpen}
              onClose={() => setIsLoginOpen(false)}
            />
          </>
        ) : (
          <>
            {/* Avatar sin menú interactivo */}
            <img
              src={user?.imageUrl}
              alt="Avatar"
              className="w-10 h-10 rounded-full border border-gray-300"
            />

            {/* Botón cerrar sesión propio */}
            <SignOutButton>
              <button className="text-red-500 border px-3 py-1 rounded hover:bg-red-50 transition">
                Cerrar sesión
              </button>
            </SignOutButton>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
