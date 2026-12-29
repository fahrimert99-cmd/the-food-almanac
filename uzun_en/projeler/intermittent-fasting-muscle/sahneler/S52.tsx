// Sahne 52 — tansiyon ve kalp ilaçları: tuz / potasyum dengesi.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Baslik, AdimAkisi, Ikon, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* manşetteki sahte yazılar kumaş renginde yamayla örtülür */}
        {[[668, 484, 110, 80, "#7f9193", 14], [388, 620, 70, 54, "#eeede5", 28]].map(([x, y, w, h, r, a], i) => (
          <div key={i} style={{ position: "absolute", left: x as number, top: y as number, width: w as number, height: h as number,
            transform: `rotate(${a}deg)`, borderRadius: "50%", background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${r} 0%, ${r} 68%, ${r}00 100%)` }} />
        ))}
        <Etiket t={t} renk={RENK.lacivert} bas={K(0, "Blood pressure")} metin="BLOOD PRESSURE" capa={[520, 640]} konum={[330, 300]} />
        <Etiket t={t} renk={RENK.lacivert} bas={K(0, "medicines")} metin="HEART MEDICINES" capa={[1050, 280]} konum={[690, 170]} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} renk={RENK.lacivert} bas={K(1, "fasting")} metin="FASTING MAY UPSET" x={1520} y={220} boyut={70} hiza="orta" />
      <AdimAkisi t={t} x={1520} y={340} boyut={34} numarali={false} adimlar={[
        { bas: K(1, "salt"), metin: "SALT", renk: RENK.altin },
        { bas: K(1, "potassium"), metin: "POTASSIUM", renk: RENK.mercan },
      ]} />
      <Baslik t={t} bas={K(1, "balance")} metin="BALANCE" x={1520} y={440} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(0, "conversation")} ad="soru" x={1280} y={580} boyut={90} zemin={RENK.lacivert} bitis={K(1, "Harvard")} />
    </>
  );
};

export default S52;
