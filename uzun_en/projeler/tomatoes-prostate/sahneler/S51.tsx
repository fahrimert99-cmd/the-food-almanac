// Sahne 51 — tavsiye 2018 tarihli, kişisel geçmiş önemli.
import React from "react";
import { Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "ask your doctor"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "your own history")} capa={[620, 640]} konum={[370, 440]} metin="YOUR HISTORY MATTERS" renk={RENK.koyuYesil} boyut={32} />
      </Kamera>
      <div style={{ position: "absolute", left: 1640, top: 850, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="ASK YOUR DOCTOR" renk={RENK.mercan} boyut={34} />
      </div>
      <VurguRozet t={t} bas={K(0, "2018")} vurgu="2018" not="when that advice is from" x={330} y={70} genislik={430} boyut={120} />
      <Not t={t} bas={K(0, "being updated")} metin="Now being updated" x={590} y={130} boyut={44} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S51;
