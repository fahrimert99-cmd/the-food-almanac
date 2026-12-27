// Sahne 48 — doktora danış: olası nedenler ve yanına alınacaklar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Saat kadranındaki bozuk rakamları temiz bir kadranla kapatır
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(922 459) rotate(-18)">
      <ellipse rx={80} ry={93} fill="#F7F4EA" stroke="#3a352f" strokeWidth={2.5} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6, x = Math.sin(a), y = -Math.cos(a);
        return <line key={i} x1={x * 62} y1={y * 73} x2={x * 72} y2={y * 84} stroke="#2b2825" strokeWidth={i % 3 ? 3.5 : 6} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={46} y2={-4} stroke="#2b2825" strokeWidth={7} strokeLinecap="round" />
      <line x1={0} y1={0} x2={-22} y2={58} stroke="#2b2825" strokeWidth={4} strokeLinecap="round" />
      <circle r={8} fill="#2b2825" />
    </g>
  </svg>
);

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tNeden = c[1].bas - 0.2, tBring = c[2].bas - 0.2;
  const pn = eout(ilerle(t, tBring, 0.4));
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 10, 1890], [20, 40, 1790])}>
        <Kadran />
        <Etiket t={t} bas={K(2, "medicines")} capa={[745, 330]} konum={[560, 170]} metin="MEDICINE LIST" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "noticed")} capa={[600, 590]} konum={[270, 420]} metin="WHAT YOU NOTICED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "when it started")} capa={[990, 420]} konum={[930, 150]} metin="WHEN IT STARTED" renk={RENK.yesil} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={820} />
      <BaslikBlok t={t} bas={K(0, "see your doctor")} satirlar={s.meta.baslik!.satirlar} x={1860} y={200} boyut={112} hiza="sag" />
      <Not t={t} bas={K(0, "memory changes")} bitis={tNeden} metin="Memory changes that worry you or your family" x={1860} y={430} hiza="sag" genislik={520} boyut={40} />
      <div style={{ opacity: sol(t, tBring) }}>
        <Not t={t} bas={c[1].bas} metin="ALSO AFFECT MEMORY:" x={1300} y={420} boyut={32} renk={RENK.altin} agirlik={800} />
        <Liste t={t} x={1300} y={490} boyut={36} genislik={580} aralik={92} isaret="nokta" ogeler={[
          { bas: K(1, "Depression"), metin: "DEPRESSION" },
          { bas: K(1, "medicine reactions"), metin: "MEDICINE REACTIONS" },
          { bas: K(1, "thyroid"), metin: "THYROID PROBLEMS" },
          { bas: K(1, "liver"), metin: "LIVER OR KIDNEY PROBLEMS" },
        ]} />
      </div>
      <div style={{ opacity: pn }}>
        <Liste t={t} x={1300} y={500} boyut={38} genislik={580} aralik={110} isaret="onay" ogeler={[
          { bas: K(2, "Bring a list"), metin: "BRING A MEDICINE LIST" },
          { bas: K(2, "write down"), metin: "WRITE DOWN CHANGES" },
          { bas: K(2, "when it started"), metin: "NOTE WHEN IT BEGAN" },
        ]} />
      </div>
    </>
  );
};

export default S48;
