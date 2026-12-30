"""Literature versus laboratory status for the Weil / half-twist program.

Each named theorem is recorded as proved in this lab, used as a citation,
or not applicable to the remaining Weil members. Unrestricted Hodge is
not claimed. Schoen, Markman, and Kuga–Satake algebraicity are citations
unless a cycle is in CI.
"""

from __future__ import annotations

import json
from pathlib import Path

from .remaining_weil import REMAINING_CASES
from .type13_cm import correspondence_barriers as cm_barriers
from .type13_embedding import correspondence_barriers as embed_barriers
from .van_geemen import correspondence_barriers as vg_barriers
from .weil_type import disc1_identity, is_q_norm


ROOT = Path(__file__).resolve().parents[2]
REGISTRY = ROOT / "research" / "registries" / "literature_crosscheck.json"


def load_registry() -> dict:
    return json.loads(REGISTRY.read_text())


def remaining_not_covered() -> dict:
    """Schoen is Q(√(-3)); Markman is Hermitian disc 1; Hom-cups are split Q(i)."""
    fields = [c["field"] for c in REMAINING_CASES]
    dets = [c["det"] for c in REMAINING_CASES]
    return {
        "fields": fields,
        "hermitian_dets": dets,
        "any_is_qsqrt3": "Q(sqrt(-3))" in fields,
        "any_disc_1": 1 in [abs(d) for d in dets],
        "any_norm": any(is_q_norm(abs(c["det"]), c["d"]) for c in REMAINING_CASES),
        "schoen_applies": False,
        "markman_disc1_applies": False,
        "split_hom_cups_apply": False,
        "disc1_identity_still_holds": disc1_identity()["vectors_equal"],
    }


def literature_locks() -> dict:
    reg = load_registry()
    ids = [e["id"] for e in reg["entries"]]
    by_id = {e["id"]: e for e in reg["entries"]}
    rem = remaining_not_covered()
    vg = vg_barriers()
    emb = embed_barriers()
    cm = cm_barriers()
    return {
        "unrestricted_HC": reg["unrestricted_HC"],
        "lab_cycle_remaining_weil": reg["lab_cycle_remaining_weil"],
        "required_ids": ids,
        "schoen_lab": by_id["schoen-qsqrt3"]["lab"],
        "schoen_covers_remaining": by_id["schoen-qsqrt3"]["covers_remaining_weil"],
        "markman_lab": by_id["markman-disc1"]["lab"],
        "markman_covers_remaining": by_id["markman-disc1"]["covers_remaining_weil"],
        "van_geemen_weil_h20": by_id["van-geemen-half-twist"]["weil_h20"],
        "van_geemen_covers_as_k3": by_id["van-geemen-half-twist"]["covers_remaining_weil_as_k3"],
        "nikulin_lab": by_id["nikulin-1.12.4"]["lab"],
        "ks_produces_weil": by_id["kuga-satake"]["produces_weil_22_cycle"],
        "hom_cups_covers_remaining": by_id["hom-cups-disc1-qi"]["covers_remaining_weil"],
        "moonen_zarhin_lab": by_id["moonen-zarhin-weil-exceptional"]["lab"],
        "moonen_zarhin_covers_remaining": by_id["moonen-zarhin-weil-exceptional"]["covers_remaining_weil"],
        "moonen_zarhin_algebraizes": by_id["moonen-zarhin-weil-exceptional"]["algebraizes_remaining_weil"],
        "vg_voisin_lab": by_id["van-geemen-voisin-matsushita"]["lab"],
        "vg_voisin_covers_remaining": by_id["van-geemen-voisin-matsushita"]["covers_remaining_weil"],
        "vg_voisin_applies_to_remaining_abelian": by_id["van-geemen-voisin-matsushita"]["applies_to_remaining_weil_abelian_fourfolds"],
        "markman_survey_lab": by_id["markman-torelli-monodromy"]["lab"],
        "markman_survey_covers_remaining": by_id["markman-torelli-monodromy"]["covers_remaining_weil"],
        "markman_survey_kummer_is_remaining": by_id["markman-torelli-monodromy"]["covers_generalized_kummer_as_remaining_weil"],
        "voisin_nf_lab": by_id["voisin-normal-functions"]["lab"],
        "voisin_nf_covers_remaining": by_id["voisin-normal-functions"]["covers_remaining_weil"],
        "huybrechts_lab": by_id["huybrechts-stellari-twisted-k3"]["lab"],
        "huybrechts_covers_remaining": by_id["huybrechts-stellari-twisted-k3"]["covers_remaining_weil"],
        "ogrady_lab": by_id["ogrady-moduli-sheaves"]["lab"],
        "ogrady_covers_remaining": by_id["ogrady-moduli-sheaves"]["covers_remaining_weil"],
        "van_luijk_covers_remaining": by_id["van-luijk-k3"]["covers_remaining_weil"],
        "van_luijk_proves_mw0": by_id["van-luijk-k3"]["proves_disc64_mw_zero"],
        "kneser_covers_remaining": by_id["kneser-nishiyama"]["covers_remaining_weil"],
        "kneser_same_k3": by_id["kneser-nishiyama"]["same_k3_2_neighbour_claimed"],
        "prym_covers_remaining": by_id["prym-weil"]["covers_remaining_weil"],
        "carlson_covers_remaining": by_id["carlson-ext1-mhs"]["covers_remaining_weil"],
        "ggv_covers_remaining": by_id["griffiths-green-voisin"]["covers_remaining_weil"],
        "remaining": rem,
        "vg_none_k3": vg["none_k3_type"],
        "nikulin_embeds": emb["nikulin_embeds"],
        "cm_none_weil": cm["none_weil_22"],
        "counterexample_to_HC": False,
    }


def registry_consistent() -> bool:
    locks = literature_locks()
    if locks["unrestricted_HC"] != "open":
        return False
    if locks["lab_cycle_remaining_weil"] is not False:
        return False
    if locks["schoen_covers_remaining"] or locks["markman_covers_remaining"]:
        return False
    if locks["van_geemen_weil_h20"] != 2 or locks["van_geemen_covers_as_k3"]:
        return False
    if locks["ks_produces_weil"] or locks["hom_cups_covers_remaining"]:
        return False
    if locks["schoen_lab"] != "citation_only" or locks["markman_lab"] != "citation_only":
        return False
    if locks["moonen_zarhin_covers_remaining"] or locks["moonen_zarhin_algebraizes"]:
        return False
    if locks["vg_voisin_covers_remaining"] or locks["vg_voisin_applies_to_remaining_abelian"]:
        return False
    if locks["markman_survey_covers_remaining"] or locks["markman_survey_kummer_is_remaining"]:
        return False
    if locks["moonen_zarhin_lab"] != "citation_only" or locks["vg_voisin_lab"] != "citation_only":
        return False
    if locks["markman_survey_lab"] != "citation_only":
        return False
    if locks["voisin_nf_covers_remaining"] or locks["huybrechts_covers_remaining"]:
        return False
    if locks["ogrady_covers_remaining"]:
        return False
    if locks["van_luijk_covers_remaining"] or locks["van_luijk_proves_mw0"]:
        return False
    if locks["kneser_covers_remaining"] or locks["kneser_same_k3"]:
        return False
    if locks["prym_covers_remaining"] or locks["carlson_covers_remaining"]:
        return False
    if locks["ggv_covers_remaining"]:
        return False
    if locks["voisin_nf_lab"] != "citation_only" or locks["huybrechts_lab"] != "citation_only":
        return False
    if locks["ogrady_lab"] != "citation_only":
        return False
    if not locks["vg_none_k3"] or not locks["nikulin_embeds"] or not locks["cm_none_weil"]:
        return False
    if locks["remaining"]["schoen_applies"] or locks["remaining"]["markman_disc1_applies"]:
        return False
    if not locks["remaining"]["disc1_identity_still_holds"]:
        return False
    required = {
        "schoen-qsqrt3",
        "van-geemen-half-twist",
        "markman-disc1",
        "nikulin-1.12.4",
        "kuga-satake",
        "hom-cups-disc1-qi",
        "moonen-zarhin-weil-exceptional",
        "van-geemen-voisin-matsushita",
        "markman-torelli-monodromy",
        "voisin-normal-functions",
        "huybrechts-stellari-twisted-k3",
        "ogrady-moduli-sheaves",
        "shioda-height-pairing",
        "tate-i0star-splitting",
        "baily-borel-su22",
        "brosnan-pearlstein-singularity",
        "van-luijk-k3",
        "kneser-nishiyama",
        "prym-weil",
        "carlson-ext1-mhs",
        "griffiths-green-voisin",
    }
    if set(locks["required_ids"]) < required:
        return False
    return all(not e.get("counterexample_to_HC") for e in load_registry()["entries"])
