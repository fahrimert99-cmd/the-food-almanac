// Sahne 12 — Shaw 2017: 15 g jelatin + ip atlama, kolajen yapım belirteci.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, VurguRozet, RENK, SP, INTER, ANTON, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tErk = K(0, "Eight"), tJ = K(0, "15 grams"), tC = K(0, "vitamin C"), tIp = K(0, "skipped rope"), tSaat = K(0, "an hour later");
  const tKan = K(1, "A blood marker"), tCift = K(1, "doubled"), tKuc = K(2, "smaller 5 gram"), tPla = K(2, "placebo"), tBuy = K(2, "larger dose");
  const b = s.meta.baslik;
  const [sc2, a2] = pop(t, tCift, 0.6);
  const doz = [
    { metin: "PLACEBO", bas: tPla, vurgu: false },
    { metin: "5 g", bas: tKuc, vurgu: false },
    { metin: "15 g", bas: tKan - 0.2, vurgu: true },
  ];
  const yanik = eout(ilerle(t, tBuy, 0.4));
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={tJ} capa={[1010, 590]} konum={[1000, 370]} renk={RENK.altin} metin="GELATIN" bitis={tKan - 0.2} />
        <Etiket t={t} bas={tC} capa={[430, 330]} konum={[780, 170]} renk={RENK.altin} metin="+ VITAMIN C" bitis={tKan - 0.2} />
        <Etiket t={t} bas={tIp} capa={[870, 920]} konum={[360, 920]} renk={RENK.altin} metin="SKIP ROPE 6 MIN" bitis={tKan - 0.2} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tErk} />}
      <BaslikBlok t={t} bas={0.3} satirlar={b?.satirlar ?? []} x={1600} y={210} boyut={90} hiza="orta" bitis={tKan - 0.2} />
      <VurguRozet t={t} bas={tJ} vurgu={b?.vurgu ?? "15 g"} not="gelatin · 8 healthy men" x={1590} y={400} genislik={420} bitis={tKan - 0.2} />
      <Not t={t} bas={tSaat} metin="Exercise one hour later" x={1590} y={610} hiza="orta" genislik={500} agirlik={800} bitis={tKan - 0.2} />
      <BaslikBlok t={t} bas={tKan} satirlar={["COLLAGEN", "MARKER"]} x={1590} y={210} boyut={90} hiza="orta" />
      <div style={{ position: "absolute", left: 1590, top: 400, transform: `translate(-50%,0) scale(${sc2})`, opacity: a2, width: 500,
        textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.yesil}`, borderRadius: 26, padding: "10px 0 16px" }}>
        <div style={{ fontFamily: ANTON, fontSize: 96, color: RENK.koyuYesil, lineHeight: 1.1 }}>≈ DOUBLED</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>blood marker of collagen building</div>
      </div>
      <div style={{ position: "absolute", left: 1340, top: 670, width: 500, display: "flex", justifyContent: "center", gap: 16 }}>
        {doz.map((d) => {
          const [sc, al] = pop(t, Math.max(d.bas, tKuc), 0.5);
          const on = d.vurgu ? yanik : 0;
          return (
            <div key={d.metin} style={{ transform: `scale(${sc * (1 + 0.12 * on)})`, opacity: al, whiteSpace: "nowrap",
              background: on > 0.5 ? RENK.koyuYesil : RENK.kagitAcik, color: on > 0.5 ? "#fff" : RENK.lacivert,
              border: `3px solid ${d.vurgu ? RENK.koyuYesil : RENK.lacivert}`, borderRadius: 999, padding: "10px 24px",
              fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>{d.metin}</div>
          );
        })}
      </div>
      <Not t={t} bas={tBuy} metin="The larger dose stood out" x={1590} y={770} hiza="orta" genislik={500} agirlik={800} />
    </>
  );
};

export default S12;
