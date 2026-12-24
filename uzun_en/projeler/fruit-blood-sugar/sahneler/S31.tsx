// Sahne 31 — 50 g karbonhidrat = dört bardaktan fazla karpuz.
// tam/31'deki kaplarda bozuk yazı var; onun yerine tam/32'deki temiz bardak kesip çoğaltılıyor.
import React from "react";
import { AbsoluteFill, Baslik, Img, RENK, SP, VurguRozet, einout, ilerle, kelimeZamani, pop, staticFile } from "../kutuphane";

// bardak dış hattı (tam/32 görsel koordinatı): tabak ve çatal dışarıda
const HAT = [[322, 372], [345, 320], [420, 292], [470, 300], [530, 238], [640, 296], [690, 300], [745, 345], [788, 405], [770, 480],
  [726, 690], [695, 755], [620, 785], [510, 787], [430, 768], [402, 735], [370, 540], [345, 470]];
const X0 = 320, Y0 = 235, W = 470, H = 555, O = 0.66;

const Bardak: React.FC<{ t: number; bas: number; x: number; buyut?: number }> = ({ t, bas, x, buyut = 1 }) => {
  const [sc, a] = pop(t, bas, 0.5);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - (W * O) / 2, top: 540, width: W * O, height: H * O, opacity: a, transform: `scale(${sc * buyut})`, transformOrigin: "50% 80%",
      filter: "drop-shadow(0 12px 12px rgba(48,40,34,0.28))" }}>
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        clipPath: `polygon(${HAT.map(([px, py]) => `${(px - X0) * O}px ${(py - Y0) * O}px`).join(",")})` }}>
        <Img src={staticFile("img/tam/32.jpg")} style={{ position: "absolute", width: 1920 * O, height: 1080 * O, left: -X0 * O, top: -Y0 * O }} />
      </div>
    </div>
  );
};

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bir = K(2, "watermelon");
  const dort = K(2, "four");
  const kay = einout(ilerle(t, bir - 0.3, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={K(0, "Not so")} metin="NOT SO FAST" x={960} y={170} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "50 grams")} vurgu="50 g" not="carbohydrate used to measure" x={960 - 360 * kay} y={260} boyut={100} genislik={520} />
      <VurguRozet t={t} bas={K(2, "more than")} vurgu="4+ CUPS" not="of watermelon" x={1320} y={260} boyut={100} genislik={460} renk={RENK.mercan} />
      <Bardak t={t} bas={0.1} x={960 - 690 * kay} buyut={1.25 - 0.25 * kay} />
      <Bardak t={t} bas={bir} x={615} />
      <Bardak t={t} bas={(bir + dort) / 2} x={960} />
      <Bardak t={t} bas={dort} x={1305} />
      <Baslik t={t} bas={dort + 0.3} metin="+" x={1650} y={720} boyut={200} hiza="orta" renk={RENK.mercan} />
    </AbsoluteFill>
  );
};

export default S31;
