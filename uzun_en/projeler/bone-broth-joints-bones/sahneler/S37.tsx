// Sahne 37 — günlük sodyum sınırı: iki rozet ve temsili çubuk.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPay = K(2, "large share");
  const aBar = eout(ilerle(t, K(2, "salty soup"), 0.5));
  const dolu = eout(ilerle(t, tPay, 1.1));
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "sodium")} capa={[650, 650]} konum={[170, 560]} metin="SALT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "salty soup")} capa={[900, 640]} konum={[1010, 880]} metin="SALTY SOUP" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.3} satirlar={["DAILY SODIUM", "LIMIT"]} x={1465} y={180} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "2,300")} vurgu="2,300" not="mg a day · federal guidance" x={1250} y={420} genislik={370} />
      <VurguRozet t={t} bas={K(1, "1,500")} vurgu="1,500" not="mg ideal goal · AHA" x={1660} y={420} genislik={370} renk={RENK.yesil} />
      {aBar > 0 && (
        <div style={{ position: "absolute", left: 1065, top: 690, width: 780, opacity: aBar, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, letterSpacing: 2, marginBottom: 12 }}>
            <span>ONE DAY'S LIMIT</span><span style={{ fontSize: 22, color: RENK.gri }}>ILLUSTRATIVE</span>
          </div>
          <div style={{ height: 70, borderRadius: 18, border: `4px solid ${RENK.lacivert}`, background: RENK.kagitAcik, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${55 * dolu}%`, background: RENK.mercan }} />
          </div>
          <div style={{ marginTop: 12, fontSize: 30, opacity: dolu, color: RENK.mercan }}>A SALTY SOUP: A LARGE SHARE</div>
        </div>
      )}
    </>
  );
};

export default S37;
