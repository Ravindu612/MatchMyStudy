import type { LanguageStudyPhoto } from "@/lib/languageStudy/photos";

const linkClass =
  "underline decoration-slate-300 underline-offset-2 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

/**
 * Credit line under a card or banner. CC BY photos link the creator,
 * the license, and the Commons file. CC0 photos keep a short source line.
 */
export default function PhotoCredit({
  photo,
  className = "",
}: {
  photo: LanguageStudyPhoto;
  className?: string;
}) {
  return (
    <p className={`text-xs leading-5 text-slate-500 ${className}`}>
      {photo.attributionRequired ? (
        <>
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {photo.workTitle}
          </a>{" "}
          by{" "}
          <a
            href={photo.creatorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {photo.creatorName}
          </a>
          {photo.changes ? `, ${photo.changes}` : ""}.{" "}
          <a
            href={photo.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {photo.licenseName}
          </a>
          , via{" "}
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {photo.sourceLabel}
          </a>
          .
        </>
      ) : (
        <>
          Photo by{" "}
          <a
            href={photo.creatorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {photo.creatorName}
          </a>{" "}
          on{" "}
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {photo.sourceLabel}
          </a>{" "}
          ({photo.licenseName}).
        </>
      )}
    </p>
  );
}
