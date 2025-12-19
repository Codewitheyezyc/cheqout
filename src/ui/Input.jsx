import { Search } from "lucide-react";
import Button from "./Button";

function Input({ inputType, onChange, value, handleSubmit }) {
  return (
    <form className="flex items-center justify-between gap-12 bg-slate-300/10 py-1.5 px-2 md:py-2 md:px-4 rounded-full mt-8 mb-6 md:my-10">
      <input
        type="text"
        value={value}
        placeholder={
          inputType === "button" ? "Type here..." : "Search product by name."
        }
        onChange={onChange}
        className="placeholder:text-slate-300/25 focus:outline-none text-slate-100/60 text-xs"
      />
      {inputType === "button" ? (
        <Button type="small" onClick={handleSubmit}>
          Apply
        </Button>
      ) : (
        <Search className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#ff6300] p-0.5" />
      )}
    </form>
  );
}

export default Input;
