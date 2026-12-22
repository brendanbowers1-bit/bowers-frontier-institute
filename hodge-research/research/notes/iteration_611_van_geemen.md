# What is proved, what is verified, and what remains open

Date: 22 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

## van Geemen half-twist of remaining Weil members

The three members of iteration 610 have Weil type \((2,2)\). Their
half-twists \(V(1/2)\) are weight-2 Hodge structures on the same
\(\mathbb Q^8\) with
\[
(h^{2,0},h^{1,1},h^{0,2})=(2,4,2),\qquad b_2=8.
\]
That is **not** K3 type (\(h^{2,0}=1\)) and is not the Hodge structure of
\(K3^{[2]}\) (\(b_2=23\), \(h^{2,0}=1\)) or \(K_2\) (\(b_2=7\),
\(h^{2,0}=1\)).

## Polarized lattice (trace form)

\(B(x,y)=E(x,\sqrt{-d}\,y)\) is \(\mathrm{diag}(a_j, a_j d)\) on the four
factors. For every remaining Hermitian diagonal this has signature
\((4,4)\), disc square-class \(1\), is odd, and has Hasse invariant
\(c_2=-1\).

| Target | \(h^{2,0}\) | rank | signature | disc class |
| --- | --- | --- | --- | --- |
| Weil HT | 2 | 8 | \((4,4)\) | 1 |
| \(T(S_3)\) | 1 | 12 | \((2,10)\) | 1 |
| \(T(F)\) | 1 | 2 | \((2,0)\) | 1 |
| \(K3^{[2]}\) | 1 | 23 | \((3,20)\) | 2 |
| \(K_2\) | 1 | 7 | \((3,4)\) | 6 |

Hasse–Minkowski: none of the three trace forms is isometric over
\(\mathbb Q\) to those lab lattices.

## Square-6 hyperplane versus \(K_2\)

Meyer’s theorem: an indefinite rank-\(8\) form represents \(6\). The
orthogonal of a vector of square \(6\) has rank \(7\), signature
\((3,4)\), disc class \(6\) — the coarse invariants of \(K_2\). The
Hasse invariant at \(2\) is \(+1\) on that hyperplane and \(-1\) on
\(K_2\). They are **not** isometric over \(\mathbb Q\).

## Type \((1,3)\) (not remaining Weil)

The same construction for CM type \((1,3)\) yields \(h^{2,0}=1\),
signature \((2,6)\), which **is** K3 type of rank \(8\). It is not the
Hodge structure of a remaining Weil fourfold. Endomorphism field \(K\)
would force \(\mathrm{MT}\simeq U(1,3)\), unlike \(T(S_3)\) (\(\mathrm{SO}(T)\),
rank \(12\)) or \(T(F)\) (rank \(2\)).

## Open

- A cycle for remaining Weil \(W_K\) (`HC-610-remaining-weil`).
- Even-integral embedding of a type-\((1,3)\) half-twist into
  \(\mathrm{II}_{3,19}\) (`HC-612-type13-k3-embedding`).
- Unrestricted Hodge.

## Next target (pre-registered)

`HC-612-type13-k3-embedding`: Nikulin primitive embedding of an even
model of the type-\((1,3)\) half-twist into the K3 lattice, or a
discriminant-form obstruction. Does not settle Weil type \((2,2)\).
