import React from "react";
import { AdimAkisi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Üç ülke, gözlemsel bulgu, neden kanıtı değil
// sapın kendi görünümünde düz şerit: açık gri gövde, koyu kenar çizgileri
const yama = (x: number, y: number, w: number, h: number, aci: number) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${aci}deg)`,
    background: "linear-gradient(#5a534b 0%, #5a534b 14%, #d6cdbd 30%, #cbc1b0 70%, #5a534b 86%, #5a534b 100%)", filter: "blur(0.6px)" }} />
);
const ULKELER = [["Singapore", "SINGAPORE", 250], ["Japan", "JAPAN", 520], ["United States", "UNITED STATES", 840]] as const;
const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/60" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* gözlük sapındaki sahte yazı */}
        {yama(1027, 769, 58, 16, 3)}
        {yama(1481, 828, 128, 14, 2)}
      </Kamera>
      {ULKELER.map(([k, metin, x]) => (
        <AdimAkisi key={k} t={t} x={x} y={180} boyut={34} numarali={false} adimlar={[{ bas: K(0, k), metin, renk: RENK.lacivert }]} />
      ))}
      <Not t={t} bas={K(0, "more mushrooms")} bitis={K(1, "Those")} metin="More mushrooms, better scores" x={600} y={280} hiza="orta" genislik={900} boyut={40} agirlik={800} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "cannot prove")} vurgu="NOT PROOF" not="of cause" x={600} y={260} renk={RENK.mercan} genislik={500} boyut={92} />
    </>
  );
};
export default S60;
