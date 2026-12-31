// Sahne 30 — 2001 çalışması: 50–200 g; meyan arttıkça üst sayı yükseldi (temsili).
import React from "react";
import { ANTON, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEgri = K(1, "The more") - 0.1;
  const a = eout(ilerle(t, tEgri, 0.5));
  const boylar = [60, 108, 156, 204];
  const bas = [K(1, "The more"), K(1, "licorice"), K(1, "the top number"), K(1, "climb")];
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])} />
      <VurguRozet t={t} bas={K(0, "50 to 200")} bitis={tEgri - 0.1} vurgu="50–200 g" not="of licorice a day" x={480} y={200} genislik={520} boyut={120} />
      <VurguRozet t={t} bas={K(0, "healthy volunteers")} bitis={tEgri - 0.1} vurgu="HEALTHY" not="volunteers" x={480} y={440} genislik={360} boyut={60} renk={RENK.yesil} />
      <div style={{ position: "absolute", left: 90, top: 150, width: 760, height: 405, opacity: a * sol(t, 1e9), background: "#FCF8EC",
        border: `3px solid ${RENK.lacivert}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ position: "absolute", left: 40, top: 24, fontFamily: ANTON, fontSize: 48, color: RENK.koyuYesil }}>TOP NUMBER</div>
        <div style={{ position: "absolute", right: 30, top: 36, fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 2,
          color: RENK.altin, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "5px 16px" }}>ILLUSTRATIVE</div>
        {boylar.map((h, i) => (
          <div key={i} style={{ position: "absolute", left: 80 + i * 160, bottom: 84, width: 110, height: h * eout(ilerle(t, bas[i], 0.6)),
            background: RENK.mercan, borderRadius: "10px 10px 0 0" }} />
        ))}
        <div style={{ position: "absolute", left: 50, right: 50, bottom: 80, height: 4, background: RENK.murekkep }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 24, textAlign: "center", fontFamily: INTER, fontWeight: 800,
          fontSize: 28, color: RENK.lacivert }}>MORE LICORICE →</div>
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S30;
