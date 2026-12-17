import Image from "next/image";
import { allIcons } from "../../../public/assets/AllImages";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/appLinks";
import { cn } from "@/lib/utils";

const stores = [
  {
    url: PLAY_STORE_URL,
    icon: allIcons.playstore,
    label: "Get it on",
    name: "Google Play",
  },
  {
    url: APP_STORE_URL,
    icon: allIcons.appleStore,
    label: "Download on the",
    name: "App Store",
  },
];

const StoreButtons = ({ className }) => {
  return (
    <div className={cn("flex flex-wrap gap-2 sm:gap-3", className)}>
      {stores.map((store) => (
        <a
          key={store.name}
          href={store.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 rounded-lg border border-[#4A4A4A] bg-black px-3 py-2.5 sm:px-4 text-base-color transition-colors duration-200 hover:border-base-color"
        >
          <Image
            src={store.icon}
            alt=""
            className="h-7 w-7 object-contain"
          />
          <span className="flex flex-col text-left leading-tight">
            <span className="text-xs text-muted-color">{store.label}</span>
            <span className="whitespace-nowrap text-base font-semibold">
              {store.name}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
};

export default StoreButtons;
