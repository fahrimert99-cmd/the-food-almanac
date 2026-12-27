// Sahne 32 — ABD: tuzluktan ~%11, paketli ve restoran yemeğinden ~%71.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tCal = K(0, "450"), tAz = K(0, "11 percent"), tEv = K(0, "salt added"), tCok = K(1, "71"), tPaket = K(1, "packaged");
  const cubuk = (bas: number, y: number, yuzde: number, metin: string, not: string, renk: string) => {
    const a = eout(ilerle(t, bas, 0.45));
    if (a <= 0) return null;
    const p = eout(ilerle(t, bas, 1.0));
    return (
      <div style={{ position: "absolute", left: 1320, top: y, width: 560, opacity: a }}>
        <div>
          <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1.1, color: renk }}>{metin}</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert, marginBottom: 10 }}>{not}</div>
        </div>
        <div style={{ height: 34, borderRadius: 17, background: "rgba(48,40,34,0.10)", overflow: "hidden" }}>
          <div style={{ width: `${yuzde * p}%`, height: "100%", borderRadius: 17, background: renk }} />
        </div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [70, 25, 1850], [100, 45, 1800])}>
        <Etiket t={t} bas={tPaket} capa={[600, 330]} konum={[960, 140]} metin="PACKAGED FOOD" renk={RENK.mercan} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={tEv} satirlar={b.satirlar} x={1320} y={200} boyut={104} />
      <Not t={t} bas={tCal} metin="Study of 450 American adults" x={1320} y={410} boyut={32} />
      {cubuk(tAz, 480, 11, `≈ ${b.vurgu}`, "TABLE + HOME COOKING", RENK.yesil)}
      {cubuk(tCok, 700, 71, "≈ 71%", "PACKAGED + RESTAURANT", RENK.mercan)}
    </>
  );
};

export default S32;
