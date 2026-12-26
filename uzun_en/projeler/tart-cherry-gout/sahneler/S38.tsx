// Sahne 38 — kalıcı uykusuzlukta önerilen program: CBT-I.
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 17, 1860])}>
        {/* sağ alttaki imza kalıntısı */}
        <div style={{ position: "absolute", left: 1378, top: 1012, width: 36, height: 24, background: "radial-gradient(ellipse 60% 60% at 50% 50%, #9c8570 0%, #9c8570 60%, rgba(156,133,112,0) 100%)" }} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "lasting insomnia")} metin="FOR LASTING INSOMNIA" x={240} y={190} hiza="orta" boyut={30} agirlik={800} genislik={undefined} />
      <VurguRozet t={t} bas={K(0, "strongly")} vurgu="STRONG" not="recommendation, American Academy of Sleep Medicine" x={240} y={260}
        boyut={72} genislik={400} />
      <BaslikBlok t={t} bas={K(0, "cognitive")} satirlar={["COGNITIVE", "BEHAVIORAL", "THERAPY"]} x={240} y={580} boyut={72} hiza="orta"
        renkler={[RENK.lacivert, RENK.lacivert, RENK.koyuYesil]} adim={0.5} />
      <Not t={t} bas={K(0, "for insomnia")} metin="for insomnia" x={240} y={800} hiza="orta" boyut={34} />
      <BaslikBlok t={t} bas={K(0, "CBT-I")} satirlar={["CBT-I"]} x={1680} y={240} boyut={110} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={K(1, "four")} vurgu="4–8" not="sessions, usually" x={1680} y={360} genislik={360} />
      <Liste t={t} x={1470} y={640} boyut={32} aralik={90} genislik={420} isaret="onay"
        ogeler={[{ bas: K(1, "habits"), metin: "HABITS" }, { bas: K(1, "thinking patterns"), metin: "THINKING PATTERNS" }]} />
    </>
  );
};

export default S38;
