import Image from "next/image";
import { cn } from "@/lib/utils";

// Photo(s) on one side, heading and text on the other.
// images: [{ src, alt }] - the first is large, any others sit below it.
const FeatureRow = ({ title, images, reverse = false, children }) => {
  const [main, ...rest] = images;

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
      <div
        className={cn(
          "grid grid-cols-2 gap-2 sm:gap-3 lg:col-span-7",
          reverse && "lg:order-last"
        )}
      >
        <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl">
          <Image
            src={main.src}
            alt={main.alt}
            fill
            sizes="(min-width: 1024px) 760px, 90vw"
            className="object-cover"
          />
        </div>
        {rest.map((image) => (
          <div
            key={image.alt}
            className="relative aspect-[3/2] overflow-hidden rounded-xl"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 380px, 45vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="lg:col-span-5">
        <h3 className="sub-title mb-4">{title}</h3>
        <div className="body-text max-w-[60ch]">{children}</div>
      </div>
    </div>
  );
};

export default FeatureRow;
