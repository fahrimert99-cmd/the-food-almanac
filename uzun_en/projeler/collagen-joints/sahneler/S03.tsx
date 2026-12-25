// Sahne 3 — boş takvim sayfasına "kendi dizinde dene".
import React from "react";
import { Baslik, Etiket, IkonYol, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
      <Etiket t={t} bas={K(0, "end")} capa={[470, 760]} konum={[300, 250]} metin="COLLAGEN" renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "test")} metin="TEST IT" x={1180} y={350} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "your own")} metin="ON YOUR KNEES" x={1180} y={500} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      {[0, 1, 2, 3, 4].map((i) => {
        const [sc, al] = pop(t, K(0, "test") + 0.2 + i * 0.15, 0.4);
        const [so, ao] = pop(t, K(0, "knees") + i * 0.08, 0.35);
        return (
          <div key={i} style={{ position: "absolute", left: 915 + i * 112, top: 620, width: 84, height: 84, borderRadius: 14,
            border: `4px solid ${RENK.lacivert}`, opacity: al, transform: `scale(${sc})`, display: "flex", alignItems: "center",
            justifyContent: "center" }}>
            {i === 0 && <div style={{ opacity: ao, transform: `scale(${so})` }}><IkonYol ad="onay" boyut={60} renk={RENK.yesil} /></div>}
          </div>
        );
      })}
    </Kamera>
  );
};

export default S03;
