// Sahne 42 — zeytinyağı ve kuruyemişten üstün değil
import { Baslik, BaslikBlok, Etiket, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP, Hap, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const [sc, al] = pop(t, K(0, "no extra benefit"), 0.5);
  const [sc2, al2] = pop(t, K(1, "good option"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [0, 80, 1760])}>
        <Etiket t={t} bas={K(0, "olive oil")} capa={[260, 500]} konum={[500, 330]} metin="OLIVE OIL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "nuts")} capa={[750, 750]} konum={[860, 540]} metin="NUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "avocado")} capa={[440, 760]} konum={[470, 570]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "no extra benefit")} satirlar={b.satirlar} x={1100} y={240} boyut={122} />
      <div style={{ position: "absolute", left: 1100, top: 510, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="NO EXTRA BENEFIT SEEN" renk={RENK.gri} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1100, top: 640, opacity: al2, transform: `scale(${sc2})`, transformOrigin: "0 50%" }}>
        <Hap metin="A GOOD OPTION" renk={RENK.yesil} boyut={32} />
      </div>
      <Not t={t} bas={K(1, "not a champion")} metin="Among healthy fats, not a champion over them." x={1100} y={750} boyut={34} genislik={640} />
    </>
  );
};

export default S42;
