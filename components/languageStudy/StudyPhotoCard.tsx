import PhotoCredit from "@/components/languageStudy/PhotoCredit";
import type { LanguageStudyPhoto } from "@/lib/languageStudy/photos";
import Image from "next/image";
import Link from "next/link";

/** Two-column card grid inside a max-w-6xl section. */
export const languageStudyCardSizes =
  "(max-width: 767px) calc(100vw - 2rem), (max-width: 1200px) calc((100vw - 3.5rem) / 2), 540px";

/** Hero on a language practice page, same container. */
export const languageStudyHeroSizes =
  "(max-width: 1200px) calc(100vw - 2rem), 1152px";

const cardClass =
  "group flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

type StudyPhotoCardProps = {
  href: string;
  external?: boolean;
  rel?: string;
  title: string;
  description: string;
  actionLabel: string;
  photo: LanguageStudyPhoto;
  sizes: string;
  headingLevel?: "h2" | "h3";
};

export default function StudyPhotoCard({
  href,
  external = false,
  rel,
  title,
  description,
  actionLabel,
  photo,
  sizes,
  headingLevel = "h2",
}: StudyPhotoCardProps) {
  const Heading = headingLevel;
  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          quality={75}
          loading="lazy"
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
          style={{ objectPosition: photo.objectPosition }}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Heading className="text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </Heading>
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
        <span className="mt-auto pt-5 font-semibold text-blue-600">
          {actionLabel}
        </span>
      </div>
    </>
  );

  return (
    <div className="flex h-full flex-1 flex-col">
      {external ? (
        <a href={href} target="_blank" rel={rel} className={cardClass}>
          {body}
        </a>
      ) : (
        <Link href={href} className={cardClass}>
          {body}
        </Link>
      )}
      <PhotoCredit photo={photo} className="px-1 pt-2" />
    </div>
  );
}

export function StudyPhotoBanner({
  photo,
  sizes,
  preload = false,
  children,
}: {
  photo: LanguageStudyPhoto;
  sizes: string;
  preload?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
      <div className="relative aspect-[16/10] sm:aspect-[21/9]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          quality={75}
          preload={preload || undefined}
          loading={preload ? undefined : "lazy"}
          className="object-cover"
          style={{ objectPosition: photo.objectPosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-slate-950/10" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
