#!/usr/bin/env python3
"""Iteration 612 stdlib: type-(1,3) Nikulin embedding; Weil HT is not IHS.

Even model U² ⊕ D4(-1) primitively embeds in II_{3,19}. Remaining Weil
half-twists have Hodge (2,4,2) and signature (4,4): not K3/IHS.
Unrestricted Hodge is not claimed.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "src"))

from hodge_lab.hk_fourfolds import integer_det  # noqa: E402
from hodge_lab.remaining_weil import REMAINING_CASES  # noqa: E402
from hodge_lab.type13_embedding import (  # noqa: E402
    I26_DIAG,
    U4_DIAG,
    correspondence_barriers,
    d4_cartan,
    disc_group_length,
    disc_group_type,
    even_model_invariants,
    even_ns,
    even_transcendental,
    even_unimodular_exists,
    ihs_targets,
    is_even_gram,
    iteration_612_bundle,
    k3_lattice,
    kuga_satake_flags,
    lefschetz_kunneth_lock,
    nikulin_k3_embedding,
    og10_bbf_gram,
    og6_bbf_gram,
    p_adic_hasse_regression,
    rational_diagonal,
    smith_invariant_factors,
    type13_hodge,
    type13_odd_grams,
    weil_ht_vs_ihs,
)
from hodge_lab.van_geemen import (  # noqa: E402
    hasse_invariant,
    rationally_isometric,
    trace_gram,
)
from hodge_lab.weil_type import disc1_identity  # noqa: E402


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


def hodge_and_odd_models() -> None:
    h = type13_hodge()
    t13, weil = h["type13"], h["weil_ht"]
    if t13 != {
        "type": (1, 3),
        "h20": 1,
        "h11": 6,
        "h02": 1,
        "b2": 8,
        "k3_type": True,
        "weight": 2,
    }:
        fail(f"type13 Hodge {t13}")
    if weil["h20"] != 2 or weil["k3_type"] or weil["b2"] != 8:
        fail("Weil HT still K3 type")
    if h["type13_is_remaining_weil"]:
        fail("type13 leaked as Weil")
    rows = type13_odd_grams()
    if [r["field"] for r in rows] != ["Q(sqrt(-2))", "Q(i)", "Q(sqrt(-5))"]:
        fail("roster")
    if [r["hermitian_det"] for r in rows] != [5, 3, 2]:
        fail("dets")
    for r in rows:
        if r["invariants"]["signature"] != (2, 6):
            fail(f"sig {r['field']}")
        if r["invariants"]["disc_square_class"] != 1:
            fail("disc class")
        if not r["q_isometric_I26"] or not r["odd"]:
            fail("I26 / odd")
        if r["invariants"]["hasse"]["2"] != -1:
            fail("type13 c_2")
    print("type (1,3) Hodge (1,6,1); odd models Q-isometric to I_{2,6}")


def even_lattice_and_nikulin() -> None:
    t = even_transcendental()
    ns = even_ns()
    k3 = k3_lattice()
    if not is_even_gram(t) or not is_even_gram(ns) or not is_even_gram(k3):
        fail("even Grams")
    if integer_det(t) != 4 or integer_det(ns) != -4:
        fail(f"dets T={integer_det(t)} NS={integer_det(ns)}")
    if abs(integer_det(k3)) != 1:
        fail("II_{3,19} unimodular")
    if smith_invariant_factors(t) != (1, 1, 1, 1, 1, 1, 2, 2):
        fail(f"T smith {smith_invariant_factors(t)}")
    if smith_invariant_factors(ns) != (1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2):
        fail("NS smith")
    if disc_group_type(t) != (2, 2) or disc_group_length(t) != 2:
        fail("A_T")
    if disc_group_type(ns) != (2, 2) or disc_group_length(ns) != 2:
        fail("A_NS")
    if even_unimodular_exists(2, 6) or not even_unimodular_exists(3, 19):
        fail("II existence")
    if even_unimodular_exists(4, 4) is not True:
        fail("II_{4,4} exists (Weil HT is not that lattice)")
    if not rationally_isometric(rational_diagonal(t), I26_DIAG):
        fail("even T vs I26")
    if smith_invariant_factors(d4_cartan()) != (1, 1, 2, 2):
        fail("D4 smith")
    model = even_model_invariants()
    nik = model["nikulin"]
    if not nik["exists"] or not nik["unique_up_to_o_k3"]:
        fail("Nikulin embedding")
    if nik["ns_signature"] != (1, 13) or nik["ns_rank"] != 14:
        fail("NS signature")
    if model["T"]["invariants"]["signature"] != (2, 6):
        fail("T signature")
    if model["NS"]["invariants"]["signature"] != (1, 13):
        fail("NS computed signature")
    if not model["abs_disc_T_equals_NS"] or model["lab_cycle"]:
        fail("disc / cycle")
    direct = nikulin_k3_embedding(2, 6, 2)
    if not direct["exists"] or not direct["no_extra_2adic"] or direct["delta"] != 14:
        fail("Nikulin 1.12.4")
    # Coarse length always holds for rank 8, but still lock the numbers.
    if disc_group_length(t) > 22 - 8:
        fail("length vs complement")
    print("even T=U^2+D4(-1) disc 4, A=(Z/2)^2; Nikulin embedding unique")


def ihs_and_p_adic() -> None:
    ihs = weil_ht_vs_ihs()
    if ihs["weil_ht_h20"] != 2 or ihs["weil_ht_signature"] != (4, 4):
        fail("Weil HT Hodge/sig")
    if ihs["any_ihs_match"] or not ihs["ihs_all_h20_eq_1"]:
        fail("IHS h20")
    if not ihs["ihs_all_sig_3_b2minus3"]:
        fail("IHS signature pattern")
    og6, og10 = ihs["og6"], ihs["og10"]
    if og6["signature"] != (3, 5) or og6["abs_disc"] != 3 or og6["h20"] != 1:
        fail("OG6")
    if og10["signature"] != (3, 21) or og10["abs_disc"] != 3 or og10["b2"] != 24:
        fail("OG10")
    if not is_even_gram(og6_bbf_gram()) or not is_even_gram(og10_bbf_gram()):
        fail("OG even")
    for r in ihs["members"]:
        if r["q_isometric_U4"] or r["q_isometric_OG6"] or r["q_isometric_OG10"]:
            fail(f"false isometry {r['field']}")
        if r["p_adic"]["2"]["c_ht"] != -1 or r["p_adic"]["2"]["c_U4"] != 1:
            fail("c_2 HT vs U4")
        if r["p_adic"]["2"]["isometric_U4_Qp"]:
            fail("Q_2 isometry to U4")
        if not r["signature_vs_ihs_pattern"] or not r["h20_vs_ihs"]:
            fail("pattern flags")
        if not r["odd_vs_ihs_even"]:
            fail("parity")
    # Residue-prime Hasse: not just integer discs.
    qi = next(r for r in ihs["members"] if r["field"] == "Q(i)")
    if qi["p_adic"]["3"]["c_ht"] != -1:
        fail("Q(i) c_3")
    d2 = next(r for r in ihs["members"] if r["field"] == "Q(sqrt(-2))")
    d5 = next(r for r in ihs["members"] if r["field"] == "Q(sqrt(-5))")
    if d2["p_adic"]["5"]["c_ht"] != -1 or d5["p_adic"]["5"]["c_ht"] != -1:
        fail("c_5")
    pad = p_adic_hasse_regression()
    if not pad["hilbert_ok"] or not pad["type13_odd_all_I26"]:
        fail("p-adic locks")
    if not pad["even_T_q_isometric_I26"] or pad["even_T_c2"] != -1:
        fail("even T Hasse")
    if pad["U4_c2"] != 1 or not pad["weil_ht_none_U4"]:
        fail("U4 vs Weil HT")
    names = [t["name"] for t in ihs_targets()]
    if "OG6" not in names or "Prym-Tyurin" not in names or "A^[n]" not in names:
        fail("IHS roster")
    ks = kuga_satake_flags()
    if ks["ks_dimension"] != 64 or ks["abelian_fourfold_dimension"] != 4:
        fail("KS dim")
    if ks["ks_lab_cycle"] or ks["produces_weil_22_cycle"]:
        fail("KS cycle leak")
    print("Weil HT: h^{2,0}=2, sig (4,4), c_2=-1 vs U^4; OG6 is (3,5) disc 3")


def regression_and_certificate() -> None:
    ident = disc1_identity()
    if not ident["vectors_equal"] or ident["rank"] != 2:
        fail("disc=1")
    table = lefschetz_kunneth_lock()
    if table["S3xS3"] != 103 or table["S3xS3xP1"] != 123 or table["FxF"] != 404:
        fail("locked counts")
    if table["S3xF"] != 202:
        fail("S3 x F")
    path = ROOT / "research" / "certificates" / "iteration_612" / "type13_embedding.json"
    stored = json.loads(path.read_text())
    if stored["lab_cycle"] is not False or stored["unrestricted_HC"] != "open":
        fail("certificate scope")
    if stored["nikulin_embeds"] is not True or stored["type13_is_remaining_weil"] is not False:
        fail("certificate Nikulin")
    if stored["T_abs_disc"] != 4 or stored["T_ell"] != 2:
        fail("certificate T")
    if stored["weil_ht_h20"] != 2 or stored["any_ihs_match"] is not False:
        fail("certificate IHS")
    if stored["ks_produces_weil_22_cycle"] is not False:
        fail("certificate KS")
    barrier = json.loads(
        (ROOT / "research" / "registries" / "barriers.json").read_text()
    )
    ids = [e["id"] for e in barrier["entries"]]
    if "type13-embeds-not-weil" not in ids or "ihs-signature-not-4-4" not in ids:
        fail("barrier ids")
    if any(e.get("counterexample_to_HC") for e in barrier["entries"]):
        fail("barrier HC")
    preg = json.loads(
        (ROOT / "research" / "registries" / "preregistration_613.json").read_text()
    )
    if preg["id"] != "HC-613-type13-cm-endomorphism" or preg["status"] != "open":
        fail("preregistration 613")
    if preg["counterexample_to_HC"] is not False:
        fail("613 counterexample")
    preg612 = json.loads(
        (ROOT / "research" / "registries" / "preregistration_612.json").read_text()
    )
    if preg612["id"] != "HC-612-type13-k3-embedding":
        fail("612 id")
    if preg612["cycle_constructed"] is not False:
        fail("612 cycle")
    bundle = iteration_612_bundle()
    if bundle["unrestricted_HC"] != "open" or bundle["lab_cycle"]:
        fail("bundle")
    if not bundle["barriers"]["nikulin_embeds"] or not bundle["p_adic"]["hilbert_ok"]:
        fail("bundle barriers")
    if correspondence_barriers()["lab_cycle"]:
        fail("barriers cycle")
    theorems = bundle["theorems"]
    if "unrestricted rational Hodge conjecture" not in theorems["open"]:
        fail("theorems open")
    print("612 certificate: Nikulin embeds, not Weil, 103/123/404/202 locked")


def main() -> None:
    hodge_and_odd_models()
    even_lattice_and_nikulin()
    ihs_and_p_adic()
    regression_and_certificate()
    print("ALL_612_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
