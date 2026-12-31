// Sahne 18 — FDA sağlık beyanı: raf ortada, iki yanda açıklamalar.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kosul: React.FC<{ t: number; bas: number; y: number; metin: string }> = ({ t, bas, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1700, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={24} />
    </div>
  );
};

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "psyllium foods")} capa={[1320, 540]} konum={[1660, 200]} metin="PSYLLIUM FOODS" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "Food and Drug")} />
      <Baslik t={t} bas={K(0, "may reduce")} metin="MAY REDUCE" x={260} y={380} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "risk")} metin="HEART DISEASE" x={260} y={476} boyut={70} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(0, "risk") + 0.1} metin="RISK" x={260} y={566} boyut={70} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "as part of")} metin="as part of a diet" genislik={420} x={1700} y={580} hiza="orta" boyut={32} agirlik={800} />
      <Kosul t={t} bas={K(0, "saturated")} y={650} metin="LOW SATURATED FAT" />
      <Kosul t={t} bas={K(0, "cholesterol")} y={740} metin="LOW CHOLESTEROL" />
    </>
  );
};

export default S18;
