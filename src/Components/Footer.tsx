const Footer = () => {
  return (
    <footer className="h-12 bg-gray-800 text-white font-roboto text-sm px-6 flex items-center">
      <div className="flex items-center gap-6">
        <p>© 2025</p>
        <div className="flex items-center gap-1">
          <a href="#" className="hover:underline">Términos y condiciones</a>
          <span>|</span>
          <a href="#" className="hover:underline">Política de privacidad</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
