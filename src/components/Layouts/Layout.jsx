import React from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Layout({ children }) {
  const location = useLocation();

  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      {/* футер показываем везде, кроме /menu, /blog и /about */}
      {location.pathname !== "/menu" &&
       location.pathname !== "/blog" &&
       location.pathname !== "/about" && <Footer />}
    </div>
  );
}

export default Layout;
