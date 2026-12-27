import React from "react";
import { Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 23 — kapsül sonuçları ve finansman.
const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tE = K(1, "An extract");
  const belir = (b: number) => eout(ilerle(t, b, 0.4));
  const AYLAR = [
    { metin: "3 MONTHS", bas: K(1, "at three months"), x: 1190, ad: "onay" as const, renk: RENK.yesil },
    { metin: "6 MONTHS", bas: K(1, "at six"), x: 1570, ad: "carpi" as const, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [80, 45, 1770])}>
        <Etiket t={t} bas={K(0, "powder capsules")} bitis={tE} capa={[610, 500]} konum={[480, 240]} metin="POWDER CAPSULES" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(0, "no clear benefit")} bitis={tE} capa={[720, 560]} konum={[720, 885]} metin="NO CLEAR BENEFIT" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <div style={{ position: "absolute", left: 640, top: 140, transform: "translateX(-50%)", opacity: belir(tE) }}>
        <Hap metin="EXTRACT · WORD RECOGNITION" renk={RENK.altin} boyut={32} />
      </div>
      {AYLAR.map((a) => (
        <React.Fragment key={a.metin}>
          <div style={{ position: "absolute", left: a.x, top: 140, opacity: belir(a.bas) }}><Hap metin={a.metin} renk={a.renk} boyut={30} /></div>
          <Ikon t={t} bas={a.bas + 0.2} ad={a.ad} x={a.x + 130} y={260} boyut={80} zemin={a.renk} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 960, top: 880, transform: "translateX(-50%)", opacity: belir(K(2, "maker funded")) }}>
        <Hap metin="FUNDED BY THE PRODUCT'S MAKER" renk={RENK.altin} boyut={32} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S23;
