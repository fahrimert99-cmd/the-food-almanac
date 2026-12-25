// 2023 derlemesi: yalnızca 4 deneme, 507 kişi.
import React from "react";
import { ANTON, BaslikBlok, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop , sol } from "../kutuphane";

const KASE: [number, number][] = [[410, 383], [736, 383], [444, 713], [745, 697]];

// Kelimeyle gelen hap (x,y = merkez)
const SHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t4 = K(1, "four");
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        {KASE.map(([x, y], i) => {
          const [sc, al] = pop(t, t4 + i * 0.18, 0.5);
          return (
            <div key={i} style={{ position: "absolute", left: x - 48, top: y - 48, width: 96, height: 96, borderRadius: "50%", opacity: al,
              transform: `scale(${sc})`, background: RENK.lacivert, border: "5px solid #FCF8EC", color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 54 }}>{i + 1}</div>
          );
        })}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "2023")} metin="A 2023 REVIEW" x={1600} y={170} boyut={34} agirlik={800} renk={RENK.altin} hiza="orta" />
      <SHap t={t} bas={K(0, "collagen peptides")} bitis={K(1, "just") - 0.3} x={1600} y={300} metin="COLLAGEN PEPTIDES" renk={RENK.altin} />
      <SHap t={t} bas={K(0, "knee osteoarthritis")} bitis={K(1, "just") - 0.3} x={1600} y={400} metin="KNEE OSTEOARTHRITIS" renk={RENK.yesil} />
      <BaslikBlok t={t} bas={K(1, "just")} satirlar={s.meta.baslik!.satirlar} x={1600} y={310} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "507")} vurgu="507" not="people in total" x={1600} y={580} genislik={380} boyut={130} />
    </>
  );
};

export default S33;
