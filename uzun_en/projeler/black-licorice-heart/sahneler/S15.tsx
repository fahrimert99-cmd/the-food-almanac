// Sahne 15 — tek kişi, çok büyük miktar: olağan riski ölçmez, ama birikimin gücünü gösterir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eback, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const ikinci = c[1].bas - 0.1;
  const tGun = K(1, "day after day");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [40, 40, 1840], [100, 90, 1720])}>
        <Etiket t={t} bas={K(0, "very large amount")} capa={[550, 420]} konum={[320, 300]} metin="VERY LARGE AMOUNT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "ordinary")} bitis={ikinci} capa={[1405, 580]} konum={[1420, 290]} metin="ONE SMALL PIECE" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "one person")} bitis={ikinci} satirlar={["ONE PERSON"]} x={960} y={130} boyut={100} hiza="orta" />
      <Not t={t} bas={K(0, "not measure")} bitis={ikinci} metin="not a measure of ordinary risk" x={960} y={890} hiza="orta" boyut={38} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "how strong")} satirlar={["IT BUILDS UP"]} x={960} y={130} boyut={100} hiza="orta" renkler={[RENK.koyuYesil]} />
      {/* gün gün birikim: küçük bloklar yükselir (şematik) */}
      {[0, 1, 2, 3, 4].map((i) => {
        const p = eback(ilerle(t, tGun + i * 0.18, 0.4));
        if (p <= 0) return null;
        const h = (40 + i * 28) * p;
        return <div key={i} style={{ position: "absolute", left: 1300 + i * 76, top: 300 - h, width: 58, height: h, borderRadius: 10,
          background: RENK.lacivert }} />;
      })}
      <Not t={t} bas={tGun} metin="DAY AFTER DAY · ILLUSTRATIVE" x={1481} y={312} hiza="orta" boyut={22} agirlik={800} genislik={420} />
    </>
  );
};

export default S15;
