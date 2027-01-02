// Sahne 34 — seramik: sol-jel kaplama; 2022 laboratuvar testinde PTFE'den kötü bıraktı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZamanliHap = ({ t, bas, metin, x, y }: { t: number; bas: number; metin: string; x: number; y: number }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "sol-gel")} capa={[320, 500]} konum={[420, 220]} metin="SOL-GEL COATING" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1860} y={200} boyut={120} hiza="sag" />
      <ZamanliHap t={t} bas={K(1, "2022")} metin="2022 LAB TEST" x={1660} y={330} />
      <Not t={t} bas={K(1, "released food")} metin="Food release vs. PTFE" x={1660} y={400} hiza="orta" genislik={460} boyut={34} agirlik={800} />
      <Liste t={t} x={1470} y={480} boyut={36} aralik={90} genislik={420} isaret="carpi" ogeler={[
        { bas: K(1, "before"), metin: "Worse before wear", renk: RENK.mercan },
        { bas: K(1, "after wear"), metin: "Worse after wear", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(1, "less well")} metin={s.meta.baslik?.not ?? ""} x={1660} y={690} hiza="orta" genislik={420} boyut={30} />
    </>
  );
};

export default S34;
