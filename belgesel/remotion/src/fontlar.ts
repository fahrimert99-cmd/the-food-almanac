import { continueRender, delayRender, staticFile } from "remotion";
// Inter (OFL) yüklenmeden kare çizilmez.
const bekle = delayRender("fontlar");
const yukle = (dosya: string, agirlik: string) =>
  new FontFace("Inter", `url(${staticFile(`fonts/${dosya}`)})`, { weight: agirlik }).load().then((f) => { document.fonts.add(f); });
Promise.all([yukle("Inter-Medium.otf", "500"), yukle("Inter-Bold.otf", "700")]).then(() => continueRender(bekle));
export const INTER = "Inter, sans-serif";
