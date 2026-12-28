// Sahne 55 — özet: 4 saat ara ve doktora bildirilecekler.
import React from "react";
import { Kamera, Liste, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(1, "Mention") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 40, 1800])} />
      <VurguRozet t={t} bas={K(0, "four hours")} bitis={iki} vurgu="4 HOURS" not="at least" x={1050} y={150} genislik={390} />
      <Not t={t} bas={K(0, "calcium")} bitis={iki} metin="CALCIUM + IRON" x={1050} y={90} hiza="orta" genislik={440} agirlik={800} />
      <Panel a={eout(ilerle(t, iki, 0.5))} genislik={1100} opak={0.99} />
      <Not t={t} bas={K(1, "Mention")} metin="MENTION THESE" x={1110} y={250} boyut={40} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1110} y={350} boyut={40} aralik={105} isaret="nokta" ogeler={[
        { bas: K(1, "heartburn"), metin: "HEARTBURN MEDICINES", renk: RENK.koyuYesil },
        { bas: K(1, "fiber"), metin: "FIBER SUPPLEMENTS", renk: RENK.koyuYesil },
        { bas: K(1, "new pills"), metin: "NEW PILLS", renk: RENK.koyuYesil },
      ]} />
      <Not t={t} bas={K(1, "doctor")} metin="To your doctor or pharmacist" x={1110} y={690} boyut={40} agirlik={800} />
    </>
  );
};

export default S55;
