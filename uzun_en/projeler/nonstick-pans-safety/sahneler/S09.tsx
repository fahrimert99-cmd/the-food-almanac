// Sahne 9 — manşetler boş kâğıtta; 2023 IARC sınıflaması.
import React from "react";
import { ANTON, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMan = K(0, "headlines"), t2023 = K(1, "2023"), tIarc = K(1, "International Agency"), tKar = K(1, "carcinogenic");
  const [sc, al] = pop(t, 0.05, 0.6);
  const pM = eout(ilerle(t, tMan, 0.5));
  const [sk, ak] = pop(t, tKar, 0.6);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        {/* boş kâğıdın üstüne manşet */}
        <div style={{ position: "absolute", left: 675, top: 660, transform: `translate(-50%,-50%) rotate(-12deg) scale(${sc})`, opacity: al, textAlign: "center", whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: ANTON, fontSize: 100, lineHeight: 1.05, color: RENK.lacivert }}>PFOA</div>
          <div style={{ fontFamily: ANTON, fontSize: 33, color: RENK.mercan, opacity: pM }}>ALARMING HEADLINES</div>
        </div>
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tIarc} />}
      <VurguRozet t={t} bas={t2023} vurgu="2023" x={1060} y={130} genislik={300} boyut={92} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1480, top: 800, transform: `translate(-50%,0) scale(${sk})`, opacity: ak, background: "#FCF8EC",
        border: `4px solid ${RENK.mercan}`, borderRadius: 24, padding: "10px 34px 14px", textAlign: "center", whiteSpace: "nowrap",
        boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.lacivert }}>IARC CLASSIFICATION</div>
        <div style={{ fontFamily: ANTON, fontSize: 62, lineHeight: 1.15, color: RENK.mercan }}>CARCINOGENIC</div>
        <div style={{ fontFamily: ANTON, fontSize: 36, color: RENK.lacivert }}>TO HUMANS</div>
      </div>
    </>
  );
};

export default S09;
