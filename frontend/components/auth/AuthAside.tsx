"use client";

import Image from "next/image";
import { useSelectedLayoutSegment } from "next/navigation";

const ccBy = { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" };
const ccBySa = { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

// Login and forgot password share this photo.
const defaultPhoto = {
  src: "/images/auth.jpg",
  alt: "Ama Dablam rising above a trail in the Khumbu region",
  position: "object-center",
  credit: "Ama Dablam by Vyacheslav Argenberg",
  source: "https://commons.wikimedia.org/wiki/File:Ama_Dablam,_Nepal.jpg",
  license: ccBy,
};

const registerPhoto = {
  src: "/images/register.jpg",
  alt: "A group of trekkers on the trail to Everest Base Camp",
  position: "object-[35%_center]",
  credit: "Trekkers to Everest Base Camp by Icicles Adventure Treks & Tours",
  source:
    "https://commons.wikimedia.org/wiki/File:A_group_of_trekkers_on_the_way_to_Everest_Base_Camp.jpg",
  license: ccBySa,
};

export default function AuthAside() {
  const photo = useSelectedLayoutSegment() === "register" ? registerPhoto : defaultPhoto;

  return (
    <aside className="relative hidden lg:block">
      <div className="sticky top-0 h-screen">
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          preload
          sizes="(min-width: 1024px) 100vw, 1px"
          className={`object-cover ${photo.position}`}
        />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-10 pt-32 text-white">
          <p className="text-3xl font-bold">Your next trail starts here</p>
          <p className="mt-2 text-xs text-white/80">
            <a href={photo.source} className="underline">
              {photo.credit}
            </a>
            ,{" "}
            <a href={photo.license.url} className="underline">
              {photo.license.name}
            </a>
            , resized and cropped
          </p>
        </div>
      </div>
    </aside>
  );
}
