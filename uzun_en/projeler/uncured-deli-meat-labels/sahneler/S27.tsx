// Sahne 27 — kalp hastalığı: solda görsel, sağda başlık + +%42; sonra "daha küçük artış".
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "smaller increase"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 44, 1810])}>
        <Etiket t={t} bas={K(0, "processed meat")} capa={[500, 700]} konum={[330, 905]} metin="PROCESSED MEAT" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1400} y={200} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "42 percent")} vurgu={b.vurgu!} not={b.not} x={1400} y={420} genislik={560} boyut={140} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1400, top: 720, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "14px 34px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>LATER ANALYSIS: SMALLER INCREASE</div>
    </>
  );
};

export default S27;
