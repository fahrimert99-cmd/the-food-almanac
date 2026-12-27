// Sahne 40 — haftada 2 porsiyon: gözlemsel bağlantı
import { Baslik, BaslikBlok, Etiket, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP, VurguRozet } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const koroner = K(1, "Coronary");
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "one whole avocado")} capa={[710, 450]} konum={[800, 260]} metin="ABOUT 1 AVOCADO" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "cardiovascular disease")} capa={[370, 450]} konum={[300, 250]} metin="HEART DISEASE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "two servings")} satirlar={b.satirlar} x={1080} y={180} boyut={104} />
      <VurguRozet t={t} bas={K(0, "16 percent")} vurgu={b.vurgu!} not={b.not} x={1330} y={420} genislik={480} boyut={120} />
      <VurguRozet t={t} bas={K(1, "21 percent")} vurgu="–21%" not="coronary heart disease" x={1330} y={680} genislik={480} boyut={96} />
      <Baslik t={t} bas={koroner} metin="vs rarely eating any" x={300} y={880} boyut={34} renk={RENK.gri} font="inter" agirlik={700} />
      <Not t={t} bas={K(0, "had a")} metin="OBSERVATIONAL DATA" x={1080} y={370} boyut={24} renk={RENK.gri} agirlik={800} />
    </>
  );
};

export default S40;
