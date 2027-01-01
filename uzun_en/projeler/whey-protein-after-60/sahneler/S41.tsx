// Sahne 41 — sağlıklı böbrekler: derleme sonucu ve kesinlik düzeyi.
import React from "react";
import { BaslikBlok, Hap, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Satir: React.FC<{ t: number; bas: number; x: number; y: number; children: React.ReactNode }> = ({ t, bas, x, y, children }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>{children}</div>
  );
};

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        {/* ortadaki nefes borusuna benzeyen boru (akciğer gibi görünüyordu) kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 496, top: 0, width: 116, height: 734,
          background: "linear-gradient(to right, rgba(245,240,226,0), #F5F0E2 7%, #F5F0E2 93%, rgba(245,240,226,0))" }} />
        <div style={{ position: "absolute", left: 455, top: 0, width: 180, height: 118, background: "#F5F0E2" }} />
        {/* yığının tepesi toz rengiyle tamamlanır */}
        <div style={{ position: "absolute", left: 500, top: 712, width: 112, height: 66, borderRadius: "50%",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F0EAD4 0%, #F0EAD4 65%, rgba(240,234,212,0) 100%)" }} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Satir t={t} bas={K(0, "28 studies")} x={1430} y={150}><Hap metin="REVIEW OF 28 STUDIES" renk={RENK.altin} boyut={28} /></Satir>
      <BaslikBlok t={t} bas={K(0, "without kidney disease")} satirlar={b.satirlar} x={1430} y={260} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "1,358")} vurgu={b.vurgu!} not={b.not} x={1430} y={445} genislik={480} />
      <Satir t={t} bas={K(0, "did not change")} x={1430} y={690}><Hap metin="HIGHER vs LOWER PROTEIN" renk={RENK.yesil} boyut={28} /></Satir>
      <Not t={t} bas={K(0, "kidney filtering")} metin="Kidney filtering: no different change" x={1430} y={732} hiza="orta" boyut={32} genislik={800} agirlik={800} />
      <Satir t={t} bas={K(1, "short")} x={1430} y={835}><Hap metin="MANY STUDIES SHORT" renk={RENK.mercan} boyut={28} /></Satir>
      <Satir t={t} bas={K(1, "certainty")} x={1430} y={915}><Hap metin="CERTAINTY: VERY LOW" renk={RENK.mercan} boyut={28} /></Satir>
    </>
  );
};

export default S41;
