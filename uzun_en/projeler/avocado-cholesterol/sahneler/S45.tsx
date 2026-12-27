// Sahne 45 — böbrekler potasyumu düzenler
import { Baslik, BaslikBlok, Etiket, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP, AdimAkisi, Ikon } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const lab = K(2, "routine lab test");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "kidneys")} capa={[260, 480]} konum={[230, 130 + 30]} metin="KIDNEYS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "potassium")} capa={[730, 800]} konum={[1000, 890]} metin="POTASSIUM" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "control")} satirlar={b.satirlar} x={1100} y={190} boyut={100} />
      <Not t={t} bas={K(1, "When they struggle")} metin="When kidneys struggle:" x={1100} y={400} boyut={32} agirlik={800} />
      <AdimAkisi t={t} x={1450} y={500} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "build up"), metin: "BUILDUP", renk: RENK.altin },
        { bas: K(1, "heart problems"), metin: "HEART PROBLEMS", renk: RENK.mercan },
      ]} />
      <Ikon t={t} bas={K(2, "few or no symptoms")} ad="soru" x={1150} y={650} boyut={84} zemin={RENK.gri} />
      <Not t={t} bas={K(2, "few or no symptoms")} metin="Often few or no symptoms" x={1220} y={628} boyut={34} agirlik={800} />
      <Ikon t={t} bas={lab} ad="onay" x={1150} y={780} boyut={84} />
      <Not t={t} bas={lab} metin="A routine lab test finds it" x={1220} y={758} boyut={34} agirlik={800} />
    </>
  );
};

export default S45;
