import React from "react";
import { Baslik, Etiket, Hap, Ikon, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSos = K(1, "skip gravy");
  const [sc, al] = pop(t, tSos, 0.5);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "blackened")} capa={[1060, 655]} konum={[1580, 895]} metin="BLACKENED CRUST" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "cut away")} metin="CUT AWAY BURNT PARTS" x={1860} y={170} boyut={84} hiza="sag" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tSos} ad="carpi" x={90} y={900} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 160, top: 900, transform: `translate(0, -50%) scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="SKIP DRIPPING GRAVY" renk={RENK.mercan} boyut={32} />
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S46;
