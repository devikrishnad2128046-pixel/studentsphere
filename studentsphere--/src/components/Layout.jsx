import { Outlet } from "react-router-dom";

import { useState } from "react";

import Sidebar from "./Sidebar";

import Header from "./Header";

export default function Layout() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <div className="min-h-screen bg-[#f4f7f6]">

      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="min-h-screen lg:pl-[258px]">

        <Header
          onMenu={() => setMenuOpen(true)}
        />

        <main className="mx-auto max-w-[1500px] p-4 sm:p-7 lg:p-9">

          <Outlet />

        </main>

      </div>

    </div>

  );

}