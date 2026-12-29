// Sahne 37 — direnç antrenmanı: 6 deneme, kalori kısıtlaması, egzersizli/egzersizsiz.
import React from "react";
import { pop, BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, Panel, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, RENK } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string }> = ({ t, bas, metin, x, y, renk = RENK.altin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "strength training")} capa={[530, 270]} renk={RENK.altin} konum={[790, 120]} metin="DUMBBELL" />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={880} />
      <BaslikBlok t={t} bas={K(0, "strength training")} satirlar={b.satirlar} x={1450} y={210} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "six trials")} vurgu="6" not="trials pooled" x={1450} y={420} genislik={340} boyut={120} />
      <ZHap t={t} bas={K(1, "older adults with obesity")} metin="OLDER ADULTS WITH OBESITY" x={1450} y={690} />
      <ZHap t={t} bas={K(1, "cutting calories")} metin="CUTTING CALORIES" x={1450} y={775} />
      <ZHap t={t} bas={K(1, "with or without")} metin="WITH vs WITHOUT EXERCISE" x={1450} y={860} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S37;
