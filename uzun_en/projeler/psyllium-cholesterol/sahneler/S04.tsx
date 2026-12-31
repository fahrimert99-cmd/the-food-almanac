import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, MARKA, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tNe = K(1, "what psyllium"), tNeden = K(1, "why");
  const aM = eout(ilerle(t, K(0, "Food"), 0.5)) * sol(t, c[1].bas - 0.15);
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#F6F3EC" }} />
      {/* görsel biraz küçültülüp yukarı alınır: kabuk yığını altyazının üstünde kalsın */}
      <Kamera gorsel="tam/04" sinirla={false} pencere={kameraYolu(t, s.sure, [-96, 50, 2112], [-66, 55, 2052])}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, boxShadow: "inset 0 0 90px 55px #F6F3EC" }} />
        <Etiket t={t} bas={K(1, "psyllium")} capa={[945, 920]} konum={[1550, 780]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: aM, position: "absolute", left: 90, top: 290, height: 6, width: 200, background: RENK.altin }} />
      <Baslik t={t} bas={K(0, "Food")} bitis={c[1].bas - 0.15} metin={MARKA.ad.toUpperCase()} x={86} y={380} boyut={68} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tNe} metin="WHAT IT" x={90} y={320} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "actually")} metin="ACTUALLY IS" x={90} y={440} boyut={104} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tNeden} metin="WHY IT BEHAVES" x={1850} y={320} boyut={76} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "differently")} metin="DIFFERENTLY" x={1850} y={420} boyut={96} hiza="sag" renk={RENK.altin} />
    </>
  );
};

export default S04;
