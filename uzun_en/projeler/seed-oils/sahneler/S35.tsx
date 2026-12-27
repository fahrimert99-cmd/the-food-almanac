// Sahne 35 — kızarmış yiyecek: 2021 gözlemsel analiz, +%28 büyük kalp-damar olayı riski (ilişki).
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t28 = K(1, "28 percent");
  const aAz = eout(ilerle(t, K(1, "those eating the least"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "Fried food")} capa={[640, 290]} konum={[980, 180]} metin="FRIED FOOD" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} bas={K(1, "A 2021")} />
      <Baslik t={t} bas={0.4} metin={b.satirlar[0]} x={1460} y={270} boyut={140} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "observational studies")} metin="Analysis of observational studies" x={1460} y={370} hiza="orta" boyut={32} genislik={700} />
      <VurguRozet t={t} bas={t28} vurgu={b.vurgu!} not="higher risk, most vs. least fried food" x={1460} y={450} genislik={620} boyut={170} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "major heart")} metin="Major heart and circulation events" x={1460} y={760} hiza="orta" boyut={34} genislik={700} agirlik={800} />
      <div style={{ position: "absolute", left: 1460, top: 830, transform: "translateX(-50%)", opacity: aAz, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 700, fontSize: 30, color: RENK.gri }}>an association, not proof</div>
    </>
  );
};

export default S35;
