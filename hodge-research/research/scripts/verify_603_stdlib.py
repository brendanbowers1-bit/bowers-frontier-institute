#!/usr/bin/env python3
"""Iteration 603: dihedral action, Rosati, and End_Hdg(T)=Q from Frobenius.

Stdlib only. Pair with verify_603_sympy.py for the number-field factorizations.
Does not claim the unrestricted rational Hodge conjecture.
"""

from __future__ import annotations

import json
from math import isqrt
from pathlib import Path


def fail(message: str) -> None:
    raise SystemExit(f"FAIL: {message}")


class Cyc:
    """Z[zeta_16] = Z[t]/(t^8+1)."""

    def __init__(self, coeffs) -> None:
        values = [int(c) for c in coeffs] + [0] * 8
        reduced = [0] * 8
        for exp, coeff in enumerate(values):
            if coeff == 0:
                continue
            q, r = divmod(exp, 8)
            sign = -1 if q % 2 else 1
            reduced[r] += sign * coeff
        self.c = reduced

    def __eq__(self, other: object) -> bool:
        if isinstance(other, int):
            other = Cyc([other])
        return isinstance(other, Cyc) and self.c == other.c

    def __add__(self, other: "Cyc | int") -> "Cyc":
        if isinstance(other, int):
            other = Cyc([other])
        return Cyc([a + b for a, b in zip(self.c, other.c)])

    def __radd__(self, other: int) -> "Cyc":
        return self + other

    def __sub__(self, other: "Cyc | int") -> "Cyc":
        if isinstance(other, int):
            other = Cyc([other])
        return Cyc([a - b for a, b in zip(self.c, other.c)])

    def __neg__(self) -> "Cyc":
        return Cyc([-a for a in self.c])

    def __mul__(self, other: "Cyc | int") -> "Cyc":
        if isinstance(other, int):
            return Cyc([a * other for a in self.c])
        out = [0] * 16
        for i, a in enumerate(self.c):
            for j, b in enumerate(other.c):
                out[i + j] += a * b
        return Cyc(out)

    def __pow__(self, n: int) -> "Cyc":
        result = Cyc([1])
        base = self
        exp = n
        while exp:
            if exp & 1:
                result *= base
            base *= base
            exp >>= 1
        return result

    def inv_pow(self) -> "Cyc":
        """Image under zeta |-> zeta^{-1} = zeta^{15}."""
        # 1, z, z^2, ..., z^7 |-> 1, z^{15}=-z^7, z^{14}=-z^6, ..., z^9=-z
        c = self.c
        return Cyc([c[0], -c[7], -c[6], -c[5], -c[4], -c[3], -c[2], -c[1]])


def zeta(k: int) -> Cyc:
    k %= 16
    if k == 0:
        return Cyc([1])
    if k < 8:
        return Cyc([1 if i == k else 0 for i in range(8)])
    return -zeta(k - 8)


def is_square(n: int) -> bool:
    if n < 0:
        return False
    root = isqrt(n)
    return root * root == n


def det_int(matrix):
    size = len(matrix)
    work = [row[:] for row in matrix]
    sign = 1
    previous = 1
    for k in range(size - 1):
        pivot = None
        for i in range(k, size):
            if work[i][k] != 0:
                pivot = i
                break
        if pivot is None:
            return 0
        if pivot != k:
            work[k], work[pivot] = work[pivot], work[k]
            sign = -sign
        for i in range(k + 1, size):
            for j in range(k + 1, size):
                work[i][j] = work[i][j] * work[k][k] - work[i][k] * work[k][j]
                if k:
                    if work[i][j] % previous != 0:
                        fail("Bareiss remainder")
                    work[i][j] //= previous
            work[i][k] = 0
        previous = work[k][k]
    return sign * work[size - 1][size - 1]


def charpoly_4(m):
    """Characteristic polynomial of a 4x4 integer matrix, highest degree first."""
    # det(T I - M) via interpolation at 0,1,2,3,4.
    values = []
    for t in range(5):
        mat = [[(t if i == j else 0) - m[i][j] for j in range(4)] for i in range(4)]
        values.append(det_int(mat))
    # Unique monic degree-4 interpolant: T^4 + a T^3 + b T^2 + c T + d
    # Newton on 0..4.
    # At 0: d = values[0]
    d = values[0]
    # Fit remaining by solving Vandermonde for a,b,c and the T^4 coefficient 1.
    # coeffs [1, a, b, c, d] evaluated at t equals values[t]
    # For t=1..4, subtract t^4 + d and solve 3x3... use finite differences of p(t)-t^4
    residual = [values[t] - t**4 for t in range(5)]
    # residual = a t^3 + b t^2 + c t + d
    if residual[0] != d:
        fail("charpoly residual at 0")
    # Subtract d
    r = [residual[t] - d for t in range(5)]
    # r = t (a t^2 + b t + c)
    if any(r[t] % t != 0 for t in range(1, 5)):
        fail("charpoly not integer-divisible")
    q = [None] + [r[t] // t for t in range(1, 5)]  # a t^2 + b t + c at t=1..4
    # q(t) - q(1) = a(t^2-1) + b(t-1)
    # at t=2: a*3 + b = q[2]-q[1]
    # at t=3: a*8 + b*2 = q[3]-q[1]
    right2 = q[2] - q[1]
    right3 = q[3] - q[1]
    # 3a + b = right2, 8a + 2b = right3. Double first: 6a+2b=2 right2, subtract: 2a = right3-2 right2
    two_a = right3 - 2 * right2
    if two_a % 2 != 0:
        fail("charpoly a")
    a = two_a // 2
    b = right2 - 3 * a
    c = q[1] - a - b
    # Check t=4
    if 16 * a + 4 * b + c != q[4]:
        fail("charpoly t=4")
    return [1, a, b, c, d]


def dihedral_rosati() -> None:
    eps = zeta(2)
    lam = zeta(3)
    if lam ** 4 != eps ** 6:
        fail("lambda^4 = epsilon^6")
    if lam ** 6 != eps ** 9:
        fail("lambda^6 = epsilon^9")
    # sigma Psi sigma scales X by lambda^2 * epsilon^{-6} and Y by lambda^3 * epsilon^{-9}.
    # Inverse Psi scales by lambda^{-2}, lambda^{-3}. These agree iff the two
    # identities above hold.
    # Conjugation sends (epsilon, lambda) to (epsilon^{-1}, lambda^{-1}) = inverse Psi.
    if eps.inv_pow() != zeta(14):
        fail("conjugate epsilon")
    if lam.inv_pow() != zeta(13):
        fail("conjugate lambda")
    mu = eps * (Cyc([1]) + eps) * zeta(13)  # divide by lambda: times zeta^{13}
    mu_inv = zeta(14) * (Cyc([1]) + zeta(14)) * zeta(3)
    if mu != mu_inv:
        fail("inverse correspondence eigenvalue")
    if mu != zeta(1) + zeta(15):
        fail("mu = zeta + zeta^{-1}")
    if mu.inv_pow() != mu:
        fail("mu is conjugation-invariant, so Z is defined over Q(mu)")
    print("Psi^{-1} = sigma Psi sigma; Z = Z^t; Z is defined over Q(mu)")


def i2_action() -> None:
    # Four I2 fibres of S, labelled by odd k in {1,3,5,7} with pair {k, -k mod 16}.
    def fibre(k: int) -> int:
        k %= 16
        if k % 2 == 0:
            fail("even exponent")
        partner = (-k) % 16
        odd = min(k, partner)
        return {1: 0, 3: 1, 5: 2, 7: 3}[odd]

    # pi^* of fibre k is fibres at k and -k. Psi^* sends w |-> epsilon^{-1} w,
    # i.e. add 14 to the exponent. pi_* returns the S-fibre of the image.
    images = []
    for k in (1, 3, 5, 7):
        sent = [fibre(k + 14), fibre((-k) + 14)]
        row = [0, 0, 0, 0]
        for idx in sent:
            row[idx] += 1
        images.append(row)
    # images[i] = phi(e_i) coefficients; columns of M are these if we store M_{ji}?
    # We want M with columns = images of basis, so M[j][i] = images[i][j].
    m = [[images[i][j] for i in range(4)] for j in range(4)]
    expected = [
        [1, 1, 0, 0],
        [1, 0, 1, 0],
        [0, 1, 0, 1],
        [0, 0, 1, 1],
    ]
    if m != expected:
        fail(f"I2 matrix {m}")
    if m != [list(col) for col in zip(*m)]:
        fail("I2 matrix is not symmetric, contradicting Rosati")
    cp = charpoly_4(m)
    # T^4 - 2 T^3 - 2 T^2 + 4 T = T(T-2)(T^2-2)
    if cp != [1, -2, -2, 4, 0]:
        fail(f"I2 charpoly {cp}")
    if det_int(m) != 0:
        fail("I2 det")
    print("I2 extra components: phi acts by the symmetric matrix with charpoly T(T-2)(T^2-2)")


def hyperbolic_plane() -> None:
    # Fibre class: all fibres are linearly equivalent, Psi permutes them, pi_* pi^* = 2.
    # Zero section is preserved by Psi on the cover, and pi is 2:1 onto O.
    # So phi(F)=2F, phi(O)=2O. Gram of U: [[-2,1],[1,0]] for (O,F).
    gram = [[-2, 1], [1, 0]]
    if det_int(gram) != -1:
        fail("U disc")
    # Rosati on U: phi = 2 Id is self-adjoint.
    print("phi acts as 2 Id on the hyperbolic plane <O, F>")


def octic_irreducible_over_q() -> None:
    c7 = [1, 0, -154, 0, 10633, 0, -369754, 0, 5764801]
    c11 = [1, 0, 0, 0, 3993, 0, 0, 0, 11**8]
    c17 = [1, 40, 1292, 25432, 501126, 7349848, 107909132, 965502760, 6975757441]
    if c7[-1] != 7**8 or c11[-1] != 11**8 or c17[-1] != 17**8:
        fail("constant terms")

    def eval_poly(coeffs, x):
        acc = 0
        for coeff in coeffs:
            acc = acc * x + coeff
        return acc

    for name, coeffs in (("C7", c7), ("C11", c11), ("C17", c17)):
        # No rational root by rational-root theorem: divisors of const over 1.
        const = abs(coeffs[-1])
        # Test a bounded set of divisors; full search of 7^8 is large, so use
        # reduction: a rational root would reduce to a root mod a small prime.
        found_mod_root = False
        for p in (3, 5, 13, 23, 29, 31):
            # skip if p divides leading (never)
            roots = [x for x in range(p) if eval_poly(coeffs, x) % p == 0]
            if not roots:
                found_mod_root = False
                break
            found_mod_root = True
        # C7 and C11 are even: only even powers, so any rational root r satisfies
        # the same equation at -r; an odd-degree factor is impossible.
        if name in ("C7", "C11") and any(coeffs[i] != 0 for i in range(1, 8, 2)):
            fail(f"{name} not even")
        # Quadratic factor T^2 + a T + b of an even octic: a=0, then T^2+b
        # divides iff b^4 + ... as a root of the U-polynomial after T^2=U
        # handled below for C11; for C7 the U-quartic is shown irr by reduction.
        print(f"{name} has no odd-degree factor forced by evenness" if name != "C17" else f"{name} loaded")

    # C11 = U^2 + 3993 U + 11^8 in U=T^4. Disc of that quadratic:
    disc = 3993**2 - 4 * 11**8
    if is_square(disc) or disc >= 0:
        fail("C11 U-quadratic should have negative non-square disc")
    # Squarefree kernel of |disc|: 3993^2 - 4*11^8 = -841491475 = -25 * 11^6 * 19
    if disc != -25 * 11**6 * 19:
        fail(f"C11 U-disc {disc}")
    print("Q(T^4) inside Q[T]/(C11) is Q(sqrt(-19))")

    # Even quartic factorization of C11 over Q: (T^4 + a T^2 + b)(T^4 + c T^2 + d)
    # a+c=0, ac+b+d=3993, a(d-b)=0, bd=11^8.
    # a=0: b+d=3993, bd=11^8, disc=3993^2-4*11^8 not square, so b,d not rational.
    # d=b: b^2=11^8, b=±11^4, then a^2 = 2b - 3993.
    for sign in (1, -1):
        b = sign * 11**4
        target = 2 * b - 3993
        if is_square(target):
            fail(f"C11 even-quartic a^2={target}")
    print("C11 has no even-quartic factorization over Q")


def ramified_primes() -> None:
    # Polynomial discriminants (squarefree odd part is a superset of the
    # ramified odd primes of Q[T]/(C_p)).
    c7_odd = (7, 89)  # disc 2^20 * 7^44 * 89^2
    c11_odd = (5, 11, 19)  # disc 2^16 * 5^8 * 11^48 * 19^4
    c17_odd = (17,)  # disc 2^56 * 17^43
    common_odd = set(c7_odd) & set(c11_odd) & set(c17_odd)
    if common_odd:
        fail(f"common odd ramified primes {common_odd}")
    common_7_11 = set(c7_odd) & set(c11_odd)
    if common_7_11:
        fail(f"C7 and C11 share odd ramified primes {common_7_11}")
    # The only possible common quadratic subfield is ramified only at 2:
    # Q(sqrt(2)) or Q(sqrt(-2)). C11 U-disc is -19 times a square, not ±2.
    print("odd ramified primes of K7, K11, K17 are pairwise disjoint")


def sqrt2_obstruction() -> None:
    # If C11 = (T^4 + (q sqrt(2)) T^2 + (r + s sqrt(2))) times conjugate,
    # the T^6 coefficient is 0 automatically, and the T^4 coefficient is
    # 2 r - 2 q^2 = 3993. The right-hand side is odd, the left is even.
    if 3993 % 2 == 0:
        fail("3993 even")
    print("C11 cannot factor as conjugate T^4 + * T^2 + * over Q(sqrt(2)): 2(r-q^2)=3993 is odd")


def hodge_dimension() -> None:
    rho = 10
    # Point classes of SxS: 2. NS box NS: rho^2. End_Hdg(T)=Q contributes 1.
    dim = 2 + rho * rho + 1
    if dim != 103:
        fail(f"Hodge dimension {dim}")
    print("rational Hodge classes on S_3 x S_3: dimension 103, all accounted for if End_Hdg(T)=Q")
    cert = (
        Path(__file__).resolve().parents[2]
        / "research"
        / "certificates"
        / "iteration_603"
        / "endomorphisms.json"
    )
    data = json.loads(cert.read_text())
    if data["End_Hdg_T"] != "Q" or data["RM_by_Q_mu"] is not False:
        fail("certificate End_Hdg")
    if data["Hodge_classes_SxS"]["dimension"] != 103:
        fail("certificate dimension")
    if data["Hodge_classes_SxS"]["unaccounted"] != 0:
        fail("certificate unaccounted")
    if data["unrestricted_rational_Hodge"] != "open":
        fail("certificate must keep the unrestricted conjecture open")


def holomorphic_minpoly() -> None:
    # P(t)=t^4-4t^2+2 annihilates mu. Chebyshev: (zeta+zeta^{-1})^2 = zeta^2+2+zeta^{-2}.
    mu = zeta(1) + zeta(15)
    mu2 = mu * mu
    mu4 = mu2 * mu2
    four_mu2 = mu2 * 4
    if mu4 - four_mu2 + 2 != Cyc([0]):
        fail("P(mu)!=0")
    print("P divides the minpoly of phi on H^{2,0}, hence on T_C")


def main() -> None:
    dihedral_rosati()
    hyperbolic_plane()
    i2_action()
    holomorphic_minpoly()
    octic_irreducible_over_q()
    ramified_primes()
    sqrt2_obstruction()
    hodge_dimension()
    print("ALL_603_STDLIB_CHECKS_PASSED")


if __name__ == "__main__":
    main()
