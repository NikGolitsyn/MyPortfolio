import {
  createRootRoute,
  Outlet,
  useNavigate,
  useLocation,
} from "@tanstack/react-router";
import GooeyNav from "../components/GooeyNav";
import BurgerMenu from "../components/BurgerMenu";
import Dock from "../components/DockItem";
import { TelegramIcon } from "../components/icons/social/TelegramIcon";
import { LinkedinIcon } from "../components/icons/social/LinkedinIcon";
import { GitLabIcon } from "../components/icons/social/GitLabIcon";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skill Stack", href: "/skill-stack" },
];

const items = [
  {
    icon: <TelegramIcon className="w-6 h-6 text-accent-blue" />,
    label: "Telegram",
    onClick: () => window.open("https://t.me/Sevatar", "_blank"),
  },
  {
    icon: <LinkedinIcon className="w-6 h-6 text-accent-blue" />,
    label: "Linkedin",
    onClick: () =>
      window.open(
        "https://linkedin.com/in/nikita-golitsyn-274774226",
        "_blank"
      ),
  },
  {
    icon: <GitLabIcon className="w-6 h-6 text-accent-blue" />,
    label: "GitLab",
    onClick: () =>
      window.open("https://gitlab.com/users/NikitaGolitsyn/projects", "_blank"),
  },
];

function RootComponent() {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine active index based on current path
  const activeIndex = navItems.findIndex(
    (item) => item.href === location.pathname
  );

  const handleNavClick = (_index, item) => {
    navigate({ to: item.href });
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header with Navigation */}
      <header className="py-8 h-[70px] flex justify-center items-center flex-shrink-0 relative">
        {/* Desktop Navigation - Hidden on small screens */}
        <div className="hidden md:block">
          <GooeyNav
            items={navItems}
            activeIndex={activeIndex >= 0 ? activeIndex : 0}
            onItemClick={handleNavClick}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>

        {/* Mobile Burger Menu - Shown on small screens */}
        <div className="md:hidden absolute right-8">
          <BurgerMenu
            items={navItems}
            activeIndex={activeIndex >= 0 ? activeIndex : 0}
            onItemClick={handleNavClick}
          />
        </div>
      </header>
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>
      {/* Footer with Dock Items */}
      <footer className="py-4 flex justify-center flex-shrink-0">
        <Dock items={items} itemSize={50} />
      </footer>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
