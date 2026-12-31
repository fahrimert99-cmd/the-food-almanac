// Sahne 9 — çözünür / çözünmez ayrımı yetmez: kalın jel gerekir.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRev = K(1, "2017 review") - 0.1, tYet = K(1, "isn't enough"), tKalin = K(2, "thick gel");
  const hap = (bas: number, metin: string, y: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    const a = al * sol(t, tYet - 0.25);
    return (
      <div style={{ position: "absolute", left: 1500, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "16px 46px", fontFamily: INTER, fontWeight: 800,
        fontSize: 44, letterSpacing: 2, color: RENK.lacivert }}>{metin}</div>
    );
  };
  const t2 = K(2, "cholesterol") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1820])}>
        <Etiket t={t} bas={tKalin} capa={[830, 640]} konum={[1180, 800]} metin="THICK GEL" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6)) * 0.6} taraf="sag" />
      <Baslik t={t} bas={K(0, "Fiber")} bitis={tYet - 0.25} metin="FIBER TYPES" x={1500} y={260} boyut={64} renk={RENK.koyuYesil} hiza="orta" />
      {hap(K(0, "soluble"), "SOLUBLE", 380, RENK.yesil)}
      {hap(K(0, "insoluble"), "INSOLUBLE", 510, RENK.altin)}
      <KaynakEtiketi t={t} bas={tRev} metin="McRorie and McKeown · J Acad Nutr Diet · 2017" />
      <Baslik t={t} bas={tYet} bitis={t2} metin="BEING SOLUBLE" x={1500} y={370} boyut={88} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tYet + 0.2} bitis={t2} metin="ISN'T ENOUGH" x={1500} y={480} boyut={88} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={t2 + 0.2} metin="FOR CHOLESTEROL" x={1500} y={270} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <Baslik t={t} bas={tKalin} metin="THICKNESS" x={1500} y={390} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tKalin + 0.18} metin="MATTERS" x={1500} y={540} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S09;
