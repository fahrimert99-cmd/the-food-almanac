// Sahne 47 — potasyumu yükselten ilaçlar: eczacıya sor
import { Baslik, BaslikBlok, Etiket, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP, Liste, Ikon } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const sor = K(2, "Ask your");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [0, 60, 1780])}>
        <Etiket t={t} bas={K(0, "medicines")} capa={[280, 410]} konum={[240, 250]} metin="SOME MEDICINES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "daily avocado")} capa={[750, 620]} konum={[840, 330]} metin="DAILY AVOCADO?" renk={RENK.yesil} />
      </Kamera>
      <Not t={t} bas={K(0, "raise potassium")} metin="Can raise potassium:" x={1100} y={150} boyut={36} agirlik={800} />
      <Liste t={t} x={1100} y={220} aralik={90} boyut={36} isaret="nokta" genislik={760} ogeler={[
        { bas: K(0, "ACE inhibitors"), metin: "ACE inhibitors (lisinopril)", renk: RENK.altin },
        { bas: K(0, "ARBs"), metin: "ARBs (losartan)", renk: RENK.altin },
        { bas: K(0, "water pill"), metin: "Water pill: spironolactone", renk: RENK.altin },
      ]} />
      <Ikon t={t} bas={K(1, "Don't stop")} ad="uyari" x={1140} y={550} boyut={82} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "Don't stop")} metin="DON'T STOP THEM" x={1210} y={550} boyut={62} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={sor} satirlar={b.satirlar} x={1100} y={710} boyut={110} />
      <Not t={t} bas={K(2, "doctor")} metin="or your doctor" x={1104} y={890} boyut={32} />
    </>
  );
};

export default S47;
