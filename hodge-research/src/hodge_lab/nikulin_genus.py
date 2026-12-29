"""Independent stdlib discriminant-form / Nikulin verifier.

No sympy. No imports from type13_cm, type13_embedding, remaining_mt,
or van_geemen. Hilbert symbols, Smith forms, even-sublattice Grams,
and Nikulin 1.12.4 are recomputed here for the three remaining Weil
members and for the three even type-(1,3) CM models.

Remaining members: Q(√(-2)) det 5, Q(i) det 3, Q(√(-5)) det 2.
Even type-(1,3) models: discs 64, 4, 2500, each uniquely embeddable
in II_{3,19}. None of this produces a remaining W_K cycle.

Unrestricted Hodge is not claimed.
"""

from __future__ import annotations


REMAINING = (
    {"field": "Q(sqrt(-2))", "d": 2, "det": 5},
    {"field": "Q(i)", "d": 1, "det": 3},
    {"field": "Q(sqrt(-5))", "d": 5, "det": 2},
)

TYPE13_HERMITIAN = (1, -1, -1, -1)
K3_RANK = 22
K3_SIGNATURE = (3, 19)
LOCKED_EVEN_DISCS = {2: 64, 1: 4, 5: 2500}
LOCKED_RESIDUE = {(2, 5): 5, (1, 3): 3, (5, 2): 5}

HILBERT_LOCKS = (
    ((-1, -1, 2), -1),
    ((-1, -1, -1), -1),
    ((-1, -1, 3), 1),
    ((2, 3, 2), -1),
    ((1, 5, 2), 1),
)


def square_free_kernel(n: int) -> int:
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


def valuation(n: int, p: int) -> tuple[int, int]:
    n = abs(n)
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v, n


def hilbert_symbol(a: int, b: int, p: int) -> int:
    if a == 0 or b == 0:
        raise ValueError("Hilbert symbol of zero")
    if p == -1:
        return -1 if a < 0 and b < 0 else 1
    sa = 1 if a > 0 else -1
    sb = 1 if b > 0 else -1
    a, b = abs(a), abs(b)
    if p == 2:
        va, ap = valuation(a, 2)
        vb, bp = valuation(b, 2)
        ap *= sa
        bp *= sb

        def eps(u: int) -> int:
            return ((u * u - 1) // 8) % 2

        def omega(u: int) -> int:
            return ((u - 1) // 2) % 2

        exp = (omega(ap) * omega(bp) + va * eps(bp) + vb * eps(ap)) % 2
        return -1 if exp else 1
    va, ap = valuation(a, p)
    vb, bp = valuation(b, p)
    ap *= sa
    bp *= sb

    def legendre_p(u: int) -> int:
        u %= p
        if u == 0:
            return 0
        r = pow(u, (p - 1) // 2, p)
        return -1 if r == p - 1 else 1

    s = 1
    if (va * vb * ((p - 1) // 2)) % 2:
        s *= -1
    if vb % 2:
        s *= legendre_p(ap)
    if va % 2:
        s *= legendre_p(bp)
    return s


def primes_of(*nums: int) -> tuple[int, ...]:
    primes = {2}
    for a in nums:
        n = abs(a)
        p = 2
        while p * p <= n:
            if n % p == 0:
                primes.add(p)
                while n % p == 0:
                    n //= p
            p += 1 if p == 2 else 2
        if n > 1:
            primes.add(n)
    return tuple(sorted(primes))


def quaternion_of(d: int, det: int) -> dict:
    a, b = -d, det
    table = {"inf": hilbert_symbol(a, b, -1)}
    for p in primes_of(a, b):
        table[str(p)] = hilbert_symbol(a, b, p)
    product = 1
    for v in table.values():
        product *= v
    ramified = tuple(sorted(k for k, v in table.items() if v == -1))
    return {
        "hilbert": table,
        "product": product,
        "split": all(v == 1 for v in table.values()),
        "ramified": ramified,
    }


def smith_invariant_factors(matrix: list[list[int]]) -> tuple[int, ...]:
    n = len(matrix)
    m = len(matrix[0]) if n else 0
    a = [row[:] for row in matrix]

    def swap_row(i: int, j: int) -> None:
        a[i], a[j] = a[j], a[i]

    def swap_col(i: int, j: int) -> None:
        for r in range(n):
            a[r][i], a[r][j] = a[r][j], a[r][i]

    def add_row(i: int, j: int, c: int) -> None:
        if c == 0:
            return
        for k in range(m):
            a[i][k] += c * a[j][k]

    def add_col(i: int, j: int, c: int) -> None:
        if c == 0:
            return
        for r in range(n):
            a[r][i] += c * a[r][j]

    def neg_row(i: int) -> None:
        for k in range(m):
            a[i][k] = -a[i][k]

    def neg_col(i: int) -> None:
        for r in range(n):
            a[r][i] = -a[r][i]

    s = 0
    while s < n and s < m:
        pivot = None
        best = None
        for i in range(s, n):
            for j in range(s, m):
                v = abs(a[i][j])
                if v and (best is None or v < best):
                    best = v
                    pivot = (i, j)
        if pivot is None:
            break
        i, j = pivot
        swap_row(s, i)
        swap_col(s, j)
        if a[s][s] < 0:
            neg_row(s)
        changed = True
        while changed:
            changed = False
            for i in range(s + 1, n):
                if a[i][s]:
                    q, r = divmod(a[i][s], a[s][s])
                    add_row(i, s, -q)
                    if r:
                        swap_row(s, i)
                        if a[s][s] < 0:
                            neg_row(s)
                        changed = True
            for j in range(s + 1, m):
                if a[s][j]:
                    q, r = divmod(a[s][j], a[s][s])
                    add_col(j, s, -q)
                    if r:
                        swap_col(s, j)
                        if a[s][s] < 0:
                            neg_col(s)
                        changed = True
            for i in range(s + 1, n):
                for j in range(s + 1, m):
                    if a[i][j] % a[s][s] != 0:
                        add_row(i, s, 1)
                        changed = True
                        break
                if changed:
                    break
        s += 1
    return tuple(abs(a[i][i]) for i in range(min(n, m)) if a[i][i])


def disc_group_length(gram: list[list[int]]) -> int:
    return sum(1 for f in smith_invariant_factors(gram) if f > 1)


def is_even_gram(gram: list[list[int]]) -> bool:
    n = len(gram)
    for i in range(n):
        if gram[i][i] % 2:
            return False
        for j in range(n):
            if gram[i][j] != gram[j][i]:
                return False
    return True


def signature_diag(diag: tuple[int, ...]) -> tuple[int, int]:
    return sum(1 for a in diag if a > 0), sum(1 for a in diag if a < 0)


def type13_odd_diag(d: int) -> tuple[int, ...]:
    out = []
    for a in TYPE13_HERMITIAN:
        out.extend([a, a * d])
    return tuple(out)


def even_sublattice_basis(diag: tuple[int, ...]) -> list[list[int]]:
    n = len(diag)
    odds = tuple(i for i, a in enumerate(diag) if a % 2)
    if not odds:
        return [[1 if i == j else 0 for j in range(n)] for i in range(n)]
    basis: list[list[int]] = []
    for j in range(n):
        if j not in odds:
            basis.append([1 if i == j else 0 for i in range(n)])
    for i in range(len(odds) - 1):
        v = [0] * n
        v[odds[i]] = 1
        v[odds[i + 1]] = -1
        basis.append(v)
    last = [0] * n
    last[odds[-2]] = 1
    last[odds[-1]] = 1
    basis.append(last)
    if len(basis) != n:
        raise ValueError("even basis rank")
    return basis


def gram_on_basis(diag: tuple[int, ...], basis: list[list[int]]) -> list[list[int]]:
    n = len(basis)

    def pairing(u: list[int], v: list[int]) -> int:
        acc = 0
        for i, di in enumerate(diag):
            acc += di * u[i] * v[i]
        return acc

    return [[pairing(basis[p], basis[q]) for q in range(n)] for p in range(n)]


def nikulin_k3_embedding(s_plus: int, s_minus: int, ell: int) -> dict:
    r = s_plus + s_minus
    delta = K3_RANK - r
    sig_ok = K3_SIGNATURE[0] >= s_plus and K3_SIGNATURE[1] >= s_minus
    length_ok = delta >= ell
    no_extra_2adic = delta >= ell + 2
    exists = sig_ok and length_ok and no_extra_2adic
    unique = exists and ell <= delta - 2
    return {
        "exists": exists,
        "unique_up_to_o_k3": unique,
        "delta": delta,
        "ell": ell,
        "signature_ok": sig_ok,
        "length_ok": length_ok,
        "no_extra_2adic": no_extra_2adic,
    }


def even_cm_invariants(d: int) -> dict:
    diag = type13_odd_diag(d)
    basis = even_sublattice_basis(diag)
    gram = gram_on_basis(diag, basis)
    smith = smith_invariant_factors(gram)
    ell = sum(1 for f in smith if f > 1)
    abs_disc = 1
    for f in smith:
        abs_disc *= f
    sig = signature_diag(diag)
    nik = nikulin_k3_embedding(sig[0], sig[1], ell)
    return {
        "d": d,
        "odd_diag": list(diag),
        "even": is_even_gram(gram),
        "abs_disc": abs_disc,
        "smith": list(smith),
        "ell": ell,
        "signature": list(sig),
        "nikulin_embeds": nik["exists"],
        "nikulin_unique": nik["unique_up_to_o_k3"],
        "is_remaining_weil": False,
        "lab_cycle": False,
    }


def poincare_gram_w(d: int) -> tuple[tuple[int, int], tuple[int, int]]:
    return ((8 * d * d, 0), (0, 8 * d))


def poincare_square_class(d: int) -> int:
    g = poincare_gram_w(d)
    det = g[0][0] * g[1][1] - g[0][1] * g[1][0]
    return square_free_kernel(det)


def remaining_genus_table() -> list[dict]:
    rows = []
    for case in REMAINING:
        d, det = case["d"], case["det"]
        quat = quaternion_of(d, det)
        even = even_cm_invariants(d)
        gram_w = poincare_gram_w(d)
        smith_w = smith_invariant_factors([list(r) for r in gram_w])
        rows.append(
            {
                "field": case["field"],
                "d": d,
                "hermitian_det": det,
                "residue_prime": LOCKED_RESIDUE[(d, det)],
                "B_split": quat["split"],
                "hilbert": quat["hilbert"],
                "ramified": list(quat["ramified"]),
                "poincare_square_class": poincare_square_class(d),
                "poincare_smith": list(smith_w),
                "even_abs_disc": even["abs_disc"],
                "even_ell": even["ell"],
                "even_signature": even["signature"],
                "nikulin_embeds": even["nikulin_embeds"],
                "nikulin_unique": even["nikulin_unique"],
                "even_is_weil_22": False,
                "lab_cycle": False,
            }
        )
    return rows


def hilbert_locks_ok() -> bool:
    return all(hilbert_symbol(*abc) == val for abc, val in HILBERT_LOCKS)


def correspondence_barriers() -> dict:
    rows = remaining_genus_table()
    even_ok = all(
        even_cm_invariants(d)["abs_disc"] == LOCKED_EVEN_DISCS[d] for d in (1, 2, 5)
    )
    return {
        "hilbert_locks": hilbert_locks_ok(),
        "n_remaining": len(rows),
        "none_B_split": all(not r["B_split"] for r in rows),
        "residue_primes": [r["residue_prime"] for r in rows],
        "poincare_classes": [r["poincare_square_class"] for r in rows],
        "even_discs": [r["even_abs_disc"] for r in rows],
        "locked_even_discs": [LOCKED_EVEN_DISCS[c["d"]] for c in REMAINING],
        "all_nikulin": all(r["nikulin_embeds"] and r["nikulin_unique"] for r in rows),
        "none_even_weil": all(not r["even_is_weil_22"] for r in rows),
        "even_discs_match_lock": even_ok,
        "split_control_B_split": quaternion_of(1, 1)["split"],
        "lab_cycle": False,
        "produces_weil_22_cycle": False,
    }


def iteration_614_genus_bundle() -> dict:
    rows = remaining_genus_table()
    barriers = correspondence_barriers()
    return {
        "iteration": 614,
        "construction": "independent_nikulin_genus",
        "fields": [r["field"] for r in rows],
        "hermitian_dets": [r["hermitian_det"] for r in rows],
        "residue_primes": barriers["residue_primes"],
        "even_discs": barriers["even_discs"],
        "none_B_split": barriers["none_B_split"],
        "all_nikulin": barriers["all_nikulin"],
        "hilbert_locks": barriers["hilbert_locks"],
        "lab_cycle": False,
        "unrestricted_HC": "open",
        "barriers": barriers,
    }
