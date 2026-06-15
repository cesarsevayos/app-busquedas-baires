import Header from '../Components/Header';
import Footer from '../Components/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
  showSearch?: boolean;
}

const MainLayout = ({ children, showSearch = false }: MainLayoutProps) => {
  return (
    <div className="flex flex-col h-full"> {/* muy importante */}
      <Header showSearch={showSearch} />
      <main className="flex-1 overflow-hidden">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;