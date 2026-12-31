// Sahne 44
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Senkron hap (ekran koordinatı, x/y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [20, 30, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "salt substitutes")} capa={[340, 1000 - 250]} konum={[420, 915]} metin="SALT SUBSTITUTE" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "potassium")} metin={b.satirlar[0]} x={1430} y={170} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "salt substitutes")} metin={b.satirlar[1]} x={1430} y={286} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "replace")} metin="Replaces some of the sodium" x={1430} y={385} hiza="orta" boyut={30} genislik={600} />
      <AdimAkisi t={t} numarali={false} x={1430} y={480} boyut={36} adimlar={[
        { bas: K(1, "sodium"), metin: "SODIUM", renk: RENK.mercan },
        { bas: K(1, "potassium"), metin: "POTASSIUM", renk: RENK.yesil },
      ]} />
      <H t={t} bas={K(2, "sea salt")} x={1400} y={610} metin="SEA SALT" renk={RENK.gri} boyut={34} />
      <H t={t} bas={K(2, "pink salt")} x={1400} y={710} metin="PINK SALT" renk={RENK.mercan} boyut={34} />
      <Ikon t={t} bas={K(2, "not do this")} ad="carpi" zemin={RENK.mercan} x={1600} y={610} boyut={68} />
      <Ikon t={t} bas={K(2, "not do this") + 0.15} ad="carpi" zemin={RENK.mercan} x={1600} y={710} boyut={68} />
      <H t={t} bas={K(3, "new color")} x={1430} y={860} metin="NEW COLOR ≠ SUBSTITUTE" renk={RENK.altin} boyut={36} />
    </>
  );
};

export default S44;
