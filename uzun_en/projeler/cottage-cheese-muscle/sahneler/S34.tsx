// Sahne 34 — güç artışı: sandalye solda, sağda %113'e karşı %3; içecek tek başına değiştirmedi.
import React from "react";
import { Baslik, CubukGrafik, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t113 = K(0, "113"), tYok = K(1, "Without exercise"), t3 = K(1, "3"), tIc = K(2, "nutrition drink"), tMove = K(2, "did not");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <Baslik t={t} bas={K(0, "strength")} bitis={tYok - 0.3} metin={b.satirlar.join(" ")} x={1400} y={260} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ opacity: sol(t, tYok - 0.3) }}>
        <VurguRozet t={t} bas={t113} vurgu={b.vurgu!} not={b.not} x={1400} y={400} genislik={620} boyut={190} />
      </div>
      <div style={{ opacity: sol(t, tIc - 0.3) }}>
        {t > tYok - 0.1 && (
          <>
            <Baslik t={t} bas={tYok} metin="STRENGTH CHANGE" x={1400} y={170} boyut={72} renk={RENK.lacivert} hiza="orta" />
            <CubukGrafik t={t} bas={tYok} x={1040} y={380} w={720} h={450} maks={125} cubuklar={[
              { etiket: "EXERCISE", deger: 113, metin: "≈113%", renk: RENK.koyuYesil, bas: tYok },
              { etiket: "NO EXERCISE", deger: 3, metin: "≈3%", renk: RENK.mercan, bas: t3 - 0.4 },
            ]} />
          </>
        )}
      </div>
      <Baslik t={t} bas={tIc} metin="NUTRITION DRINK" x={1400} y={330} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tIc + 0.3} metin="ON ITS OWN" x={1400} y={450} boyut={70} renk={RENK.altin} hiza="orta" />
      <Ikon t={t} bas={tMove} ad="carpi" x={1400} y={620} boyut={150} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "main results") - 0.2} metin="MAIN RESULTS DID NOT MOVE" x={1400} y={780} boyut={56} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S34;
