import React from "react";
import TreeMenu from "./TreeMenu";

const menuTree = {
  title: "Main Menu",
  link: "#",
  children: [
    {
      title: "Dashboard",
      link: "/dashboard",
      component: "DashboardComponent",
    },
    {
      title: "Settings",
      link: "/settings",
      component: "SettingsComponent",
      children: [
        {
          title: "Profile",
          link: "/settings/profile",
          component: "ProfileComponent",
        },
        {
          title: "Security",
          link: "/settings/security",
          component: "SecurityComponent",
          children: [
            {
              title: "Passwords",
              link: "/settings/security/passwords",
              component: "PasswordComponent",
            },
            {
              title: "2FA",
              link: "/settings/security/2fa",
              component: "TwoFactorComponent",
            },
          ],
        },
      ],
    },
    {
      title: "Help",
      link: "/help",
      component: "HelpComponent",
    },
  ],
};

export default function App() {
  const path = window.location.pathname;

  const parts = path.split("/");
  const lastPart = parts[parts.length - 1] || "Inicio";

  const currentPage =
    lastPart.charAt(0).toUpperCase() + lastPart.slice(1);

  return (
    <div>
      <aside>
        <h2>📂 Sidebar Menu - Challenge 15</h2>
        <TreeMenu node={menuTree} />
      </aside>

      <main>
        <h1>{currentPage}</h1>
        <p>Se muestra el contenido de la sección: <b>{currentPage}</b></p>
      </main>
    </div>
  );
}
