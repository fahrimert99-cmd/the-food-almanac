// Sahne 44 — uyarı belirtileri: hemen tıbbi yardım.
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const M = RENK.mercan;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])} />
      {/* masanın sert sağ kenarını yumuşatır */}
      <Panel a={eout(ilerle(t, 0, 0.3))} genislik={1000} opak={1} />
      <Liste t={t} x={1260} y={150} aralik={86} boyut={38} isaret="nokta" genislik={600} ogeler={[
        { bas: K(0, "chest pain"), metin: "Chest pain", renk: M },
        { bas: K(0, "vomiting"), metin: "Vomiting", renk: M },
        { bas: K(0, "swallowing"), metin: "Trouble swallowing", renk: M },
        { bas: K(0, "breathing"), metin: "Trouble breathing", renk: M },
      ]} />
      <BaslikBlok t={t} bas={K(0, "get medical care")} satirlar={b.satirlar} x={1540} y={600} boyut={120} hiza="orta"
        renkler={[M, M]} />
      <Not t={t} bas={K(1, "wait")} metin="Don't wait to see if it passes" x={1540} y={830} hiza="orta" genislik={640} agirlik={800} />
    </>
  );
};

export default S44;
