"""Exact checks for the Hodge research lab.

The unrestricted rational Hodge conjecture is open. Import
`product_formula` for the K3 × K3 Hodge-class count, `weil_type`
for Weil planes and discriminants, `mt_weil` for the SU(2,2)
decomposition of H^4, `hk_fourfolds` for K3 Mumford–Tate groups
and BBF lattices of K3^{[2]} / K_2(A), `schoen_qsqrt3` for the
Schoen field Q(√(-3)), `remaining_weil` for the three Weil members
outside Schoen, Markman, and Hom-cups, `van_geemen` for the
half-twist of those members, `type13_embedding` for the Nikulin
embedding of the type-(1,3) even model, `type13_cm` for CM on those
even lattices, `literature` for the citation-versus-lab registry,
`remaining_mt` for Mumford–Tate / quaternion KS of remaining members,
`clemens_schmid` for Picard–Lefschetz monodromy, `nikulin_genus`
for the independent discriminant-form verifier, `weierstrass` for
Kodaira models of even type-(1,3) NS, `griffiths_aj` for J^2
infinitesimal invariants, `brauer_mukai` for the Brauer class of
B=(-d, det), `mw_disc4` for the Mordell-Weil rank of the disc-4
Weierstrass, `disc64_si` for the D4^3 model, `disc2500_mw` for
positive-MW frames of disc 2500, `lmhs_boundary` for the
Kerr-Pearlstein LMHS along N(W_K), `mw_disc64` for Lefschetz traces
of D4^3, `disc2500_r1` for the E8+A3 Jacobian and height-625
obstruction, `ks_pathway` for Kuga-Satake versus the remaining Weil
fourfold, `su22_boundary` for the global SU(2,2) Baily-Borel
normal-function check, `mw_disc64_vl` for extra-prime traces and the
palindromic C_5 / van Luijk test, `disc2500_height_red` for the 13p
obstruction and D11 Weierstrass, `weil_cycle_qsqrtm5` for the
intrinsic Q(sqrt(-5)) cycle attack, `su22_ext_certificate` for
the Ext^1_MHS / GGV singularity certificate, and `higher_cm_family`
for Weil planes of Q(sqrt(-7)) / Q(sqrt(-11)) and numerical Hodge
counts of disc-4 K3 products, and `wk_kuneth_support` for the
four-factor Künneth support lemma on W_K, and
`hilbert_norm_crosscheck` for the Magma-free Hilbert-versus-exhaustive
norm agreement test, and `hodge_gap_map` for the literature-grounded
gap map with three tractability-ranked unsolved targets.
"""

from .product_formula import (
    ERROR_3,
    FERMAT,
    HDG_FALSE_RM_FIVEFOLD,
    HDG_FXF,
    HDG_S3XF,
    HDG_S3XS3,
    HDG_S3XS3XP1,
    S3,
    check_regression,
    hdg_k3_product,
    hdg_k3_square,
    hdg_k3_square_times_p1,
    hom_hdg_rank,
)

__all__ = [
    "ERROR_3",
    "FERMAT",
    "HDG_FALSE_RM_FIVEFOLD",
    "HDG_FXF",
    "HDG_S3XF",
    "HDG_S3XS3",
    "HDG_S3XS3XP1",
    "S3",
    "check_regression",
    "hdg_k3_product",
    "hdg_k3_square",
    "hdg_k3_square_times_p1",
    "hom_hdg_rank",
]
