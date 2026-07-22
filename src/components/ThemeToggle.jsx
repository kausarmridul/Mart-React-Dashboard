import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "./ThemeProvider";
import { showNavDiv } from "@/features/prefSlice";
import { useDispatch } from "react-redux";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  const dispatch = useDispatch();

  const handleLight = () => {
    setTheme("light");
    dispatch(showNavDiv());
  };
  const handleDark = () => {
    setTheme("dark");
    dispatch(showNavDiv());
  };
  const handleSystem = () => {
    setTheme("system");
    dispatch(showNavDiv());
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className={
            "bg-col-2! text-white! border-none w-8 h-8 md:w-13 md:h-13"
          }
        >
          <Sun className="h-6! w-6! scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-6! w-6! scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className={"z-51"}>
        <DropdownMenuItem onClick={handleLight}>Light</DropdownMenuItem>

        <DropdownMenuItem onClick={handleDark}>Dark</DropdownMenuItem>

        <DropdownMenuItem onClick={handleSystem}>System</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
