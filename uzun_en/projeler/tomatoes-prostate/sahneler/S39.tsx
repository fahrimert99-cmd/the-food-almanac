// Sahne 39 — NCI: kanıt yeterli değil; boş kitap sayfalarına yazılır.
import React from "react";
import { ANTON, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const Satir: React.FC<{ t: number; bas: number; x: number; y: number; aci: number; boyut: number; renk: string; metin: string; bitis?: number }> = ({
  t, bas, x, y, aci, boyut, renk, metin, bitis = 1e9,
}) => {
  const a = eout(ilerle(t, bas, 0.45)) * sol(t, bitis);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${aci}deg) translateY(${(1 - a) * 12}px)`,
      opacity: a, fontFamily: ANTON, fontSize: boyut, color: renk, whiteSpace: "nowrap" }}>{metin}</div>
  );
};

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        {/* sol sayfa */}
        <Satir t={t} bas={K(0, "not enough")} x={680} y={340} aci={-12} boyut={68} renk={RENK.mercan} metin="NOT ENOUGH" />
        <Satir t={t} bas={K(0, "evidence")} x={738} y={440} aci={-12} boyut={84} renk={RENK.lacivert} metin="EVIDENCE" />
        {/* sağ sayfa */}
        <Satir t={t} bas={K(0, "lycopene")} x={1120} y={240} aci={-6} boyut={54} renk={RENK.koyuYesil} metin="LYCOPENE" />
        <Satir t={t} bas={K(0, "prevent")} x={1165} y={320} aci={-6} boyut={54} renk={RENK.lacivert} metin="PREVENT?" />
        <Satir t={t} bas={K(0, "treat")} x={1200} y={395} aci={-6} boyut={54} renk={RENK.lacivert} metin="TREAT?" />
        <Satir t={t} bas={K(0, "prostate")} x={1235} y={462} aci={-6} boyut={32} renk={RENK.gri} metin="PROSTATE CANCER" />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "National")} metin="National Cancer Institute" />
      <VurguRozet t={t} bas={K(1, "FDA")} x={1690} y={130} vurgu="FDA" not="has not approved lycopene" genislik={360} boyut={84} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1510, width: 360, top: 345, textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 27,
        color: RENK.lacivert, opacity: eout(ilerle(t, K(1, "as a cancer"), 0.5)) * eout(ilerle(t, c[1].bas, 0.3)) }}>AS A CANCER TREATMENT</div>
    </>
  );
};

export default S39;
