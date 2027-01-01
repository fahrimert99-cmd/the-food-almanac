// Sahne 8 — 150 lb için günlük protein; tüm besinlerden; böbrek uyarısı.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol, INTER } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const tTum = K(1, "all your food"), tBob = K(2, "kidney disease");
  const [sn, an] = pop(t, K(1, "not from"), 0.5);
  const aKart = eout(ilerle(t, tBob, 0.5));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1860])}>
        {/* peçetedeki sahte yazı örtülür */}
        <div style={{ position: "absolute", left: 778, top: 330, width: 175, height: 62, transform: "rotate(-12deg)",
          background: "radial-gradient(ellipse closest-side, #E4E2DC 60%, rgba(228,226,220,0) 100%)" }} />
        <Etiket t={t} bas={tTum} bitis={c[2].bas - 0.2} capa={[380, 545]} konum={[190, 400]} metin="EGGS" renk={RENK.altin} />
        <Etiket t={t} bas={tTum + 0.3} bitis={c[2].bas - 0.2} capa={[620, 680]} konum={[470, 900]} metin="FISH" renk={RENK.yesil} />
        <Etiket t={t} bas={tTum + 0.6} bitis={c[2].bas - 0.2} capa={[1240, 540]} konum={[1660, 520]} metin="BEANS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "150")} bitis={c[2].bas - 0.25} metin={b.satirlar[0]} x={70} y={195} boyut={120} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "68")} vurgu={b.vurgu!} not={b.not} x={1420} y={112} genislik={440} />
      {an * sol(t, c[2].bas - 0.2) > 0 && (
        <div style={{ position: "absolute", left: 850, top: 190, transform: `translate(-50%,-50%) scale(${sn})`, opacity: an * sol(t, c[2].bas - 0.2) }}>
          <Hap metin="NOT A SUPPLEMENT ALONE" renk={RENK.mercan} boyut={28} />
        </div>
      )}
      {aKart > 0 && (
        <div style={{ position: "absolute", left: 60, top: 130, width: 800, opacity: aKart, transform: `translateY(${(1 - aKart) * 14}px)`,
          background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "18px 24px 18px 134px",
          boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, color: RENK.lacivert }}>
          <div style={{ fontSize: 40, fontWeight: 800 }}>KIDNEY DISEASE?</div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>The target may be different</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: RENK.altin, marginTop: 4, opacity: eout(ilerle(t, K(2, "come to that"), 0.4)) }}>MORE ON THIS LATER</div>
        </div>
      )}
      <Ikon t={t} bas={tBob + 0.15} ad="uyari" x={128} y={206} zemin={RENK.mercan} />
    </>
  );
};

export default S08;
