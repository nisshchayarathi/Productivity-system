import { BookIcon } from "../icons/bookIcon";
import { TwitterIcon } from "../icons/twitterIcon";
import { YoutubeIcon } from "../icons/youtubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar() {
  return (
    <div className="h-screen bg-white border-r-2 border-gray-200 w-72 fixed left-0 top-0 pl-6">
        <div className="flex text-2xl pt-6 items-center">
            <div className="pr-4 text-purple-600">
           <BookIcon size="lg"/>

            </div>
            Second Brain
        </div>
      <div className="pt-8 pl-4 ">
        <SidebarItem text="Twitter" icon={<TwitterIcon size="ic" />} />
        <SidebarItem text="Youtube" icon={<YoutubeIcon size="ic" />} />
      </div>
    </div>
  );
}
