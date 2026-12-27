// Sahne 43 — gözlem, kanıt değil: olası karıştırıcılar
import { Baslik, Etiket, Hap, Kamera, kameraYolu, kelimeZamani, Not, pop, RENK, SP } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "income"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "more avocado")} capa={[1330, 570]} konum={[1660, 500]} metin="MORE AVOCADO?" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "exercise")} capa={[500, 590]} konum={[210, 450]} metin="EXERCISE" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "overall diet")} capa={[1180, 330]} konum={[1640, 280]} metin="OVERALL DIET" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "observation")} metin="OBSERVATION," x={46} y={160} boyut={64} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not proof")} metin="NOT PROOF" x={46} y={255} boyut={80} renk={RENK.mercan} />
      {/* gelir için görselde nesne yok: çizgisiz hap */}
      <div style={{ position: "absolute", left: 90, top: 660, opacity: al, transform: `scale(${sc})` }}>
        <Hap metin="INCOME" renk={RENK.altin} boyut={34} />
      </div>
      <Not t={t} bas={K(1, "even after")} metin="even after researchers try to adjust" x={1600} y={700} genislik={270} boyut={32} agirlik={800} />
    </>
  );
};

export default S43;
