// Sahne 39 — pişirme: Jamaika çalışması, haşlanmış tatlı patatesin glisemik indeksi.
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBoil = K(2, "Boiled");
  const hap = (bas: number, y: number, metin: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return <div style={{ position: "absolute", left: 1575, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al * eout(1 - ilerle(t, tBoil - 0.3, 0.3)),
      whiteSpace: "nowrap", background: "#FCF8EC", border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "12px 34px",
      fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>{metin}</div>;
  };
  const aO = eout(ilerle(t, tBoil + 0.3, 0.5));
  const pB = eout(ilerle(t, K(2, "41"), 0.7));
  const gx = (v: number) => 1310 + v * 5.3;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={tBoil} metin="BOILED SWEET POTATO" capa={[600, 470]} renk={RENK.koyuYesil} konum={[320, 100]} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(1, "Jamaican")} metin={s.meta.etiket!} y={880} />
      <BaslikBlok t={t} bas={0.45} bitis={tBoil - 0.2} satirlar={["COOKING", "CHANGES MORE"]} x={1575} y={240} boyut={100} hiza="orta" />
      {hap(K(1, "Jamaican"), 480, "JAMAICAN STUDY")}
      {hap(K(1, "ten varieties"), 580, "10 VARIETIES")}
      {hap(K(1, "ten healthy"), 680, "10 HEALTHY ADULTS")}
      <BaslikBlok t={t} bas={tBoil} satirlar={s.meta.baslik!.satirlar} x={1575} y={230} boyut={140} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "41")} vurgu={s.meta.baslik!.vurgu!} not="glycemic index" x={1575} y={350} genislik={480} boyut={150} />
      {/* 0–100 ölçeği: haşlanmış aralığı (S40 ile aynı yerleşim) */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aO }}>
        <line x1={gx(0)} x2={gx(100)} y1={690} y2={690} stroke={RENK.murekkep} strokeOpacity={0.25} strokeWidth={22} strokeLinecap="round" />
        <line x1={gx(41)} x2={gx(41 + 9 * pB)} y1={690} y2={690} stroke={RENK.yesil} strokeWidth={34} opacity={pB > 0 ? 1 : 0} />
        {[0, 50, 100].map((v) => (
          <text key={v} x={gx(v)} y={742} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 28, fill: RENK.lacivert }}>{v}</text>
        ))}
        <text x={gx(45.5)} y={652} textAnchor="middle" opacity={pB} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.koyuYesil }}>BOILED</text>
      </svg>
    </>
  );
};

export default S39;
