// Sahne 11 — öğün yerine geçen meyve suyu kürleri: yemeği bırakma.
import React from "react";
import { Etiket, KaynakEtiketi, Kamera, RENK, ANTON, INTER, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; bitis?: number; metin: string; renk: string; y: number; boyut?: number }> = ({
  t, bas, bitis = 1e9, metin, renk, y, boyut = 76,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 960, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: kagit(0.96), border: `4px solid ${renk}`, borderRadius: 24, padding: "6px 40px 10px", fontFamily: ANTON, fontSize: boyut,
      color: renk, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>{metin}</div>
  );
};

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const g1 = c[1].bas - 0.2, g2 = K(1, "please") - 0.25;
  const uyari = eout(ilerle(t, K(1, "warns"), 0.5)) * sol(t, g2);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [20, 0, 1880], [80, 0, 1760])}>
        <Etiket t={t} bas={K(1, "swap food")} capa={[1400, 850]} konum={[1660, 780]} metin="KEEP THE FOOD" renk={RENK.yesil} />
      </Kamera>
      <Kutu t={t} bas={K(0, "Juice cleanses")} bitis={g1} metin="JUICE CLEANSES" renk={RENK.lacivert} y={230} boyut={96} />
      <Kutu t={t} bas={K(0, "replace meals")} bitis={g1} metin="THAT REPLACE MEALS" renk={RENK.mercan} y={390} />
      {uyari > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", opacity: uyari }}>
          <span style={{ background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
            fontWeight: 800, fontSize: 28 }}>NCCIH WARNS: SOME PROGRAMS</span>
        </div>
      )}
      <Kutu t={t} bas={K(1, "unsafe")} bitis={g2} metin="CAN BE UNSAFE" renk={RENK.mercan} y={260} />
      <Kutu t={t} bas={K(1, "falsely")} bitis={g2} metin="FALSELY ADVERTISED" renk={RENK.mercan} y={400} />
      <Kutu t={t} bas={K(1, "don't swap")} metin="DON'T SWAP FOOD" renk={RENK.koyuYesil} y={230} boyut={96} />
      <Kutu t={t} bas={K(1, "lemon drinks")} metin="FOR LEMON DRINKS" renk={RENK.lacivert} y={390} />
      {t >= K(1, "warns") - 0.1 && <KaynakEtiketi t={t} bas={K(1, "federal")} metin="NCCIH" />}
    </>
  );
};

export default S11;
