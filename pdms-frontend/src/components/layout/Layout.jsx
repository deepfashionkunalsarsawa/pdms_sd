import Header from "./Header";
import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      {/* <Sidebar /> */}

      <div className="flex-1">
        <Header />

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default Layout;