// Sahne 34 — İsveç çalışması: soğuk patates + sirke; glisemik indeks ve dirençli nişasta.
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Hap, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t13 = K(0, "13 healthy"), t43 = K(0, "43 percent"), t2 = c[1].bas;
  const [sc, al] = pop(t, t13, 0.5);
  const aG = eout(ilerle(t, K(1, "resistant starch") - 0.4, 0.4));
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        <Etiket t={t} bas={K(0, "cold boiled")} metin="COLD BOILED" capa={[420, 500]} renk={RENK.koyuYesil} konum={[260, 215]} />
        <Etiket t={t} bas={K(0, "vinegar")} metin="VINEGAR" capa={[990, 800]} renk={RENK.koyuYesil} konum={[1105, 895]} />
        <Etiket t={t} bas={K(0, "olive oil")} metin="OLIVE OIL" capa={[1085, 300]} renk={RENK.koyuYesil} konum={[870, 130]} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1565} y={185} boyut={92} hiza="orta" />
      <div style={{ position: "absolute", left: 1565, top: 395, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, t2),
        whiteSpace: "nowrap", padding: "12px 28px", borderRadius: 999, background: RENK.lacivert, color: "#fff", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, letterSpacing: 1 }}>SWEDEN · 13 HEALTHY PEOPLE</div>
      <VurguRozet t={t} bas={t43} bitis={t2} vurgu={s.meta.baslik!.vurgu!} not="glycemic index" x={1565} y={500} genislik={440} boyut={150} />
      <Not t={t} bas={K(0, "than hot")} bitis={t2} metin="vs hot, freshly boiled" x={1565} y={770} hiza="orta" genislik={520} boyut={34} />
      {/* 2. cümle: dirençli nişasta %3 → %5 */}
      <div style={{ position: "absolute", left: 1270, top: 390, width: 600, height: 530, opacity: aG, background: "#FCF8EC",
        border: `3px solid ${RENK.lacivert}`, borderRadius: 26 }} />
      <Not t={t} bas={K(1, "resistant starch")} metin="RESISTANT STARCH" x={1570} y={412} hiza="orta" genislik={560} boyut={32} agirlik={800} />
      <Not t={t} bas={K(1, "total starch") - 0.2} metin="share of total starch" x={1570} y={456} hiza="orta" genislik={560} boyut={26} />
      {aG > 0 && (
        <CubukGrafik t={t} bas={K(1, "from")} x={1330} y={610} w={480} h={220} maks={5.4}
          cubuklar={[
            { etiket: "BEFORE", deger: 3, metin: "≈3%", renk: RENK.gri, bas: K(1, "3 percent") - 0.3 },
            { etiket: "CHILLED", deger: 5, metin: "5%", renk: RENK.koyuYesil, bas: K(1, "5.") - 0.3 },
          ]} />
      )}
    </>
  );
};

export default S34;
