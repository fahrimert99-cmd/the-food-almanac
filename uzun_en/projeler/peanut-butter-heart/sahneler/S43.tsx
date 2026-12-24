// Sahne 43 — doğal ürünlerde yağ üste çıkar; hindistan cevizi / palm yağı uyarısı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDog = K(0, "natural styles"), tUst = K(0, "floats to the top"), tKar = K(1, "stir it back");
  const tIz = K(2, "watch"), tCoco = K(2, "coconut"), tPalm = K(2, "palm"), tDoy = K(2, "saturated fat");
  const bit = c[2].bas - 0.2;
  const ok = eout(ilerle(t, tKar, 0.9));
  const [sc, al] = pop(t, tDoy, 0.5);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [90, 40, 1740])}>
        <Etiket t={t} bas={tDog} capa={[800, 800]} konum={[330, 640]} metin="NATURAL STYLE" renk={RENK.yesil} bitis={bit} />
        <Etiket t={t} bas={tUst} capa={[870, 615]} konum={[400, 390]} metin="OIL ON TOP" renk={RENK.altin} bitis={bit} />
        {/* karıştırma oku */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, bit) }}>
          {ok > 0 && (
            <>
              <path d="M 660 320 C 700 180, 960 150, 1040 280" fill="none" stroke={RENK.koyuYesil} strokeWidth={12}
                strokeLinecap="round" pathLength={1} strokeDasharray={`${ok} 1`} />
              {ok > 0.95 && <polyline points="985,252 1040,283 1055,222" fill="none" stroke={RENK.koyuYesil} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
            </>
          )}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={tKar} satirlar={["STIR IT", "BACK IN"]} x={1430} y={300} boyut={104} bitis={bit} />
      <BaslikBlok t={t} bas={tIz} satirlar={["WATCH", "FOR"]} x={90} y={330} boyut={112} />
      <Liste t={t} x={1360} y={340} aralik={120} boyut={38} isaret="nokta" genislik={520} ogeler={[
        { bas: tCoco, metin: "Coconut oil", renk: RENK.mercan },
        { bas: tPalm, metin: "Palm oil", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1360, top: 610, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="ADD SATURATED FAT" renk={RENK.mercan} boyut={32} />
      </div>
      <Not t={t} bas={tCoco - 0.2} metin="in some spreads" x={94} y={545} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S43;
