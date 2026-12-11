import Image from "next/image";
import type { Screenshot } from "@/data/projects";
import { publicImageExists } from "@/lib/images";
import { CameraIcon } from "./icons";

/**
 * 스크린샷이 아직 없을 때 보이는 자리.
 * 실제 화면을 흉내 내지 않고, 어떤 파일을 어디에 넣으면 되는지만 알려 준다.
 */
export function ImageSlot({
  src,
  label,
  compact = false,
}: {
  src: string;
  label?: string;
  compact?: boolean;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 border border-dashed border-slot-line bg-slot px-4 py-6 text-center">
      <CameraIcon className="size-5 text-slot-ink" />
      <p className="text-[13px] font-medium text-slot-ink">
        {label ?? "스크린샷 자리"}
      </p>
      <code className="max-w-full truncate rounded bg-bg px-1.5 py-0.5 font-mono text-[10.5px] text-slot-ink">
        public{src}
      </code>
      {!compact && (
        <p className="mt-1 max-w-sm text-[11px] leading-relaxed text-slot-ink/85">
          이 경로에 캡처 파일을 넣으면 이 자리에 바로 표시됩니다.
        </p>
      )}
    </div>
  );
}

export function ScreenshotFrame({
  shot,
  priority = false,
}: {
  shot: Screenshot;
  priority?: boolean;
}) {
  const hasImage = publicImageExists(shot.src);
  const width = shot.width ?? 1600;
  const height = shot.height ?? 1000;
  // 세로로 긴 캡처를 칸 폭에 꽉 채우면 높이가 화면을 넘어 세로로 잘려 보인다.
  // 비율은 그대로 두고 높이만 화면에 맞춰 줄여 가운데에 놓는다.
  const isPortrait = height > width;

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative w-full bg-bg-soft">
        {hasImage ? (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 960px, 100vw"
            priority={priority}
            className={
              isPortrait
                ? "mx-auto block h-auto w-auto max-h-[80vh] max-w-full"
                : "h-auto w-full"
            }
          />
        ) : (
          <div className="aspect-[16/10]">
            <ImageSlot src={shot.src} label={shot.alt} />
          </div>
        )}
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-[13px] leading-relaxed text-muted">
        {shot.caption}
      </figcaption>
    </figure>
  );
}
