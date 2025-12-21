import { NavLink } from "react-router-dom";

const linkBase =
  "text-sm px-3 py-2 rounded-full transition hover:bg-[rgb(var(--surface))]";
const linkActive = "bg-[rgb(var(--surface))]";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(var(--border))] bg-[rgb(var(--bg)/0.85)] backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">

        <NavLink to="/">
            <div className="font-semibold tracking-tight">Our Story</div>
        </NavLink>

        <nav className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink to="/quiz" className={({isActive}) => `${linkBase} ${isActive ? linkActive : ""}`}>Quiz</NavLink>
          <NavLink to="/date" className={({isActive}) => `${linkBase} ${isActive ? linkActive : ""}`}>Choose our date</NavLink>
          <NavLink to="/travel" className={({isActive}) => `${linkBase} ${isActive ? linkActive : ""}`}>Travel</NavLink>
         
        </nav>
      </div>
    </header>
  );
}
