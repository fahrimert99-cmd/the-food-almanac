// Sahne 20 — kim olduğunuz: başta üst sayısı yüksek olanlar daha çok yanıt verdi.
import React from "react";
import { BaslikBlok, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, INTER, ilerle, eout } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUst = K(1, "higher"), tCok = K(1, "respond");
  const p = eout(ilerle(t, tCok, 0.7));
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])} />
      <BaslikBlok t={t} bas={K(0, "who")} satirlar={["WHO", "YOU ARE"]} x={70} y={250} boyut={110} />
      <VurguRozet t={t} bas={tUst} vurgu="HIGHER" not="top number at the start" x={1695} y={170} genislik={330} boyut={84} />
      <div style={{ position: "absolute", inset: 0, transform: "rotate(90deg)", transformOrigin: "1695px 430px" }}>
        <Ikon t={t} bas={tCok - 0.15} ad="ok" x={1695} y={430} boyut={86} zemin={RENK.altin} />
      </div>
      <div style={{ position: "absolute", left: 1695, top: 500, transform: `translate(-50%, ${(1 - p) * 24}px)`, opacity: p, textAlign: "center",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, lineHeight: 1.3, color: RENK.koyuYesil, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`, borderRadius: 24, padding: "14px 24px" }}>
        TENDED TO<br />RESPOND MORE
      </div>
    </>
  );
};

export default S20;
