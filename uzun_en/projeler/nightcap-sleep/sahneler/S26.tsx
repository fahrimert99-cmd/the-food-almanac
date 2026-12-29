// Sahne 26 — kadınlar daha fazla etkilenebilir; uyku için içmek uykuyu bozabilir. Yazılar solda.
import React from "react";
import { Baslik, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1830])} />
      <Panel a={eout(ilerle(t, 0.2, 0.6)) * 0.9} taraf="sol" genislik={640} />
      <Baslik t={t} bas={K(0, "women")} bitis={gec} metin="WOMEN" x={70} y={330} boyut={128} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "more affected")} bitis={gec} metin="MAY BE MORE" x={72} y={470} boyut={78} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "more affected") + 0.2} bitis={gec} metin="AFFECTED" x={72} y={570} boyut={78} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "than men")} bitis={gec} metin="than men" x={76} y={640} boyut={40} />
      {t >= gec && (
        <div style={{ opacity: sol(t, 1e9) }}>
          <Not t={t} bas={K(1, "drinking")} metin="DRINKING TO HELP" x={76} y={290} boyut={36} renk={RENK.altin} agirlik={800} />
          <Baslik t={t} bas={K(1, "poor sleep")} metin="POOR SLEEP" x={70} y={400} boyut={96} renk={RENK.lacivert} />
          <Baslik t={t} bas={K(1, "actually")} metin="CAN MAKE IT" x={70} y={530} boyut={80} renk={RENK.mercan} />
          <Baslik t={t} bas={K(1, "worse")} metin="WORSE" x={70} y={660} boyut={140} renk={RENK.mercan} />
        </div>
      )}
    </>
  );
};

export default S26;
