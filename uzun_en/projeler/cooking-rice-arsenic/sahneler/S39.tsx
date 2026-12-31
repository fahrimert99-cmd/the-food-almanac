// Sahne 39 — aynı grupların ikinci analizi: beyaz/esmer pirinç ile kalp hastalığı ve inme arasında bağ yok.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "same groups") - 0.2, 0.5);
  return (
    <>
      <Kamera gorsel="tam/39" sinirla={false} pencere={kameraYolu(t, s.sure, [-30, -125, 2020], [-60, -140, 2060])}>
        {/* küçültülen görselin kenar izi zemine yumuşatılır */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, boxShadow: "inset 0 0 90px 60px #F6F3EC" }} />
        <Etiket t={t} bas={K(0, "white")} capa={[600, 470]} konum={[230, 330]} metin="WHITE RICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "brown")} capa={[1470, 530]} konum={[1710, 330]} metin="BROWN RICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "heart disease")} capa={[1240, 720]} konum={[1760, 860]} metin="HEART · STROKE" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 960, top: 112, opacity: al, transform: `translate(-50%, 0) scale(${sc})` }}>
        <Hap metin="SAME GROUPS, SECOND LOOK" renk={RENK.lacivert} />
      </div>
      <Baslik t={t} bas={K(0, "no link")} metin="NO LINK FOUND" x={960} y={240} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S39;
