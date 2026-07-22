import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { showNavDiv } from "@/features/prefSlice";
import { ChevronDown, Ellipsis, TextAlignJustify } from "lucide-react";
import { useDispatch } from "react-redux";
const Header = ({ title, type }) => {
  const dispatch = useDispatch();

  const handleShowNav = () => {
    dispatch(showNavDiv());
  };

  return (
    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
      <div className="flex justify-between items-center">
        <h1 className="font-medium text-lg md:text-2xl md:leading-9">
          {title}
        </h1>
        <button
          className="bg-col-1 md:hidden text-white p-2 rounded"
          onClick={handleShowNav}
        >
          <TextAlignJustify size={14} />
        </button>
      </div>
      <div className="flex items-center gap-2 justify-end">
        {type && (
          <>
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="outline"
                      className={
                        "border-none hover:bg-white aria-expanded:bg-white rounded-[4px] text-xs"
                      }
                    >
                      Jan 01 - Jan 28 <ChevronDown />
                    </Button>
                  }
                />
                <DropdownMenuContent>
                  <DropdownMenuItem>Feb 01 - Jan 28 </DropdownMenuItem>
                  <DropdownMenuItem>Mar 01 - Jan 28 </DropdownMenuItem>
                  <DropdownMenuItem>April 01 - Jan 28 </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="outline"
                      className={
                        "bg-transparent border-none hover:bg-transparent aria-expanded:bg-transparent rounded-[4px]"
                      }
                    >
                      <Ellipsis />
                    </Button>
                  }
                />
                <DropdownMenuContent>
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </>
        )}
        <button
          className="bg-col-1 max-md:hidden lg:hidden text-white p-2 rounded"
          onClick={handleShowNav}
        >
          <TextAlignJustify size={14} />
        </button>
      </div>
    </div>
  );
};

export default Header;
