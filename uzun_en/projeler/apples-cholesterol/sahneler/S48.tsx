// Sahne 48 — lifi yavaş artır; elma dokunursa başka kaynaklar.
import React from "react";
import { BaslikBlok, GorselKart, Hap, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, pop ile gelen hap
const Cip: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = (
  { t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas;
  const cikis = t2 - 0.25;
  const tArt = K(0, "increase it");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 26, 1830])} />
      <BaslikBlok t={t} bas={K(0, "little fiber")} bitis={cikis} satirlar={["MORE FIBER?", "GO SLOWLY"]} x={1420} y={150} boyut={84} hiza="orta" />
      {/* temsili basamaklar: yavaş yavaş artış */}
      <div style={{ opacity: sol(t, cikis) }}>
        {[0, 1, 2, 3].map((i) => {
          const p = eout(ilerle(t, tArt + i * 0.35, 0.6));
          const h = (60 + i * 45) * p;
          return <div key={i} style={{ position: "absolute", left: 1220 + i * 105, top: 520 - h, width: 82, height: h, borderRadius: 10,
            background: RENK.yesil, opacity: p }} />;
        })}
        <Not t={t} bas={tArt} metin="ILLUSTRATIVE" x={1420} y={535} hiza="orta" boyut={22} renk={RENK.gri} genislik={300} />
      </div>
      <Cip t={t} bas={K(0, "time to adjust")} bitis={cikis} x={260} y={420} metin="GIVE IT TIME" renk={RENK.altin} boyut={36} />
      <BaslikBlok t={t} bas={K(1, "upset")} satirlar={["UPSET STOMACH", "OR ALLERGY?"]} x={250} y={200} boyut={56} hiza="orta" />
      <Not t={t} bas={K(1, "other good sources")} metin="Other good sources of soluble fiber" x={1430} y={140} hiza="orta" genislik={700} boyut={38} />
      <GorselKart t={t} bas={K(1, "oats")} gorsel="tam/45" kirp={[96, 320, 376, 530]} x={1270} y={365} w={300} h={225} aci={-2} etiket="OATS" />
      <GorselKart t={t} bas={K(1, "beans")} gorsel="tam/45" kirp={[692, 322, 960, 523]} x={1620} y={375} w={300} h={225} aci={2} etiket="BEANS" />
    </>
  );
};

export default S48;
