// Sahne 39 — kol atardamarı daha iyi genişledi; beyin kan akışı değişmedi.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; x: number; ust: string; ana: string; renk: string }> = ({ t, bas, x, ust, ana, renk }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: 118, width: 600, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "10px 0 14px", textAlign: "center" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert, letterSpacing: 2 }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: 68, lineHeight: 1.2, color: renk }}>{ana}</div>
    </div>
  );
};

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* pencere x>=400: kablodaki tuhaf yaban mersini dışarıda kalır */}
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [400, 110, 1440], [412, 125, 1400])}>
        <Etiket t={t} bas={K(0, "artery")} capa={[1000, 500]} konum={[1000, 765]} metin="ARM ARTERY" renk={RENK.mercan} />
      </Kamera>
      <Kart t={t} bas={K(0, "did widen")} x={520} ust="ARM ARTERY" ana="WIDENED BETTER" renk={RENK.yesil} />
      <Kart t={t} bas={K(1, "blood flow")} x={1350} ust="BLOOD FLOW TO BRAIN" ana={t >= K(1, "did not change") ? "NO CHANGE" : "…"} renk={RENK.mercan} />
      {(() => {
        const [sc, al] = pop(t, K(1, "still unconfirmed"), 0.5);
        return (
          <div style={{ position: "absolute", left: 960, top: 300, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
            background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 32, whiteSpace: "nowrap" }}>
            EXPLANATION UNCONFIRMED
          </div>
        );
      })()}
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S39;
