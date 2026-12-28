// Sahne 47 — 2. adım: dört hafta, küçük bir günlük.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b2 = K(2, "After a month") - 0.3;
  const b3 = K(3, "If nothing") - 0.35;
  const [sr, ar] = pop(t, K(2, "own record"), 0.55);
  const [sd, ad] = pop(t, K(3, "tell your"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        {/* görselin keskin sağ kenarı kâğıda yumuşakça karışır */}
        <div style={{ position: "absolute", left: 760, top: 0, width: 420, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 45%, ${kagit(1)} 55%, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(1, "Jot down")} bitis={b3} capa={[420, 600]} konum={[300, 230]} metin="JOT IT DOWN" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "four weeks") - 0.3} satirlar={s.meta.baslik!.satirlar} x={1440} y={200} boyut={130} hiza="orta" />
      <Liste t={t} x={1170} y={480} aralik={110} boyut={42} genislik={640} ogeler={[
        { bas: K(1, "how often"), metin: "HOW OFTEN YOU GO", bitis: b2 },
        { bas: K(1, "how hard"), metin: "HOW HARD IT FEELS", bitis: b2 },
        { bas: K(1, "whether"), metin: "FEEL FINISHED?", bitis: b2 },
      ]} />
      <div style={{ position: "absolute", left: 1440, top: 520, transform: `translate(-50%, 0) scale(${sr})`, opacity: ar * sol(t, b3) }}>
        <Hap metin="YOUR OWN RECORD" renk={RENK.yesil} boyut={44} />
      </div>
      <Not t={t} bas={K(2, "more useful")} bitis={b3} metin="more useful than a vague impression" x={1440} y={640} hiza="orta" genislik={800} boyut={36} />
      <Not t={t} bas={K(3, "If nothing")} metin="If nothing changes" x={1440} y={500} hiza="orta" genislik={700} boyut={44} />
      <div style={{ position: "absolute", left: 1440, top: 600, width: 720, transform: `translate(-50%, 0) scale(${sd})`, opacity: ad,
        display: "flex", justifyContent: "center" }}>
        <Hap metin="TELL YOUR DOCTOR" renk={RENK.mercan} boyut={44} />
      </div>
      <Not t={t} bas={K(3, "or pharmacist")} metin="or pharmacist" x={1440} y={715} hiza="orta" genislik={700} boyut={40} agirlik={800} />
    </>
  );
};

export default S47;
