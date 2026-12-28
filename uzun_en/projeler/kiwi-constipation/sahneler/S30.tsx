// Sahne 30 — sınırlar: sağlıklı gönüllüler, 2002. İmza örtülür; masadaki meyveye kivi kesiti konur.
import React from "react";
import { BaslikBlok, Ikon, INTER, Img, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, staticFile } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = (bas: number, metin: string, y: number, ad: "onay" | "carpi", renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <>
        <Ikon t={t} bas={bas} ad={ad} x={110} y={y} boyut={84} zemin={renk} />
        <div style={{ position: "absolute", left: 172, top: y - 46, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
          fontFamily: INTER, fontWeight: 800, fontSize: 36, lineHeight: 1.28, color: RENK.murekkep, whiteSpace: "pre-line" }}>{metin}</div>
      </>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 45, 1780])}>
        {/* imza kalıntısı: hemen solundaki zemin dokusuyla örtülür */}
        <div style={{ position: "absolute", left: 1300, top: 988, width: 156, height: 48, overflow: "hidden",
          WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 100%)" }}>
          <Img src={staticFile("img/tam/30.jpg")} style={{ position: "absolute", width: 1920, height: 1080, left: -1168, top: -988 }} />
        </div>
        {/* kivi kesiti: tam/28 görselinden daire kırpım */}
        <div style={{ position: "absolute", left: 572, top: 457, width: 148, height: 148, borderRadius: "50%", overflow: "hidden",
          border: "3px solid #4A3A24", boxSizing: "border-box" }}>
          <Img src={staticFile("img/tam/28.jpg")} style={{ position: "absolute", width: 1920 * 1.12, height: 1080 * 1.12,
            left: 71 - 930 * 1.12, top: 71 - 492 * 1.12 }} />
        </div>
      </Kamera>
      {satir(K(0, "healthy"), "HEALTHY\nVOLUNTEERS", 250, "onay", RENK.yesil)}
      {satir(K(0, "not a constipated"), "NOT A CONSTIPATED\nGROUP", 420, "carpi", RENK.mercan)}
      <BaslikBlok t={t} bas={K(0, "how much it would help")} satirlar={["HOW", "MUCH", "HELP?"]} x={1690} y={300} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "2002")} vurgu="2002" not="older evidence" x={255} y={620} genislik={360} boyut={112} />
    </>
  );
};

export default S30;
