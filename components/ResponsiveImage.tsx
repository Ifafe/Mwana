import Head from "next/head";

export interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  pictureClassName?: string;
  sizes?: string;
  priority?: boolean;
  desktopOnly?: boolean;
  mobileMax480?: boolean;
  width?: number;
  height?: number;
}

const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function getOptimizedImageInfo(src: string, mobileMax480 = false) {
  if (src === "/logo.png") {
    return {
      isLocalJpg: false,
      fallbackSrc: "/logo-96.webp",
      srcSet: undefined,
      mobileSrcSet: undefined,
    };
  }

  const match = src.match(/^\/images\/([^/]+)\.jpg$/i);
  if (match) {
    const name = match[1];
    return {
      isLocalJpg: true,
      fallbackSrc: `/images/opt/${name}-800.webp`,
      mobileSrcSet: mobileMax480
        ? `/images/opt/${name}-480.webp 480w`
        : `/images/opt/${name}-480.webp 480w, /images/opt/${name}-800.webp 800w`,
      srcSet: `/images/opt/${name}-480.webp 480w, /images/opt/${name}-800.webp 800w, /images/opt/${name}-1200.webp 1200w`,
    };
  }

  return {
    isLocalJpg: false,
    fallbackSrc: src,
    srcSet: undefined,
    mobileSrcSet: undefined,
  };
}

function getPictureSizingClasses(className: string, pictureClassName: string, desktopOnly: boolean) {
  const tokens = className.split(/\s+/).filter(Boolean);
  const autoDims: string[] = [];
  if (tokens.includes("h-full") && !pictureClassName.includes("h-full")) {
    autoDims.push("h-full");
  }
  if (tokens.includes("w-full") && !pictureClassName.includes("w-full")) {
    autoDims.push("w-full");
  }
  const baseDisplay = desktopOnly ? "hidden md:block" : "block";
  return [baseDisplay, ...autoDims, pictureClassName].filter(Boolean).join(" ");
}

export function ResponsiveImage({
  src,
  alt,
  className = "",
  pictureClassName = "",
  sizes = "100vw",
  priority = false,
  desktopOnly = false,
  mobileMax480 = false,
  width,
  height,
}: ResponsiveImageProps) {
  const { isLocalJpg, fallbackSrc, srcSet, mobileSrcSet } = getOptimizedImageInfo(src, mobileMax480);
  const resolvedPictureClass = getPictureSizingClasses(className, pictureClassName, desktopOnly);

  if (desktopOnly) {
    return (
      <picture className={resolvedPictureClass}>
        {isLocalJpg && srcSet ? (
          <source media="(min-width: 768px)" type="image/webp" srcSet={srcSet} sizes={sizes} />
        ) : (
          <source media="(min-width: 768px)" srcSet={fallbackSrc} />
        )}
        <img
          src={TRANSPARENT_PIXEL}
          alt=""
          aria-hidden="true"
          className={className}
          width={width}
          height={height}
          decoding="async"
        />
      </picture>
    );
  }

  const priorityProps = priority
    ? ({
        loading: "eager" as const,
        decoding: "sync" as const,
        ...({ fetchpriority: "high" } as Record<string, string>),
      })
    : ({
        loading: "lazy" as const,
        decoding: "async" as const,
      });

  if (isLocalJpg && srcSet && mobileSrcSet) {
    return (
      <>
        {priority && (
          <Head>
            <link
              key={`preload-m-${src}`}
              rel="preload"
              as="image"
              type="image/webp"
              media="(max-width: 767px)"
              imageSrcSet={mobileSrcSet}
              imageSizes={sizes}
            />
            <link
              key={`preload-d-${src}`}
              rel="preload"
              as="image"
              type="image/webp"
              media="(min-width: 768px)"
              imageSrcSet={srcSet}
              imageSizes={sizes}
            />
          </Head>
        )}
        <picture className={resolvedPictureClass}>
          <source media="(max-width: 767px)" type="image/webp" srcSet={mobileSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={srcSet} sizes={sizes} />
          <img
            src={fallbackSrc}
            alt={alt}
            className={className}
            width={width}
            height={height}
            {...priorityProps}
          />
        </picture>
      </>
    );
  }

  return (
    <>
      {priority && (
        <Head>
          <link rel="preload" as="image" href={fallbackSrc} />
        </Head>
      )}
      <img
        src={fallbackSrc}
        alt={alt}
        className={className}
        width={width}
        height={height}
        {...priorityProps}
      />
    </>
  );
}
