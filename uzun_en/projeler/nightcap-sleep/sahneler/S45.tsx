// Önemli istisna: aniden bırakma, doktora danış.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const yama = (cx: number, cy: number, rgb: string) => (
  <div style={{ position: "absolute", left: cx - 34, top: cy - 40, width: 68, height: 80,
    background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgb(${rgb}) 0%, rgb(${rgb}) 62%, rgba(${rgb},0) 100%)` }} />
);

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        {/* duvardaki sahte harfler örtülür */}
        {yama(461, 262, "234,231,212")}
        {yama(63, 463, "207,219,207")}
        <Etiket t={t} bas={K(2, "doctor")} capa={[340, 490]} konum={[700, 250]} metin="YOUR DOCTOR" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1100, top: 0, width: 820, height: 1080, background: `linear-gradient(to right, ${kagit(0)}, ${kagit(0.85)} 18%)` }} />
      <BaslikBlok t={t} bas={K(0, "important")} satirlar={s.meta.baslik!.satirlar} x={1240} y={180} boyut={116} renkler={[RENK.mercan, RENK.lacivert]} />
      <Not t={t} bas={K(1, "heavily")} metin="Drinking heavily or every day?" x={1240} y={410} boyut={38} agirlik={800} genislik={640} />
      <VurguRozet t={t} bas={K(1, "do not stop")} vurgu="DON'T STOP" not="suddenly, on your own" x={1520} y={490} genislik={520} boyut={86} renk={RENK.mercan} />
      <Ikon t={t} bas={K(2, "Alcohol")} ad="uyari" x={1290} y={770} zemin={RENK.mercan} />
      <Not t={t} bas={K(2, "withdrawal")} metin="Alcohol withdrawal can be dangerous" x={1360} y={728} boyut={34} agirlik={800} genislik={500} />
      <Not t={t} bas={K(2, "talk")} metin="Talk to your doctor first" x={1240} y={855} boyut={42} agirlik={800} renk={RENK.koyuYesil} genislik={640} />
    </>
  );
};

export default S45;
