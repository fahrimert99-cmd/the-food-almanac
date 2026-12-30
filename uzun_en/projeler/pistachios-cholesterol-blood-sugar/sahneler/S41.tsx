// Sahne 41 — 51 kişi tamamladı; yaş ortalaması yaklaşık 51.
import React from "react";
import { Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "younger"), 0.5);
  return (
    <>
      {/* pencere altta 1000'i geçmez: sahte imza görünmesin */}
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [90, 16, 1740], [150, 40, 1650])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "Fifty one")} vurgu="51" not="completed both periods" x={385} y={270} genislik={390} boyut={140} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "about 51")} vurgu="≈ 51" not="average age" x={1540} y={270} genislik={390} boyut={140} />
      <div style={{ position: "absolute", left: 960, top: 870, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="YOUNGER THAN MANY VIEWERS" renk={RENK.altin} boyut={36} />
      </div>
    </>
  );
};

export default S41;
