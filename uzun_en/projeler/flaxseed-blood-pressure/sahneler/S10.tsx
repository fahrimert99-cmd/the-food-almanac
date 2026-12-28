// Sahne 10 — 2025 kılavuzu: evre 1 eşiği 130 / 80, tedavi hedefi ikisinin de altı.
import React from "react";
import { Baslik, INTER, Ikon, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHedef = K(1, "treatment goal"), tAlt = K(1, "below both");
  const a = eout(ilerle(t, tHedef, 0.5));
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        {/* bez üzerindeki sahte yazı karalamaları yumuşak yamayla örtülür */}
        {([[445, 915, 140, 56], [530, 952, 120, 44], [752, 890, 120, 52]] as const).map(([x, y, w, h]) => (
          <div key={x} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: "rotate(10deg)",
            background: "radial-gradient(ellipse 50% 50% at 50% 50%, #E8E5DC 0%, #E8E5DC 55%, rgba(232,229,220,0) 100%)" }} />
        ))}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2025")} />}
      <Baslik t={t} bas={K(0, "stage one")} metin="STAGE 1 STARTS" x={1420} y={200} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "starts at")} metin="AT 130 OR 80" x={1420} y={320} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "130")} vurgu="130" not="ON TOP" x={1220} y={430} genislik={340} boyut={120} renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "or 80")} metin="OR" x={1420} y={540} boyut={48} renk={RENK.gri} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "80 on")} vurgu="80" not="ON THE BOTTOM" x={1620} y={430} genislik={340} boyut={120} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1420, top: 710, transform: `translate(-50%, ${(1 - a) * 14}px)`, opacity: a,
        whiteSpace: "nowrap", background: "#FCF8EC", border: `4px solid ${RENK.yesil}`, borderRadius: 999, padding: "18px 40px",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 1.5, color: RENK.koyuYesil,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        TREATMENT GOAL<span style={{ opacity: eout(ilerle(t, tAlt, 0.4)) }}>: BELOW BOTH</span>
      </div>
      <Ikon t={t} bas={tAlt + 0.1} ad="onay" x={1420} y={865} boyut={96} />
    </>
  );
};

export default S10;
