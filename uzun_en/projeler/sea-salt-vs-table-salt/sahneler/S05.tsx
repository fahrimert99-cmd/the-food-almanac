import React from "react";
import { Etiket, GorselKart, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Deniz suyu görselde; maden ve ince öğütme küçük kartlarda. Alttaki sahte imza pencere dışında.
const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPink = K(1, "Pink Himalayan");
  const tTable = K(2, "Table salt");
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [170, 90, 1580], [220, 110, 1500])}>
        <Etiket t={t} bas={K(0, "Sea salt")} bitis={tPink - 0.15} capa={[700, 540]} konum={[560, 300]} metin="SEAWATER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "evaporating")} bitis={tPink - 0.15} capa={[1060, 720]} konum={[1220, 320]} metin="EVAPORATION" renk={RENK.lacivert} />
        <Parcaciklar t={t} bas={K(0, "evaporating")} kaynak={[900, 740]} hedef={[900, 400]} yayilma={700} hedefYayilma={500} kavis={-40} renk="#FFFFFF" adet={24} boyut={7} />
      </Kamera>
      <GorselKart t={t} bas={tPink} gorsel="tam/06" x={560} y={520} w={600} h={450} aci={-2} kirp={[60, 310, 920, 955]} etiket="MINED: PINK SALT" />
      <GorselKart t={t} bas={tTable} gorsel="tam/02" x={1360} y={520} w={600} h={450} aci={2} kirp={[980, 300, 1600, 765]} etiket="TABLE SALT: VERY FINE" />
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <Etiket t={t} bas={K(1, "traces of minerals")} bitis={tTable - 0.1} capa={[450, 470]} konum={[450, 180]} metin="TRACE MINERALS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "rosy color")} bitis={tTable - 0.1} capa={[420, 565]} konum={[180, 870]} metin="ROSY COLOR" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S05;
