// Sahne 45 — 2. ipucu: kısa sürede iç, pipet ön dişlere daha az değdirir.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const SATIR = [
    { bas: K(1, "short time"), metin: "SHORT TIME", renk: RENK.yesil, ikon: "onay" as const, y: 500 },
    { bas: K(1, "nursing it"), metin: "ALL MORNING", renk: RENK.mercan, ikon: "carpi" as const, y: 620 },
  ];
  const tAz = K(2, "less contact");
  const [sc, al] = pop(t, tAz, 0.5);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 30, 1780])}>
        <Etiket t={t} bas={K(2, "straw")} capa={[665, 130]} konum={[880, 400]} metin="STRAW" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={0.15} metin={s.meta.baslik!.satirlar[0]} x={1080} y={230} boyut={112} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "instead of")} metin={s.meta.baslik!.not!} x={1086} y={310} boyut={40} />
      {SATIR.map((o) => (
        <React.Fragment key={o.metin}>
          <Ikon t={t} bas={o.bas} ad={o.ikon} x={1130} y={o.y} boyut={84} zemin={o.renk} />
          <div style={{ position: "absolute", left: 1195, top: o.y - 33, opacity: eout(ilerle(t, o.bas, 0.4)) }}>
            <Hap metin={o.metin} renk={o.renk} boyut={34} />
          </div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1086, top: 750, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="LESS TOOTH CONTACT" renk={RENK.yesil} boyut={38} />
      </div>
    </>
  );
};

export default S45;
