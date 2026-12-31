// Sahne 50 — böbrek hastalığı/taşı: önce uzmana sor; chia oksalattan zengin.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(1, "chia")} capa={[500, 560]} konum={[230, 340]} metin="CHIA" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "kidney disease")} satirlar={["KIDNEY", "DISEASE OR", "STONES?"]} x={1870} y={180} boyut={60} hiza="sag"
        bitis={K(1, "high in oxalate") - 0.2} />
      <div style={{ position: "absolute", left: 960, top: 872, transform: "translate(-50%,0)", opacity: eout(ilerle(t, K(0, "kidney doctor"), 0.5)),
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 32px",
        fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>Ask your kidney doctor or dietitian first</div>
      <VurguRozet t={t} bas={K(1, "high in oxalate")} vurgu="HIGH" not="in oxalate, a part of many stones" x={1700} y={150} genislik={330} boyut={96} renk={RENK.mercan} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "National")} />
    </>
  );
};

export default S50;
