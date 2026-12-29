// Sahne 39 — akut dönemde berrak sıvılar, düzeldikçe normal yemeğe dönüş.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [su, au] = pop(t, K(0, "uncomplicated"), 0.5);
  const tGeri = K(0, "moving back");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(1, "Clear broth")} capa={[620, 530]} konum={[420, 250]} metin="CLEAR BROTH" renk={RENK.altin} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "American")} />
      <div style={{ position: "absolute", left: 1590, top: 170, transform: `translate(-50%, -50%) scale(${su})`, opacity: au,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800,
        fontSize: 24, letterSpacing: 2, whiteSpace: "nowrap" }}>UNCOMPLICATED CASES</div>
      <BaslikBlok t={t} bas={K(0, "clear liquid")} satirlar={b.satirlar} x={1590} y={310} boyut={120} hiza="orta" />
      <Not t={t} bas={K(0, "acute phase")} metin={b.not!} x={1590} y={515} hiza="orta" genislik={560} boyut={30} />
      <AdimAkisi t={t} x={1590} y={720} boyut={26} numarali={false} adimlar={[
        { bas: tGeri, metin: "LIQUIDS", renk: RENK.altin },
        { bas: K(0, "normal food"), metin: "NORMAL FOOD", renk: RENK.yesil },
      ]} />
      <Not t={t} bas={K(0, "as symptoms")} metin="as symptoms improve" x={1590} y={775} hiza="orta" genislik={560} boyut={30} />
    </>
  );
};

export default S39;
