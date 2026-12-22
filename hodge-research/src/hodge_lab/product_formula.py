"""Hodge classes of type (2,2) on a product of complex projective K3 surfaces.

Künneth and Lefschetz (1,1) give, for K3 surfaces S and S',

    dim Hdg^{2,2}(S × S') = 2 + ρ(S) ρ(S') + rank Hom_Hdg(T(S), T(S')).

The first summand is the two point classes. The middle term is NS ⊠ NS.
Mixed Hom(NS, T) vanishes because T ∩ H^{1,1} = 0. Hom_Hdg of the
transcendental Hodge structures is a vector space over the common
endomorphism field (Zarhin): its Q-rank is 0 if the structures are not
isomorphic, and [E:Q] if they are.

Real multiplication (totally real E) and complex multiplication (CM field
E) are both encoded by the Q-degree of E. The false fivefold count 126 is
the degree-4 RM substitution in the S_3 square-times-P^1 formula; the
true count with End = Q is 123. The difference 3 is the three non-identity
embeddings of Q(μ).

This module does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

from dataclasses import dataclass


class HodgeLabError(ValueError):
    """Invalid Hodge-structure input."""


# Settled integers from iterations 603–604. Changing any of these without
# changing the formula is the error-3 regression class.
S3_RHO = 10
S3_T_RANK = 12
S3_END_DEGREE = 1  # End_Hdg(T(S_3)) = Q
FERMAT_RHO = 20
FERMAT_T_RANK = 2
FERMAT_END_DEGREE = 2  # Q(i)
FALSE_RM_DEGREE = 4  # Q(μ), μ = ζ_16 + ζ_16^{-1}

HDG_S3XS3 = 103
HDG_S3XS3XP1 = 123
HDG_FALSE_RM_FIVEFOLD = 126
HDG_FXF = 404
HDG_S3XF = 202  # 2 + 10*20 + 0; Hom_Hdg(T(S_3), T(F)) = 0
ERROR_3 = 3


def _check_picard(rho: int) -> None:
    if not isinstance(rho, int) or rho < 1 or rho > 20:
        raise HodgeLabError(f"K3 Picard number must be an integer in 1..20, got {rho}")


def _check_t_rank(t_rank: int) -> None:
    if not isinstance(t_rank, int) or t_rank < 2 or t_rank > 21:
        raise HodgeLabError(f"K3 transcendental rank must be in 2..21, got {t_rank}")


def _check_end_degree(end_degree: int, t_rank: int) -> None:
    if not isinstance(end_degree, int) or end_degree < 1:
        raise HodgeLabError(f"endomorphism degree must be a positive integer, got {end_degree}")
    if t_rank % end_degree != 0:
        raise HodgeLabError(
            f"endomorphism degree {end_degree} must divide transcendental rank {t_rank}"
        )


def hom_hdg_rank(
    *,
    t_rank_a: int,
    t_rank_b: int,
    end_degree_a: int,
    end_degree_b: int,
    isomorphic: bool,
) -> int:
    """Q-rank of Hom_Hdg(T(S), T(S')) for irreducible K3 Hodge structures.

    Zarhin: End_Hdg(T) is a field E and T is irreducible as an E-Hodge
    structure. A morphism of irreducibles is zero or an isomorphism, so
    Hom is zero unless the Hodge structures are isomorphic, in which case
    Hom_Hdg = End_Hdg has Q-rank [E:Q].

    Real multiplication and CM are both covered: pass [E:Q] as the degree.
    """
    _check_t_rank(t_rank_a)
    _check_t_rank(t_rank_b)
    _check_end_degree(end_degree_a, t_rank_a)
    _check_end_degree(end_degree_b, t_rank_b)
    if not isomorphic:
        return 0
    if t_rank_a != t_rank_b:
        raise HodgeLabError("isomorphic transcendental Hodge structures have equal rank")
    if end_degree_a != end_degree_b:
        raise HodgeLabError("isomorphic transcendental Hodge structures share End")
    return end_degree_a


def hdg_k3_product(rho_a: int, rho_b: int, hom_rank: int) -> int:
    """dim Hdg^{2,2}(S × S') = 2 + ρ ρ' + rank Hom_Hdg(T, T')."""
    _check_picard(rho_a)
    _check_picard(rho_b)
    if not isinstance(hom_rank, int) or hom_rank < 0:
        raise HodgeLabError(f"Hom rank must be a nonnegative integer, got {hom_rank}")
    t_a = 22 - rho_a
    t_b = 22 - rho_b
    if hom_rank and t_a != t_b:
        raise HodgeLabError("nonzero Hom_Hdg requires equal transcendental ranks")
    return 2 + rho_a * rho_b + hom_rank


def hdg_k3_square(rho: int, end_degree: int) -> int:
    """dim Hdg^{2,2}(S × S) = 2 + ρ² + dim End_Hdg(T)."""
    _check_picard(rho)
    t_rank = 22 - rho
    _check_end_degree(end_degree, t_rank)
    return hdg_k3_product(rho, rho, end_degree)


def ns_of_k3_product(rho_a: int, rho_b: int) -> int:
    """NS(S × S') = NS(S) ⊕ NS(S') because H¹ of a K3 vanishes. Rank ρ+ρ'."""
    _check_picard(rho_a)
    _check_picard(rho_b)
    return rho_a + rho_b


def hdg_k3_square_times_p1(rho: int, end_degree: int) -> int:
    """(2,2)-classes on S×S×P¹: Hdg^{2,2}(S×S) ⊕ NS(S×S)."""
    return hdg_k3_square(rho, end_degree) + ns_of_k3_product(rho, rho)


@dataclass(frozen=True)
class K3Surface:
    """Numerical Hodge data of a projective K3 surface in the lab."""

    name: str
    rho: int
    end_field: str
    end_degree: int
    end_type: str  # "Q", "RM", or "CM"

    @property
    def t_rank(self) -> int:
        return 22 - self.rho

    def hom_to(self, other: "K3Surface", *, isomorphic: bool) -> int:
        return hom_hdg_rank(
            t_rank_a=self.t_rank,
            t_rank_b=other.t_rank,
            end_degree_a=self.end_degree,
            end_degree_b=other.end_degree,
            isomorphic=isomorphic,
        )

    def hdg_product(self, other: "K3Surface", *, isomorphic: bool) -> int:
        return hdg_k3_product(self.rho, other.rho, self.hom_to(other, isomorphic=isomorphic))

    def hdg_square(self) -> int:
        return hdg_k3_square(self.rho, self.end_degree)

    def hdg_square_times_p1(self) -> int:
        return hdg_k3_square_times_p1(self.rho, self.end_degree)


S3 = K3Surface("S3", S3_RHO, "Q", S3_END_DEGREE, "Q")
FERMAT = K3Surface("Fermat", FERMAT_RHO, "Q(i)", FERMAT_END_DEGREE, "CM")


def regression_table() -> dict:
    """Machine-checkable integers that must not regress."""
    s3xs3 = S3.hdg_square()
    five = S3.hdg_square_times_p1()
    false_five = hdg_k3_square_times_p1(S3_RHO, FALSE_RM_DEGREE)
    fxf = FERMAT.hdg_square()
    return {
        "S3xS3": s3xs3,
        "S3xS3xP1": five,
        "false_RM_fivefold": false_five,
        "FxF": fxf,
        "error_3": false_five - five,
        "S3xF_hom0": S3.hdg_product(FERMAT, isomorphic=False),
        "S3xF": S3.hdg_product(FERMAT, isomorphic=False),
    }


def check_regression() -> dict:
    """Fail loudly if 103 / 123 / 126 / 404 or the error-3 class drift."""
    table = regression_table()
    expected = {
        "S3xS3": HDG_S3XS3,
        "S3xS3xP1": HDG_S3XS3XP1,
        "false_RM_fivefold": HDG_FALSE_RM_FIVEFOLD,
        "FxF": HDG_FXF,
        "error_3": ERROR_3,
        "S3xF_hom0": 2 + S3_RHO * FERMAT_RHO,
        "S3xF": HDG_S3XF,
    }
    for key, value in expected.items():
        if table[key] != value:
            raise HodgeLabError(f"regression {key}: got {table[key]}, expected {value}")
    if table["false_RM_fivefold"] - table["S3xS3xP1"] != ERROR_3:
        raise HodgeLabError("error-3 identity failed")
    if hdg_k3_square(S3_RHO, FALSE_RM_DEGREE) != 2 + S3_RHO * S3_RHO + FALSE_RM_DEGREE:
        raise HodgeLabError("RM square formula")
    return table
