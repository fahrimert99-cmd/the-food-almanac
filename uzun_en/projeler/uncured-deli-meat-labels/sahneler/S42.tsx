// Sahne 42 — güvenli kural: fırındaki sandviç ortada, iki yanda yazı (düğme ve yan yazı kusurları örtülü).
import React from "react";
import { BaslikBlok, Baslik, Kamera, Panel, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKural = K(1, "safe rule");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [45, 26, 1830])}>
        {/* ön kapaktaki sahte yazı */}
        <div style={{ position: "absolute", left: 925, top: 748, width: 190, height: 52, borderRadius: 16, background: "#E3E0D7", filter: "blur(5px)" }} />
        <Parcaciklar t={t} bas={K(2, "Heat")} kaynak={[960, 620]} hedef={[960, 320]} adet={14} aralik={0.06} omur={1.1} kavis={-60} renk="#F2B94B" />
      </Kamera>
      <Panel a={1} taraf="sol" genislik={780} opak={0.99} />
      <Panel a={1} taraf="sag" genislik={720} opak={0.99} />
      <BaslikBlok t={t} bas={K(0, "experiment")} satirlar={["LAB", "EXPERIMENT"]} x={50} y={360} boyut={88} />
      <BaslikBlok t={t} bas={K(0, "not a study")} satirlar={["NOT A STUDY", "OF STORE BRANDS"]} x={52} y={650} boyut={50} renkler={[RENK.mercan, RENK.mercan]} />
      <BaslikBlok t={t} bas={tKural} satirlar={["SAME RULE,", "EVERY PACKAGE"]} x={1870} y={360} boyut={68} hiza="sag" />
      <Baslik t={t} bas={K(2, "Heat")} metin="HEAT IT." x={1870} y={660} boyut={140} hiza="sag" renk={RENK.mercan} />
    </>
  );
};

export default S42;
