// Sahne 6 — bağırsaktan kana geçiş; sağda 40–80% aralığı.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Parcaciklar, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAralik = K(1, "40");
  const a = eout(ilerle(t, tAralik + 0.3, 0.5));
  const p = einout(ilerle(t, K(1, "80") - 0.2, 0.9));
  const x0 = 1180, w = 600;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 35, 1820])}>
        <Etiket t={t} bas={K(0, "gut")} capa={[905, 300]} konum={[1150, 230]} metin="GUT WALL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "bloodstream")} capa={[690, 600]} konum={[1150, 600]} bitis={K(1, "According") - 0.1} metin="BLOODSTREAM" renk={RENK.mercan} />
        {[0, 1, 2].map((k) => (
          <Parcaciklar key={k} t={t} bas={K(0, "pass") + k * 1.6} kaynak={[520, 420]} hedef={[700, 700]} adet={14} kavis={-40}
            yayilma={260} hedefYayilma={90} boyut={9} tohum={`s6${k}`} />
        ))}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "official")} />}
      <Baslik t={t} bas={K(1, "official")} metin={s.meta.baslik!.satirlar[0]} x={1480} y={350} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tAralik} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1480} y={450} genislik={520} boyut={130} />
      <div style={{ position: "absolute", left: x0, top: 760, width: w, height: 44, borderRadius: 22, background: "#E7E0CF", opacity: a }}>
        <div style={{ position: "absolute", left: w * 0.4, width: w * 0.4 * p, height: 44, background: RENK.altin }} />
      </div>
      {[0, 40, 80, 100].map((v) => (
        <div key={v} style={{ position: "absolute", left: x0 + (w * v) / 100, top: 816, transform: "translateX(-50%)", opacity: a,
          fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{v}%</div>
      ))}
    </>
  );
};

export default S06;
