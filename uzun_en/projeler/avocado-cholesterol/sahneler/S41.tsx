// Sahne 41 — yine takas: yarım porsiyon tereyağı/peynir/işlenmiş et yerine avokado
import { Baslik, BaslikBlok, Etiket, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP, VurguRozet, Liste, Panel, eout, ilerle } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "processed meat")} capa={[300, 610]} konum={[260, 880]} metin="PROCESSED MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "cheese")} capa={[920, 750]} konum={[1010, 890]} metin="CHEESE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "for avocado")} capa={[860, 385]} konum={[975, 140]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.5))} genislik={820} opak={0.6} />
      <BaslikBlok t={t} bas={K(0, "swapping")} satirlar={b.satirlar} x={1180} y={170} boyut={110} />
      <Not t={t} bas={K(0, "half a serving")} metin="½ serving a day, swapped:" x={1180} y={360} boyut={32} agirlik={800} />
      <Liste t={t} x={1180} y={420} aralik={74} boyut={34} isaret="carpi" genislik={600} ogeler={[
        { bas: K(0, "butter"), metin: "Butter", renk: RENK.mercan },
        { bas: K(0, "cheese"), metin: "Cheese", renk: RENK.mercan },
        { bas: K(0, "processed meat"), metin: "Processed meat", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(0, "16 to 22")} vurgu="16–22%" not="lower risk, estimated" x={1430} y={680} genislik={480} boyut={100} renk={RENK.koyuYesil} />
    </>
  );
};

export default S41;
