function Button({ children, type, onClick }) {
  const base =
    " focus:ouline-none focus:ring-[#cc4f00] focus:ring-offset-4 rounded-full text-slate-200 bg-[#e65900] hover:bg-[#cc4f00] transition-all duration-300 tracking-wide border border-[#e65900]";

  const style = {
    primary:
      base +
      " px-2.5 py-1.5 sm:px-6 sm:py-2 bg-[#e65900] hover:bg-[#cc4f00] transition-all duration-300 ",
    transparent:
      " focus:ouline-none focus:ring-[#cc4f00] focus:ring-offset-4 rounded-full text-slate-200 border border-[#e65900] transition-all duration-300 hover:text-[#cc4f00] px-2.5 py-1.5 sm:py-2 sm:px-6 ",
    small: base + " text-xs px-2.5 py-2 sm:px-2.5 sm:py-1.5 ",
  };

  return (
    <button onClick={onClick} className={style[type]}>
      {children}
    </button>
  );
}

export default Button;
