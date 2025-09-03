import { useEffect, useRef } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

import PromptForm from "./prompt-form";

const Home = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div className="flex h-dvh w-dvw flex-col items-center justify-center">
      <div className="flex w-full justify-between px-6 py-4">
        <h1 className="text-2xl font-bold">POML TypeScript Demo</h1>
        <ThemeToggle />
      </div>
      <div className="min-h-0 w-full flex-[1] overflow-auto">
        <PromptForm />
      </div>
    </div>
  );
};

export default Home;
