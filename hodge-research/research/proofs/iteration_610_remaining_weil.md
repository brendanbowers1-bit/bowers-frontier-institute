# Iteration 610 — Remaining Weil fourfolds

The unrestricted rational Hodge conjecture is not claimed. No algebraic
cycle is constructed for the three remaining members.

## The roster

Schoen covers \(\mathbb Q(\sqrt{-3})\) at every Hermitian disc (citation,
iteration 609). Markman covers disc \(1\). The split Hom-cups of
iteration 605 cover only \(E^4\), \(K=\mathbb Q(i)\), disc \(1\). The
members still open in this laboratory are

\[
\mathbb Q(\sqrt{-2})\text{ disc }5,\qquad
\mathbb Q(i)\text{ disc }3,\qquad
\mathbb Q(\sqrt{-5})\text{ disc }2.
\]

Residue obstructions: \(p=5\) for det \(5\) on \(\mathbb Q(\sqrt{-2})\),
\(p=3\) for det \(3\) on \(\mathbb Q(i)\), \(p=5\) for det \(2\) on
\(\mathbb Q(\sqrt{-5})\). None is a rational norm.

On \(\mathbb Q(i)\) the abstract \(4\)-vectors of disc \(3\) equal the
disc-\(1\) Hom-cups, but those Hom-divisors do not live on a non-split
fourfold.

## Poincaré pairing identity

The Poincaré pairing \(\langle u,v\rangle\) on \(\bigwedge^4\mathbb Q^8\)
restricts to \(\langle h^2\rangle\oplus W_K\) as
\[
\mathrm{diag}(24,\ 8d^2,\ 8d)
\]
for \(K=\mathbb Q(\sqrt{-d})\) and \(d\in\{1,2,3,5\}\). The summands are
orthogonal. In particular
\[
\det W_K = 64\,d^3,
\]
whose square-free kernel is \(d\). This invariant depends on the field,
not on the Hermitian disc of the polarization.

## Three discs that must not be identified

| Invariant | Values on the remaining roster |
| --- | --- |
| Hermitian disc | \(5,\ 3,\ 2\) |
| Poincaré square-class of \(W_K\) | \(2,\ 1,\ 5\) |
| BBF (\(K3^{[2]}\), \(K_2\)) | \(2,\ 6\) |

For \(d=2\) the Poincaré square-class equals the \(K3^{[2]}\) BBF disc
as integers. That coincidence is recorded and is not a cycle.

## Failed half-twists

Changing the Weil signature from \((2,2)\) to \((4,0)\), \((3,1)\),
\((1,3)\), or \((0,4)\) produces a rank-\(2\) plane that is not of Weil
type and is not the plane \(W_K\). A naive sign-flip is therefore not
van Geemen’s half-twist, which is not constructed here.

## Scope

Algebraicity of the three remaining \(W_K\) is open. Unrestricted Hodge
is open.

## Verifiers

```text
python3 research/scripts/verify_610.py
```
