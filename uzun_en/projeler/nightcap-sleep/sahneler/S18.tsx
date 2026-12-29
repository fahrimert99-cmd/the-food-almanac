// Sahne 18 — REM gecikir: solda kum saati, sağda başlık ve temsili gece şeridi.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = s.meta.baslik?.satirlar ?? ["REM", "PUSHED BACK"];
  const tIt = K(0, "push"), tDoz = K(0, "moderate"), tAz = K(0, "less REM");
  const aS = eout(ilerle(t, K(0, "first REM") - 0.2, 0.5));
  const kay = einout(ilerle(t, K(0, "later") - 0.2, 1.0));
  const kis_ = einout(ilerle(t, tAz, 0.9));
  const [sd, ad] = pop(t, tDoz, 0.5);
  const [sc, ac] = pop(t, K(1, "most consistent"), 0.5);
  const x0 = 1140, w = 680;
  const blok = (x: number, gen: number) => (
    <div style={{ position: "absolute", left: x, top: 0, width: gen, height: 56, borderRadius: 10, background: RENK.altin }} />
  );
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1840])}>
        <Etiket t={t} bas={tIt} bitis={tAz - 0.2} capa={[560, 760]} konum={[190, 690]} metin="DELAYED" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={tIt} satirlar={satirlar} x={1140} y={220} boyut={104} />
      <div style={{ position: "absolute", left: x0, top: 450, width: w, opacity: aS, fontFamily: INTER, fontWeight: 800 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 2, color: RENK.lacivert }}>
          <span>THE NIGHT →</span><span style={{ color: RENK.gri }}>ILLUSTRATIVE</span>
        </div>
        <div style={{ position: "relative", height: 56, marginTop: 14, background: "#E4DECF", borderRadius: 10 }}>
          {/* ilk REM sağa kayar, gece boyunca bloklar daralır */}
          {blok(110 + 120 * kay, 70 - 34 * kis_)}
          {blok(350 + 40 * kay, 90 - 42 * kis_)}
          {blok(540, 120 - 52 * kis_)}
        </div>
        <div style={{ marginTop: 14, fontSize: 28, color: RENK.altin }}>■ REM SLEEP</div>
      </div>
      <div style={{ position: "absolute", left: x0, top: 660, transform: `scale(${sd})`, transformOrigin: "0% 50%", opacity: ad,
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 28px",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep, whiteSpace: "nowrap" }}>
        MODERATE + HIGH DOSES: LESS REM
      </div>
      <div style={{ position: "absolute", left: x0, top: 780, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: ac,
        background: RENK.lacivert, borderRadius: 18, padding: "14px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30,
        color: "#fff", whiteSpace: "nowrap" }}>THE DELAY: A CONSISTENT FINDING</div>
    </>
  );
};

export default S18;
