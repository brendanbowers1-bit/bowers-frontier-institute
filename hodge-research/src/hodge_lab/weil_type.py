"""Weil classes on abelian fourfolds of Weil type.

Let K = Q(√(-d)). Take H = K^4, an 8-dimensional Q-vector space. The Weil
space W_K is the image of ∧^4_K H in ∧^4_Q H ≅ H^4(A, Q). It is 2-dimensional
over Q. A Hodge structure of Weil type (each embedding of K acts on H^{1,0}
with signature (2,2)) places W_K in H^{2,2}.

On the split model A = E^4, E : y^2 = x^3 - x, K = Q(i), discriminant 1,
W_K equals an explicit cup-product of Hom-divisors, computed two ways.

This module does not claim the unrestricted rational Hodge conjecture, and
it does not claim algebraicity of W_K for a general abelian fourfold.
"""

from __future__ import annotations

from itertools import combinations, product
from math import gcd

COMBOS = list(combinations(range(8), 4))
INDEX = {c: i for i, c in enumerate(COMBOS)}
EXT_DIM = 70  # C(8,4)


class HodgeLabError(ValueError):
    """Invalid Weil-type input."""


class Quad:
    """a + b √(-d), with √(-d)^2 = -d."""

    __slots__ = ("a", "b", "d")

    def __init__(self, a: int, b: int = 0, d: int = 1) -> None:
        self.a = int(a)
        self.b = int(b)
        self.d = int(d)

    def __add__(self, other: "Quad") -> "Quad":
        if self.d != other.d:
            raise HodgeLabError("mixed quadratic fields")
        return Quad(self.a + other.a, self.b + other.b, self.d)

    def __mul__(self, other: "Quad | int") -> "Quad":
        if isinstance(other, int):
            return Quad(self.a * other, self.b * other, self.d)
        if self.d != other.d:
            raise HodgeLabError("mixed quadratic fields")
        return Quad(
            self.a * other.a - self.d * self.b * other.b,
            self.a * other.b + self.b * other.a,
            self.d,
        )

    def __rmul__(self, other: int) -> "Quad":
        return self * other

    def __eq__(self, other: object) -> bool:
        return (
            isinstance(other, Quad)
            and (self.a, self.b, self.d) == (other.a, other.b, other.d)
        )

    def is_zero(self) -> bool:
        return self.a == 0 and self.b == 0


def perm_sign(idxs) -> tuple[int, tuple[int, ...]] | tuple[None, None]:
    vals = list(idxs)
    sign = 1
    for a in range(4):
        m = min(range(a, 4), key=lambda t: vals[t])
        if m != a:
            vals[a], vals[m] = vals[m], vals[a]
            sign = -sign
        if a and vals[a] == vals[a - 1]:
            return None, None
    return sign, tuple(vals)


def integer_rank(vectors: list[list[int]]) -> int:
    if not vectors:
        return 0
    rows = [row[:] for row in vectors]
    m = len(rows)
    n = len(rows[0])
    rank = 0
    used = [False] * m
    for col in range(n):
        pivot = None
        for i in range(m):
            if not used[i] and rows[i][col] != 0:
                pivot = i
                break
        if pivot is None:
            continue
        used[pivot] = True
        rank += 1
        piv = rows[pivot][col]
        for i in range(m):
            if i == pivot or rows[i][col] == 0:
                continue
            w = rows[i][col]
            for j in range(n):
                rows[i][j] = rows[i][j] * piv - rows[pivot][j] * w
            g = 0
            for j in range(n):
                g = gcd(g, rows[i][j])
            if g > 1:
                for j in range(n):
                    rows[i][j] //= g
    return rank


def in_q_span(target: list[int], gens: list[list[int]]) -> bool:
    if not gens:
        return all(x == 0 for x in target)
    return integer_rank(gens) == integer_rank(gens + [target])


def _add_wedge(re: list[int], im: list[int], idxs, coeff: Quad) -> None:
    sign, key = perm_sign(idxs)
    if sign is None:
        return
    pos = INDEX[key]
    re[pos] += sign * coeff.a
    im[pos] += sign * coeff.b


def eigen_vector(d: int, factor: int, sign: int) -> list[Quad]:
    """+√(-d) eigenspace vector on one elliptic factor.

    J(α)=β, J(β)=-d α. Weil action is sign * J. The +√(-d) line is
    d α - sign * √(-d) β. For sign=+1 this is of Hodge type (1,0); for
    sign=-1 it is of type (0,1).
    """
    if sign not in (1, -1):
        raise HodgeLabError("Weil sign must be ±1")
    vec = [Quad(0, 0, d) for _ in range(8)]
    a = 2 * factor
    b = a + 1
    vec[a] = Quad(d, 0, d)
    vec[b] = Quad(0, -sign, d)
    return vec


def expand_wedge(vecs: list[list[Quad]]) -> tuple[list[int], list[int]]:
    if len(vecs) != 4:
        raise HodgeLabError("need four vectors")
    d = vecs[0][0].d
    re = [0] * EXT_DIM
    im = [0] * EXT_DIM
    supports = [
        [(i, v[i]) for i in range(8) if not v[i].is_zero()] for v in vecs
    ]
    for choice in product(*supports):
        idxs = [c[0] for c in choice]
        coeff = Quad(1, 0, d)
        for _, c in choice:
            coeff = coeff * c
        _add_wedge(re, im, idxs, coeff)
    return re, im


def reduce_plane(re: list[int], im: list[int]) -> tuple[list[int], list[int]]:
    """Clear a common integer content from the two spanning 4-vectors."""

    def content(v: list[int]) -> int:
        g = 0
        for x in v:
            g = gcd(g, x)
        return g or 1

    def div(v: list[int], g: int) -> list[int]:
        return [x // g for x in v]

    re = div(re, content(re))
    im = div(im, content(im))
    return re, im


def hodge_type(signs: tuple[int, int, int, int]) -> tuple[int, int]:
    """Bidegree of det H_σ: each + is (1,0), each - is (0,1)."""
    p = sum(1 for s in signs if s == 1)
    q = sum(1 for s in signs if s == -1)
    if p + q != 4:
        raise HodgeLabError(f"signs must be four ±1, got {signs}")
    return p, q


def is_weil_signature(signs: tuple[int, int, int, int]) -> bool:
    return hodge_type(signs) == (2, 2)


WEIL_SIGNS: tuple[int, int, int, int] = (1, 1, -1, -1)


def weil_plane(d: int, signs: tuple[int, int, int, int] = WEIL_SIGNS) -> dict:
    """Compute W_K ⊂ ∧^4 H as a Q-plane, with Hodge bidegree from `signs`."""
    if d < 1:
        raise HodgeLabError(f"d must be a positive integer, got {d}")
    vecs = [eigen_vector(d, j, signs[j]) for j in range(4)]
    re, im = expand_wedge(vecs)
    re, im = reduce_plane(re, im)
    rank = integer_rank([re, im])
    p, q = hodge_type(signs)
    return {
        "d": d,
        "field": f"Q(sqrt(-{d}))" if d != 1 else "Q(i)",
        "signs": signs,
        "re": re,
        "im": im,
        "rank": rank,
        "hodge_type": (p, q),
        "is_weil": (p, q) == (2, 2) and rank == 2,
    }


def dim_from_k_linear_algebra() -> int:
    """dim_Q ∧^4_K (K^4) = [K:Q] * 1 = 2. Independent of the expansion."""
    k_degree = 2
    top_exterior_over_k = 1  # dim_K ∧^4 (K^4)
    return k_degree * top_exterior_over_k


def cup_bivectors(left, right) -> list[int]:
    """Cup of two bivectors given as lists of (i, j, coeff) with i, j in 0..7."""
    out = [0] * EXT_DIM
    for i, j, ci in left:
        for k, l, cj in right:
            sign, key = perm_sign((i, j, k, l))
            if sign is None:
                continue
            out[INDEX[key]] += sign * ci * cj
    return out


def bivector_id(j: int, k: int):
    return [(2 * j, 2 * k, 1), (2 * j + 1, 2 * k + 1, 1)]


def bivector_i(j: int, k: int, sign_k: int):
    """Graph of multiplication-by-i on E, with Weil sign on the target factor."""
    return [(2 * j, 2 * k + 1, sign_k), (2 * j + 1, 2 * k, -sign_k)]


def bivector_omega(j: int):
    return [(2 * j, 2 * j + 1, 1)]


def add_scale(acc: list[int], vec: list[int], coeff: int) -> None:
    for i, x in enumerate(vec):
        acc[i] += coeff * x


def polarization_products() -> list[list[int]]:
    omegas = [bivector_omega(j) for j in range(4)]
    return [
        cup_bivectors(omegas[j], omegas[k])
        for j, k in combinations(range(4), 2)
    ]


def h2_class() -> list[int]:
    """h^2 = 2 ∑_{j<k} ω_j ∧ ω_k for h = ω0+ω1+ω2+ω3."""
    acc = [0] * EXT_DIM
    for s in polarization_products():
        add_scale(acc, s, 2)
    return acc


# Closed-form identity for K=Q(i), disc=1, signs (+,+,-,-).
# Derived by solving W_K against Hom-divisor cups, then locked.
DISC1_RE_CUPS = (
    ("id01_id23", -1),
    ("i01_i23", 1),
    ("id02_id13", -2),
)
DISC1_IM_CUPS = (
    ("id01_i23", 1),
    ("i01_id23", 1),
    ("id02_i13", 2),
)


def _disc1_named_cups() -> dict[str, list[int]]:
    signs = WEIL_SIGNS
    id01 = bivector_id(0, 1)
    id23 = bivector_id(2, 3)
    id02 = bivector_id(0, 2)
    id13 = bivector_id(1, 3)
    i01 = bivector_i(0, 1, signs[1])
    i23 = bivector_i(2, 3, signs[3])
    i13 = bivector_i(1, 3, signs[3])
    return {
        "id01_id23": cup_bivectors(id01, id23),
        "i01_i23": cup_bivectors(i01, i23),
        "id02_id13": cup_bivectors(id02, id13),
        "id01_i23": cup_bivectors(id01, i23),
        "i01_id23": cup_bivectors(i01, id23),
        "id02_i13": cup_bivectors(id02, i13),
    }


def disc1_ns_cup_plane() -> tuple[list[int], list[int]]:
    """W_K from Hom-divisor cups on E^4. Algebraic (2,2) classes."""
    named = _disc1_named_cups()
    re = [0] * EXT_DIM
    im = [0] * EXT_DIM
    for name, coeff in DISC1_RE_CUPS:
        add_scale(re, named[name], coeff)
    for name, coeff in DISC1_IM_CUPS:
        add_scale(im, named[name], coeff)
    return reduce_plane(re, im)


def disc1_identity() -> dict:
    """Two methods for discriminant 1: Hodge expansion versus NS cups."""
    expanded = weil_plane(1, WEIL_SIGNS)
    cup_re, cup_im = disc1_ns_cup_plane()
    # The two spanning sets may differ by GL(2,Q). Compare Q-spans.
    span_ok = (
        in_q_span(expanded["re"], [cup_re, cup_im])
        and in_q_span(expanded["im"], [cup_re, cup_im])
        and in_q_span(cup_re, [expanded["re"], expanded["im"]])
        and in_q_span(cup_im, [expanded["re"], expanded["im"]])
    )
    same_vectors = expanded["re"] == cup_re and expanded["im"] == cup_im
    pol = polarization_products()
    in_pol = in_q_span(expanded["re"], pol) and in_q_span(expanded["im"], pol)
    h2 = h2_class()
    with_h2 = integer_rank([expanded["re"], expanded["im"], h2])
    return {
        "rank": expanded["rank"],
        "hodge_type": expanded["hodge_type"],
        "is_weil": expanded["is_weil"],
        "k_algebra_dim": dim_from_k_linear_algebra(),
        "spans_equal": span_ok,
        "vectors_equal": same_vectors,
        "in_polarization_products": in_pol,
        "dim_W_plus_h2": with_h2,
        "re": expanded["re"],
        "im": expanded["im"],
        "cup_re": cup_re,
        "cup_im": cup_im,
    }


def _square_free_kernel(n: int) -> int:
    n = abs(n)
    core = 1
    p = 2
    while p * p <= n:
        exp = 0
        while n % p == 0:
            n //= p
            exp += 1
        if exp % 2:
            core *= p
        p += 1 if p == 2 else 2
    if n > 1:
        core *= n
    return core


def is_q_norm(n: int, d: int) -> bool:
    """Whether n lies in Nm(Q(√(-d))*) = {a^2 + d b^2 | a,b in Q not both 0}.

    Imaginary quadratic norms are positive. Clearing denominators, n is a
    norm iff n t^2 = x^2 + d y^2 for integers x, y, t with t != 0. After
    reducing n to its square-free kernel the search is finite and, for the
    small (n, d) used in the lab, exhaustive.
    """
    if n == 0 or d < 1:
        return False
    if n < 0:
        return False
    core = _square_free_kernel(n)
    bound = core + d + 8
    for t in range(1, bound + 1):
        rhs = core * t * t
        y = 0
        while d * y * y <= rhs:
            rem = rhs - d * y * y
            x = _isqrt(rem)
            if x * x == rem:
                return True
            y += 1
    return False


def _isqrt(n: int) -> int:
    if n < 0:
        return -1
    x = int(n**0.5)
    while x * x > n:
        x -= 1
    while (x + 1) * (x + 1) <= n:
        x += 1
    return x


def hermite_disc_class(diagonal: tuple[int, int, int, int], d: int) -> dict:
    """Discriminant of a diagonal K-Hermitian form, as an integer det and
    whether that det is a norm from K (split vs non-split).
    """
    det = 1
    for a in diagonal:
        det *= a
    split = is_q_norm(abs(det), d)
    return {"diagonal": diagonal, "det": det, "d": d, "is_norm": split, "split": split}


def reject_non_weil(d: int, signs: tuple[int, int, int, int]) -> dict:
    """Negative control: the same K-determinant with a non-Weil signature.

    W_K as a Q-plane still has rank 2, but it is not of type (2,2).
    """
    plane = weil_plane(d, signs)
    return {
        "signs": signs,
        "hodge_type": plane["hodge_type"],
        "rank": plane["rank"],
        "is_weil": plane["is_weil"],
        "rejected": not plane["is_weil"],
    }


def legendre(a: int, p: int) -> int:
    if p <= 2:
        raise HodgeLabError("Legendre symbol needs an odd prime")
    a %= p
    if a == 0:
        return 0
    r = pow(a, (p - 1) // 2, p)
    if r == p - 1:
        return -1
    return 1


def _odd_prime_factors(n: int) -> list[int]:
    n = abs(n)
    out = []
    p = 3
    while p * p <= n:
        if n % p == 0:
            out.append(p)
            while n % p == 0:
                n //= p
        p += 2
    if n > 2:
        out.append(n)
    return out


def residue_obstruction(n: int, d: int) -> dict:
    """Second method: a local square-class obstruction to n ∈ Nm(K*).

    If p is an odd prime dividing the square-free kernel of n, p does not
    divide d, and (-d/p)=-1, then x^2 + d y^2 = n t^2 has no primitive
    solution (descent on v_p). Likewise if p divides d, p does not divide
    n, and (n/p)=-1. For K=Q(i), n≡3 mod 4 is the 2-adic obstruction.
    """
    n_sf = _square_free_kernel(abs(n))
    d_sf = _square_free_kernel(abs(d))
    for p in _odd_prime_factors(n_sf):
        if d_sf % p != 0 and legendre(-d_sf, p) == -1:
            return {
                "n": n_sf,
                "d": d_sf,
                "prime": p,
                "kind": "divides_n",
                "legendre": -1,
            }
    for p in _odd_prime_factors(d_sf):
        if n_sf % p != 0 and legendre(n_sf, p) == -1:
            return {
                "n": n_sf,
                "d": d_sf,
                "prime": p,
                "kind": "divides_d",
                "legendre": -1,
            }
    if d_sf == 1 and n_sf % 4 == 3:
        return {"n": n_sf, "d": d_sf, "prime": 2, "kind": "mod4", "legendre": None}
    return {"n": n_sf, "d": d_sf, "prime": None, "kind": None, "legendre": None}


# Three non-split polarized Weil types, one for each field Q(√(-d)), d=2,3,5.
# Hermitian det is chosen not to be a Q-norm from that field.
NONSPLIT_CASES = (
    {"d": 2, "field": "Q(sqrt(-2))", "hermitian": (1, 1, -1, -5), "det": 5},
    {"d": 3, "field": "Q(sqrt(-3))", "hermitian": (1, 1, -1, -2), "det": 2},
    {"d": 5, "field": "Q(sqrt(-5))", "hermitian": (1, 1, -1, -2), "det": 2},
)

# The next discriminant after 1 for K=Q(i), used to document the E^4 break.
QI_NEXT_DISC = {"d": 1, "field": "Q(i)", "hermitian": (1, 1, -1, -3), "det": 3}

BAD_SIGNATURES = (
    (1, 1, 1, 1),
    (1, 1, 1, -1),
    (1, -1, -1, -1),
    (-1, -1, -1, -1),
)
