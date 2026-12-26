// Sahne 29 — Harvard hemşire çalışması: 12 yıl, yaklaşık 155.000 kadın.
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Harvard"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "nurses")} capa={[330, 270]} konum={[760, 210]} metin="ALL NURSES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Habitual coffee")} capa={[640, 520]} konum={[990, 420]} metin="HABITUAL COFFEE" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 1500, top: 130, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="HARVARD RESEARCHERS" renk={RENK.altin} boyut={28} />
      </div>
      <VurguRozet t={t} bas={K(0, "155,000")} vurgu="≈155,000" not="American women" x={1500} y={230} genislik={500} />
      <BaslikBlok t={t} bas={K(0, "twelve")} satirlar={s.meta.baslik!.satirlar} x={1500} y={540} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "not linked")} vurgu="NO HIGHER RISK" not="of developing hypertension" x={1540} y={680}
        renk={RENK.yesil} genislik={540} boyut={72} />
    </>
  );
};

export default S29;
