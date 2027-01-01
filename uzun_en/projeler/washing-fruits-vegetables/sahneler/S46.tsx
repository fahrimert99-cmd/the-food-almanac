// Sahne 46 — 65+ doğrulanmış vakaların yaklaşık yarısı hastaneye yatıyor.
import React from "react";
import { Baslik, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const MIKROP = [
    { m: "SALMONELLA", bas: K(0, "Salmonella"), x: 1150 },
    { m: "LISTERIA", bas: K(0, "Listeria"), x: 1440 },
    { m: "E. COLI", bas: K(0, "or E.") + 0.3, x: 1700 },
  ];
  const [sc, al] = pop(t, K(2, "extra care"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])} />
      <Baslik t={t} bas={K(0, "65")} metin="65 AND OLDER" x={1440} y={180} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "lab")} metin="lab confirmed foodborne illness" x={1440} y={240} hiza="orta" genislik={700} boyut={32} />
      {MIKROP.map((o) => {
        const [k, a] = pop(t, o.bas, 0.45);
        return (
          <div key={o.m} style={{ position: "absolute", left: o.x, top: 340, transform: `translate(-50%,0) scale(${k})`, opacity: a }}>
            <Hap metin={o.m} renk={RENK.mercan} boyut={26} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "nearly")} metin={b.satirlar[0]} x={1440} y={500} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "half")} vurgu={b.vurgu!} not={b.not} x={1440} y={580} boyut={130} genislik={600} />
      <div style={{ position: "absolute", left: 1440, top: 855, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="EXTRA CARE AT THE SINK" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S46;
