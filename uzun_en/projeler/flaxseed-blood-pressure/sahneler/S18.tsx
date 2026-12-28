// Sahne 18 — diyabette net etki yok: ölçüm cihazı solda, başlık sağda.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, kameraYolu, kagit, KaynakEtiketi, kelimeZamani, RENK, SP, VurguRozet } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [20, 60, 1780])}>
        <Etiket t={t} bas={K(0, "diabetes")} capa={[470, 280]} konum={[850, 190]} metin="GLUCOSE METER" renk={RENK.lacivert} />
      </Kamera>
      {/* görseldeki sert kenar yumuşak kâğıt paneliyle kapatılır */}
      <div style={{ position: "absolute", left: 1090, top: 0, bottom: 0, right: 0,
        background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 110px, ${kagit(1)} 100%)` }} />
      <Baslik t={t} bas={K(0, "another 2025")} metin="ANOTHER 2025 ANALYSIS" x={1520} y={200} boyut={30} hiza="orta" renk={RENK.altin} font="inter" aralik={4} />
      <VurguRozet t={t} bas={K(0, "16 trials")} vurgu="16" not="trials" x={1520} y={250} genislik={300} />
      <Baslik t={t} bas={K(0, "no clear")} metin="NO CLEAR EFFECT" x={1520} y={580} boyut={92} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "diabetes")} metin="IN DIABETES" x={1520} y={690} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "important")} ad="uyari" x={1250} y={850} boyut={84} zemin={RENK.altin} />
      <Baslik t={t} bas={K(1, "important")} metin="IMPORTANT EXCEPTION" x={1310} y={850} boyut={34} renk={RENK.lacivert} font="inter" agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S18;
