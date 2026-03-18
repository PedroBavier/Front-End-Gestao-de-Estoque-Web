import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function RootLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <footer>
        Feito com React e Router DOM
      </footer>
    </>
  );
}
