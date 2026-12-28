// Sahne 47 — adım 3: kalsiyum, demir ve mineralli multivitamin en az 4 saat sonraya.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const degis = c[3].bas - 0.15;
  const a = eout(ilerle(t, 0, 0.4));
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(1, "calcium")} bitis={degis} capa={[324, 696]} konum={[250, 910]} metin="CALCIUM" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "iron")} bitis={degis} capa={[905, 704]} konum={[960, 910]} metin="IRON" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "calcium with")} capa={[324, 696]} konum={[260, 910]} metin="CALCIUM" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 1500, top: 120, transform: "translateX(-50%)", opacity: a, background: RENK.altin, color: "#fff",
        borderRadius: 999, padding: "8px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, whiteSpace: "nowrap" }}>STEP 3</div>
      {b && <BaslikBlok t={t} bas={K(1, "Move")} satirlar={b.satirlar} x={1500} y={250} boyut={104} hiza="orta" />}
      <Not t={t} bas={K(1, "multivitamins")} bitis={degis} metin="Also multivitamins with minerals" x={1500} y={470} hiza="orta" genislik={700} boyut={34} />
      <VurguRozet t={t} bas={K(1, "4 hours")} bitis={degis} vurgu="4+ HOURS" not="at least this far away" x={1500} y={560} genislik={520} />
      <Not t={t} bas={K(2, "Lunch or dinner")} bitis={degis} metin="Lunch or dinner often works well" x={1500} y={800} hiza="orta" genislik={700} boyut={34} agirlik={800} />
      <div style={{ position: "absolute", left: 1500, top: 500, transform: "translateX(-50%)", fontFamily: INTER, fontWeight: 800, fontSize: 30,
        letterSpacing: 4, color: RENK.altin, opacity: eout(ilerle(t, c[3].bas, 0.4)) * sol(t, 1e9) }}>EXAMPLE</div>
      <AdimAkisi t={t} x={1500} y={610} boyut={34} numarali={false} adimlar={[{ bas: K(3, "your pill"), metin: "7 AM · YOUR PILL", renk: RENK.yesil }]} />
      <AdimAkisi t={t} x={1500} y={740} boyut={34} numarali={false} adimlar={[{ bas: K(3, "calcium with"), metin: "LUNCH · CALCIUM", renk: RENK.altin }]} />
    </>
  );
};

export default S47;
