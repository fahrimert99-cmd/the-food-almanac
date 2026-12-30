// Sahne 20 — çalışmanın sınırları: küçük, kısa, sektör desteği.
import React from "react";
import { Baslik, Kamera, Liste, Not, Panel, SP, RENK, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = s.cumleler[2].bas;
  return (
    <>
      {/* büyüteç sağa alınır, sol tarafta liste */}
      <Kamera gorsel="tam/20" sinirla={false} pencere={kameraYolu(t, s.sure, [-160, 20, 1910], [-150, 30, 1860])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sol" genislik={780} />
      <Baslik t={t} bas={0.3} metin="WORTH KNOWING" x={70} y={250} boyut={90} renk={RENK.koyuYesil} />
      <Liste t={t} x={76} y={370} aralik={110} boyut={38} isaret="nokta" genislik={600} ogeler={[
        { bas: K(0, "small"), metin: "Small study", renk: RENK.altin },
        { bas: K(0, "short"), metin: "Short study", renk: RENK.altin },
        { bas: K(0, "US pistachio"), metin: "Partly paid by US pistachio growers", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(1, "does not erase")} bitis={son - 0.3} metin="The result still counts." x={80} y={740} boyut={38} genislik={600} />
      <Not t={t} bas={K(2, "Industry money")} metin="Industry money appears more than once in pistachio research." x={80} y={740}
        boyut={36} genislik={520} agirlik={800} />
    </>
  );
};

export default S20;
