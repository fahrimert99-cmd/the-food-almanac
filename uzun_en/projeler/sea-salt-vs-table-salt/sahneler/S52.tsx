// Sahne 52: 4. adım — markaları karşılaştır.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "lower sodium"), 0.5);
  const [sc2, al2] = pop(t, K(1, "no salt added"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* kavanoz etiketindeki bozuk yazı örtülür */}
        <div style={{ position: "absolute", left: 1000, top: 412, width: 120, height: 58, background: "#EFD9A2", borderRadius: 14,
          transform: "rotate(10deg)", boxShadow: "0 0 6px 4px #EFD9A2" }} />
        <Etiket t={t} bas={K(1, "bread")} capa={[540, 260]} konum={[250, 250]} metin="BREAD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "soup")} capa={[860, 390]} konum={[800, 140]} metin="SOUP" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "sauces")} capa={[1140, 330]} konum={[1590, 260]} metin="SAUCES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "deli meat")} capa={[1225, 505]} konum={[1660, 520]} metin="DELI MEAT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0.05} metin="STEP 4" x={70} y={480} boyut={34} renk={RENK.altin} font="inter" aralik={7} />
      <Baslik t={t} bas={K(1, "Compare")} metin="COMPARE" x={66} y={565} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "brands")} metin="BRANDS" x={66} y={660} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 70, top: 760, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%" }}>
        <Hap metin="LOWER SODIUM" renk={RENK.yesil} boyut={26} />
      </div>
      <div style={{ position: "absolute", left: 70, top: 840, opacity: al2, transform: `scale(${sc2})`, transformOrigin: "0% 50%" }}>
        <Hap metin="NO SALT ADDED" renk={RENK.yesil} boyut={26} />
      </div>
    </>
  );
};

export default S52;
