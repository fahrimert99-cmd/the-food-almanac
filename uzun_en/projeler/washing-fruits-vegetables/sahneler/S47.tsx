// Sahne 47 — çiğ filizler özel durum: yıkama yetmez, pişirerek ye.
import React from "react";
import { Baslik, BaslikBlok, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15, b2 = c[2].bas - 0.15;
  const HAPLAR = [
    { m: "WARM", bas: K(1, "warm"), x: 1330, renk: RENK.altin },
    { m: "HUMID", bas: K(1, "humid"), x: 1550, renk: RENK.altin },
    { m: "GERMS LOVE IT", bas: K(1, "germs"), x: 1440, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1820])} />
      {/* görseldeki filizler pişiyor: tek tek tür işaretlemek yerine adları başlığın altında */}
      {[{ m: "ALFALFA", bas: K(0, "alfalfa"), x: 1275 }, { m: "BEAN SPROUTS", bas: K(0, "bean"), x: 1600 }].map((o) => {
        const [k, a] = pop(t, o.bas, 0.45);
        return (
          <div key={o.m} style={{ position: "absolute", left: o.x, top: 570, transform: `translate(-50%,0) scale(${k})`, opacity: a * sol(t, b1) }}>
            <Hap metin={o.m} renk={RENK.yesil} boyut={32} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(0, "Raw")} bitis={b1} metin="RAW SPROUTS" x={1440} y={360} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "special")} bitis={b1} metin="A SPECIAL CASE" x={1440} y={485} boyut={72} renk={RENK.mercan} hiza="orta" />
      {HAPLAR.map((o, i) => {
        const [k, a] = pop(t, o.bas, 0.45);
        return (
          <div key={o.m} style={{ position: "absolute", left: o.x, top: i < 2 ? 260 : 360, transform: `translate(-50%,0) scale(${k})`, opacity: a * sol(t, b2) }}>
            <Hap metin={o.m} renk={o.renk} boyut={34} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "washing")} bitis={b2} metin="WASHING IS" x={1440} y={530} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "isn't")} bitis={b2} metin="NOT ENOUGH" x={1440} y={640} boyut={92} renk={RENK.mercan} hiza="orta" />
      <BaslikBlok t={t} bas={K(2, "advice")} satirlar={s.meta.baslik!.satirlar} x={1440} y={420} boyut={124} hiza="orta" />
      <Not t={t} bas={K(2, "cooked")} metin="eat them cooked" x={1440} y={640} hiza="orta" genislik={600} boyut={42} />
    </>
  );
};

export default S47;
