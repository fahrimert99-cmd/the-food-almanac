import React from "react";
import { BaslikBlok, Baslik, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

// Buzdolabı solda; sağdaki boş kâğıtta üç vuruş: mikrodalga > saklama > küçük/büyük oranı
const Kart: React.FC<{ t: number; bas: number; bitis: number; y: number; metin: string; renk: string }> = ({ t, bas, bitis, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1490, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 999, padding: "14px 36px", fontFamily: INTER, fontWeight: 800,
      fontSize: 34, color: RENK.lacivert }}>{metin}</div>
  );
};

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son1 = c[1].bas - 0.25, son2 = c[2].bas - 0.25;
  const tOran = K(2, "about a thousand");
  const aDiy = eout(ilerle(t, c[2].bas, 0.5));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1800])}>
        <Etiket t={t} bas={K(1, "months of storage")} bitis={son2} capa={[400, 760]} konum={[1230, 850]} metin="MONTHS OF STORAGE" renk={RENK.altin} />
      </Kamera>
      {/* 1: mikrodalga en çok */}
      <Baslik t={t} bas={K(0, "Microwaving")} bitis={son1} metin="MICROWAVING" x={1490} y={390} boyut={110} hiza="orta" renk={RENK.mercan} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "more")} bitis={son1} metin="RELEASED MORE" x={1490} y={510} boyut={80} hiza="orta" />
      <Not t={t} bas={K(0, "other conditions")} bitis={son1} metin="than the other conditions tested" x={1490} y={580} hiza="orta" genislik={700} />
      {/* 2: saklama da sayılır */}
      <BaslikBlok t={t} bas={K(1, "storage")} bitis={son2} satirlar={s.meta.baslik!.satirlar} x={1490} y={240} boyut={100} hiza="orta" />
      <Kart t={t} bas={K(1, "refrigerator")} bitis={son2} y={450} metin="IN THE REFRIGERATOR" renk={RENK.koyuYesil} />
      <Kart t={t} bas={K(1, "room temperature")} bitis={son2} y={555} metin="AT ROOM TEMPERATURE" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "heat is not")} bitis={son2} metin="Heat is not the only factor" x={1490} y={680} boyut={38} agirlik={800} hiza="orta" genislik={700} />
      {/* 3: küçükler yaklaşık 1000'e 1 */}
      <Baslik renk={RENK.lacivert} t={t} bas={c[2].bas} metin="OVERALL" x={1490} y={145} boyut={70} hiza="orta" />
      {aDiy > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 170 }, (_, i) => {
            const a = eout(ilerle(t, K(2, "tiniest") + i * 0.008, 0.3));
            return <circle key={i} cx={1130 + random(`x${i}`) * 440} cy={230 + random(`y${i}`) * 370} r={5} fill={RENK.koyuYesil} opacity={a} />;
          })}
          <circle cx={1730} cy={420} r={62 * eout(ilerle(t, K(2, "larger"), 0.5))} fill={RENK.altin} />
        </svg>
      )}
      <Not t={t} bas={K(2, "tiniest")} metin="TINIEST" x={1350} y={625} boyut={34} agirlik={800} hiza="orta" genislik={300} />
      <Not t={t} bas={K(2, "larger")} metin="LARGER" x={1730} y={505} boyut={34} agirlik={800} hiza="orta" genislik={240} />
      <Baslik t={t} bas={tOran} metin="≈ 1,000 : 1" x={1490} y={770} boyut={130} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={tOran + 0.3} metin="ILLUSTRATIVE" x={1490} y={875} boyut={24} renk={RENK.gri} hiza="orta" genislik={400} />
    </>
  );
};

export default S08;
