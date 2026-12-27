// Sahne 46 — üçte bir avokado ≈ 250 mg potasyum
import { Baslik, BaslikBlok, Etiket, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP, VurguRozet, KaynakEtiketi, Hap, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const [sc, al] = pop(t, K(2, "lab results"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [0, 70, 1780])}>
        <Etiket t={t} bas={K(0, "high-potassium")} capa={[420, 500]} konum={[330, 190]} metin="HIGH IN POTASSIUM" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "National Kidney Foundation")} metin="National Kidney Foundation" y={895} />
      <BaslikBlok t={t} bas={K(1, "third")} satirlar={b.satirlar} x={1140} y={220} boyut={140} />
      <VurguRozet t={t} bas={K(1, "250")} vurgu={`≈ ${b.vurgu} mg`} not="potassium" x={1400} y={340} genislik={520} boyut={120} />
      <Not t={t} bas={K(2, "early kidney disease")} metin="Early kidney disease:" x={1140} y={630} boyut={36} agirlik={800} />
      <Not t={t} bas={K(2, "don't need")} metin="often no need to restrict it" x={1140} y={688} boyut={36} />
      <div style={{ position: "absolute", left: 1140, top: 780, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="DEPENDS ON LAB RESULTS" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S46;
