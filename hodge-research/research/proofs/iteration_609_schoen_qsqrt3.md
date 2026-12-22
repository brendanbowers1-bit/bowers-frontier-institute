# Iteration 609 — Schoen field \(\mathbb Q(\sqrt{-3})\)

The unrestricted rational Hodge conjecture is not claimed. Schoen’s
algebraicity theorem is a citation, not a cycle in this laboratory.

## The field

Let \(\omega\) be a primitive cube root of unity,
\(\omega^2+\omega+1=0\). Then \(\mathbb Q(\omega)=\mathbb Q(\sqrt{-3})\)
and \(\mathbb Z[\omega]\) is the Eisenstein integers, discriminant
\(-3\). Weil type requires an imaginary quadratic field. The real
quadratic \(\mathbb Q(\sqrt{3})\) (\(t^2-3\)) is not a Weil field.

A diagonal Hermitian form of determinant \(1\) is a norm
(\(1=1^2+3\cdot 0^2\)). Determinant \(2\) is not
(\((2/3)=-1\)).

## Cohomology decomposition

As in iteration 607, a general Weil fourfold has
\[
\langle h^2\rangle\oplus W_K
\]
of dimensions \(1+2=3\), type \((2,2)\), with \(W_K\) outside the
polarization products. The same holds for \(d=3\). Lefschetz and
Künneth on abelian fourfolds still give \(b_4=70\) and \(h^{2,2}=36\).

The Poincaré pairing on \(\bigwedge^4\mathbb Q^8\),
\(\langle u,v\rangle=\) coefficient of \(e_0\wedge\cdots\wedge e_7\) in
\(u\wedge v\), restricts to \(\langle h^2\rangle\oplus W_K\) as
\[
\mathrm{diag}(24,8,8)\quad(K=\mathbb Q(i)),\qquad
\mathrm{diag}(24,72,24)\quad(K=\mathbb Q(\sqrt{-3})).
\]
The summands are orthogonal. Both Gram determinants are nonzero.

## The \(\mu_3\) automorphism

On the split member \(A=E_\omega^4\),
\(\sigma=\mathrm{diag}(\omega,\omega,\omega^2,\omega^2)\) is an
automorphism of order \(3\) with \(\det_K\sigma=\omega^6=1\), hence in
\(\mathrm{SU}(V,\Phi)\). It preserves the plane \(W_K\). The integer
proxy \(\mathrm{diag}(2\omega,2\omega,2\omega^2,2\omega^2)\) cubes to
\(8I\) on \(H^1\), as \((2\omega)^3=8\omega^3=8I\).

## Hom-cups fail

Let \(\mathrm{NS}\) be spanned by the four polarizations and the
Hom-graphs of \(\mathrm{id}\) and \(\sqrt{-d}\) on every pair of
elliptic factors. The cups \(\mathrm{NS}\cup\mathrm{NS}\) contain
\(W_K\) for \(K=\mathbb Q(i)\) (iteration 605) and do not contain
\(W_K\) for \(d=2,3,5\). In particular they miss on the split
\(\mathbb Q(\sqrt{-3})\) member. Over \(\mathbb Q\), graphs of
\(\omega\) do not enlarge that span, because
\(2\omega=-1+\sqrt{-3}\) is already in \(\mathbb Z[\sqrt{-3}]\).

So the elementary cycle of iteration 605 is special to \(\mathbb Q(i)\).
Schoen’s correspondence, whatever it is geometrically, is not that
span. The miss is a negative control: a candidate correspondence that
fails to hit \(W_K\).

## Scope

Schoen applies to both lab discs for this field. No 4-vector for that
cycle is claimed. Disc 2 remains open in the laboratory.

## Verifiers

```text
python3 research/scripts/verify_609.py
```
