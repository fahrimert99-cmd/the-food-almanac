// Sahne 13 — hayvan deneyleri: tümörler, kanıt, süren araştırma.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// mikroskobun tepesi filigran bölgesine giriyor
export const ayar = { filigran: false };

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tTum = K(0, "tumors"), tKanit = K(1, "solid"), tKosul = K(1, "under the right"), tAjans = K(2, "health agencies");
  const tSofra = K(2, "dinner table");
  const s1 = c[1].bas - 0.15, s2 = c[2].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1800], [30, 0, 1770])}>
        <Etiket t={t} bas={tAjans} capa={[1500, 620]} konum={[1150, 300]} metin="STILL BEING STUDIED" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: sol(t, s1) }}>
        <Baslik renk={RENK.lacivert} t={t} bas={0.15} metin="ANIMAL STUDIES" x={760} y={150} boyut={90} hiza="orta" />
        <Baslik t={t} bas={tTum} metin="tumors in several organs" x={760} y={245} boyut={40} hiza="orta" font="inter" agirlik={800}
          renk={RENK.mercan} />
      </div>
      <div style={{ opacity: sol(t, s2) }}>
        <Ikon t={t} bas={tKanit} ad="onay" x={325} y={165} />
        <Baslik t={t} bas={tKanit} metin="SOLID EVIDENCE" x={800} y={165} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
        <Not t={t} bas={tKosul} metin="in animals, under the right conditions" x={800} y={230} boyut={32} hiza="orta" genislik={800} />
      </div>
      <div style={{ opacity: eout(ilerle(t, tSofra, 0.5)) }}>
        <Baslik renk={RENK.lacivert} t={t} bas={tSofra} metin="AT THE DINNER TABLE" x={700} y={180} boyut={80} hiza="orta" />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S13;
