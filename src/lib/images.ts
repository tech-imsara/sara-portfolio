import fs from "node:fs";
import path from "node:path";

/**
 * public/ 아래에 실제 파일이 있는지 빌드 시점에 확인한다.
 * 스크린샷을 넣기 전에는 안내용 슬롯을, 넣은 뒤에는 실제 이미지를 그리기 위한 판단.
 */
export function publicImageExists(src: string): boolean {
  if (!src.startsWith("/")) return false;

  try {
    const filePath = path.join(process.cwd(), "public", src);
    return fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}
