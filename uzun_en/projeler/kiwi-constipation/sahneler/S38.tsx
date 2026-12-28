// Sahne 38 — BDA kılavuzu: 75 deneme, günde 2–3 kivi.
import React from "react";
import { BaslikBlok, GorselKart, Hap, KaynakEtiketi, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  const b1 = K(1, "kiwi made");
  const [sc, al] = pop(t, K(0, "eirini"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1820])}>
        {/* cilt sırtlarındaki sahte yazılar bulanıklaştırılır */}
        {[[298, 468], [292, 620]].map(([x, y]) => (
          <div key={y} style={{ position: "absolute", left: x - 90, top: y - 80, width: 180, height: 160, backdropFilter: "blur(9px)",
            WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)" }} />
        ))}
        {/* armuda benzeyen meyvenin yerine kivi fotoğraf kartı */}
        <GorselKart t={t} bas={-2} gorsel="tam/41" kirp={[830, 400, 1165, 702]} x={622} y={262} w={300} h={270} aci={-2} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={860} opak={0.97} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <div style={{ position: "absolute", left: 1500, top: 230, opacity: al * sol(t, b1 - 0.2), transform: `translate(-50%,0) scale(${sc})` }}>
        <Hap metin="EIRINI DIMIDI · KING'S COLLEGE" renk={RENK.altin} boyut={26} />
      </div>
      <VurguRozet t={t} bas={K(0, "75")} vurgu="75" not="randomized trials reviewed" x={1500} y={380} genislik={460} boyut={150} bitis={b1 - 0.2} />
      <BaslikBlok t={t} bas={b1} satirlar={["KIWI MADE", "THE LIST"]} x={1500} y={230} hiza="orta" boyut={88} />
      <BaslikBlok t={t} bas={K(1, "two to three")} satirlar={m.satirlar} x={1500} y={500} hiza="orta" boyut={96} renkler={[RENK.altin]} />
      <VurguRozet t={t} bas={K(1, "four weeks")} vurgu={`${m.vurgu}`} not={m.not} x={1500} y={620} genislik={460} renk={RENK.koyuYesil} />
    </>
  );
};

export default S38;
