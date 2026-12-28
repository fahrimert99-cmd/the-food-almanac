// Sahne 40 — yemek bir ekip; kılavuzun diğer önerileri.
import React from "react";
import { AbsoluteFill, BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Panel, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      {/* görsel sola alınır, sağda liste için yer açılır */}
      <Kamera gorsel="tam/40" sinirla={false} pencere={kameraYolu(t, s.sure, [20, -120, 2700], [40, -110, 2620])}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080,
          boxShadow: `inset 0 0 50px 30px ${kagit(1)}` }} />
        <Etiket t={t} bas={K(1, "vegetables")} capa={[1330, 230]} konum={[1600, 110]} metin="VEGETABLES" renk={RENK.yesil} boyut={38} />
        <Etiket t={t} bas={K(1, "fruit")} capa={[760, 450]} konum={[260, 190]} metin="FRUIT" renk={RENK.yesil} boyut={38} />
        <Etiket t={t} bas={K(1, "beans")} capa={[450, 900]} konum={[200, 670]} metin="BEANS" renk={RENK.altin} boyut={38} />
        <Etiket t={t} bas={K(1, "whole grains")} capa={[1500, 720]} konum={[1590, 490]} metin="WHOLE GRAINS" renk={RENK.altin} boyut={38} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.5))} genislik={680} opak={0.98} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "works")} satirlar={["FOOD WORKS", "AS A TEAM"]} x={1630} y={200} boyut={86} hiza="orta" />
      <Liste t={t} x={1400} y={420} aralik={104} boyut={34} isaret="onay" genislik={490} ogeler={[
        { bas: K(1, "less sodium"), metin: "Less sodium" },
        { bas: K(1, "staying active"), metin: "Staying active" },
        { bas: K(1, "healthy weight"), metin: "A healthy weight" },
        { bas: K(1, "DASH"), metin: "DASH eating pattern", renk: RENK.altin },
      ]} />
    </AbsoluteFill>
  );
};

export default S40;
