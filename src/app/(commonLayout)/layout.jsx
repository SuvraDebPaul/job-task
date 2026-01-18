import React from "react";
import Navbar from "./_components/shared/Navbar";
import Footer from "./_components/shared/Footer";

export default function layout({ children }) {
  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>{children}</main>
      <footer>
        <Footer></Footer>
      </footer>
    </>
  );
}
