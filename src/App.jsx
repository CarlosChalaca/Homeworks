import React from "react";
import TreeMenu from "./TreeMenu";
import styles from "./styles/App.module.scss";

const menuTree = {
  title: "Main Menu",
  link: "#",
  children: [
    { title: "Dashboard", link: "/dashboard" },
    {
      title: "Settings",
      link: "/settings",
      children: [
        { title: "Profile", link: "/settings/profile" },
        {
          title: "Security",
          link: "/settings/security",
          children: [
            { title: "Passwords", link: "/settings/security/passwords" },
            { title: "2FA", link: "/settings/security/2fa" },
          ],
        },
      ],
    },
    { title: "Help", link: "/help" },
  ],
};

export default function App() {
  const path = window.location.pathname;
  const parts = path.split("/");
  const lastPart = parts[parts.length - 1] || "Inicio";
  const currentPage = lastPart.charAt(0).toUpperCase() + lastPart.slice(1);

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h2>📂 Sidebar Menu - Challenge 17</h2>
        <TreeMenu node={menuTree} />
      </aside>

      <main className={styles.main}>
        <h1>{currentPage}</h1>
        <p>Se muestra el contenido de la sección: <b>{currentPage}</b></p>
      </main>
    </div>
  );
}
