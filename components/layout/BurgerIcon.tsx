/** Helix Ultimate ".burger-icon": three 2px bars, 25px wide, 5px apart; turns into an X when `active`. */
export function BurgerIcon({ active = false, delay = false }: { active?: boolean; delay?: boolean }) {
  const bar = "block h-[2px] bg-black my-[5px] transition-[background-color,opacity,transform] duration-300 ease-in";
  const d = delay ? " delay-200" : "";
  return (
    <span className="inline-block w-[25px] cursor-pointer" aria-hidden="true">
      <span className={`${bar}${d} ${active ? "translate-y-[8px] -rotate-45" : ""}`} />
      <span className={`${bar}${d} ${active ? "opacity-0" : ""}`} />
      <span className={`${bar}${d} ${active ? "-translate-y-[5px] rotate-45" : ""}`} />
    </span>
  );
}
