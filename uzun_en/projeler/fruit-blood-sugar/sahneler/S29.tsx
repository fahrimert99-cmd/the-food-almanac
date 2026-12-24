// Sahne 29 — tablolarda elma ≈36, portakal ≈43, muz ≈51: üçü de düşük.
import React from "react";
import { Baslik, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "All three");
  const rozet = [
    { ifade: "36", v: "≈36", ad: "apple", x: 480 },
    { ifade: "43", v: "≈43", ad: "orange", x: 950 },
    { ifade: "51", v: "≈51", ad: "banana", x: 1410 },
  ];
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])}>
        {rozet.map((r) => (
          <VurguRozet key={r.ad} t={t} bas={K(0, r.ifade)} vurgu={r.v} not={r.ad} x={r.x} y={828} boyut={70} genislik={240} renk={RENK.koyuYesil} />
        ))}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "international tables")} bitis={son - 0.3} metin="GLYCEMIC INDEX AVERAGES" x={960} y={160} boyut={44} agirlik={800} hiza="orta" genislik={900} />
      <Baslik t={t} bas={son} metin="ALL THREE: LOW" x={960} y={185} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S29;
