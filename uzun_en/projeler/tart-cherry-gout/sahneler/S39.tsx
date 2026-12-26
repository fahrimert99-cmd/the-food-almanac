// Sahne 39 — 12 haftalık deneme: 37 kişi, günde iki bardak.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        <Etiket t={t} bas={K(0, "two cups")} metin="ABOUT 2 CUPS A DAY" capa={[450, 420]} konum={[420, 170]} renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "12-week")} satirlar={["12 WEEKS"]} x={1540} y={260} boyut={130} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "37 adults")} metin="37 ADULTS" x={1540} y={380} hiza="orta" boyut={56} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "65")} satirlar={["AGES 65–80"]} x={1540} y={530} boyut={100} hiza="orta" />
      <ZHap t={t} bas={K(0, "tart cherry juice")} metin="TART CHERRY JUICE" x={1540} y={690} />
      <Not t={t} bas={K(0, "or a matched")} metin="vs" x={1540} y={740} hiza="orta" boyut={30} />
      <ZHap t={t} bas={K(0, "matched drink")} metin="MATCHED DRINK" x={1540} y={830} />
    </>
  );
};

export default S39;
