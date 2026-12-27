// Sahne 35 — kendi alımını kontrol et; sırada gelecek iki konu.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* defterdeki küçük karalama işareti kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 440, top: 552, width: 50, height: 42,
          background: "radial-gradient(closest-side, #F6F0DF 70%, rgba(246,240,223,0))" }} />
      </Kamera>
      <Not t={t} bas={K(0, "practical lesson")} metin="THE PRACTICAL LESSON" x={70} y={140} boyut={30} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "check")} satirlar={["ARE YOU", "FALLING", "SHORT?"]} x={66} y={250} boyut={92}
        renkler={[RENK.lacivert, RENK.lacivert, RENK.koyuYesil]} />
      <Ikon t={t} bas={K(0, "short")} ad="soru" x={130} y={610} boyut={96} zemin={RENK.altin} />
      <Not t={t} bas={K(1, "next part")} metin="COMING UP" x={1430} y={200} boyut={30} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1430} y={260} boyut={38} aralik={96} genislik={450} ogeler={[
        { bas: K(1, "how much"), metin: "HOW MUCH" },
        { bas: K(1, "medicine timing"), metin: "MEDICINE TIMING", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S35;
