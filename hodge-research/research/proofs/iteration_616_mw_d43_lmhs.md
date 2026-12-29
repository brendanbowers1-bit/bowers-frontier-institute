# Iteration 616: disc-4 Mordell–Weil, \(D_4^3\) Weierstrass, disc-2500 frames, Kerr–Pearlstein LMHS

Date: 29 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed. No algebraic cycle is constructed
on a remaining Weil fourfold.

## 1. Mordell–Weil of \(y^2=x^3+t^6 x+t^5\)

Kodaira fibres \(\mathrm{II}^*+\mathrm{I}_0^*+8\mathrm{I}_1\) were locked
in iteration 615. The trivial lattice is \(U\oplus E_8\oplus D_4\) of
rank 14 and discriminant 4. Shioda–Tate reads \(\rho=14+r\) with
\(r=\mathrm{rank}\,\mathrm{MW}\).

Component groups: \(\Phi(\mathrm{II}^*)=1\), \(\Phi(\mathrm{I}_0^*)=(\mathbb Z/2)^2\),
\(\Phi(\mathrm{I}_1)=1\). MW torsion injects into \((\mathbb Z/2)^2\).
The 2-division cubic \(x^3+t^6 x+t^5\) has no root in \(\mathbb C(t)\):
a rational root \(x=f/g\) forces \(g\) constant and \(\deg f=3\) with
leading coefficient \(\pm i\), after which the \(t^8\) coefficient \(-2a\)
and the \(t^7\) coefficient \(-2b\) vanish only if \(a=b=0\), leaving the
\(t^5\) term \(1\). So MW is torsion-free.

Polynomial sections of degree \(\le 4\) with coefficients in \(\{-3,\ldots,3\}\)
and rational sections of height bound 1 are empty.

Lefschetz traces of the resolved model (affine \(E_8\) tree \(9q+1\),
affine \(D_4\) tree \(5q+1\)) at the good primes \(p=5\) (\(1\bmod 4\),
split \(\mathrm{I}_0^*\)) and \(p=13\):

| \(p^n\) | \(\#X\) | \(\tau=\#X-1-q^2\) | \(\tau-14q\) |
| --- | --- | --- | --- |
| \(5\) | 96 | 70 | 0 |
| \(5^2\) | 976 | 350 | 0 |
| \(5^3\) | 17376 | 1750 | 0 |
| \(5^4\) | 402376 | 11750 | 3000 |
| \(13\) | 352 | 182 | 0 |
| \(13^2\) | 30928 | 2366 | 0 |

Newton identities on the four transcendental power sums at \(p=5\), plus
the palindromic functional equation of a rank-8 K3 Weil polynomial, give

\[
C(T)=T^8-750\,T^4+5^8.
\]

\(C(\pm 5)\neq 0\). The associated unit \(u=\alpha^4/5^4\) satisfies
\(5u^2-6u+5=0\), whose roots \(3/5\pm 4i/5\) have degree 2 over \(\mathbb Q\)
and are not roots of unity (the only cyclotomics of degree 2 are
\(\Phi_3,\Phi_4,\Phi_6\)). Hence no transcendental Weil number is \(5\)
times a root of unity, \(\rho_{\mathrm{geom}}(X_5)=14\), and
\(\rho_{\mathbb C}\le 14\). Combined with the trivial lattice,
\(\rho=14\) and \(r=0\).

This realises the \(\mathbb Q(i)\) even type-(1,3) Néron–Severi lattice
of disc 4. It is not a remaining Weil fourfold.

## 2. Disc-64 \(D_4^3\) Weierstrass

The equation \(y^2=x^3+t^4(t-1)^2 x+t^3(t-1)^3\) has
\(\Delta=-16 t^6(t-1)^6(4t^6+27)\) and Kodaira fibres
\(\mathrm{I}_0^*+\mathrm{I}_0^*+\mathrm{I}_0^*+6\mathrm{I}_1\), Euler 24,
trivial lattice \(U\oplus D_4^3\) of discriminant 64. That is the MW=0
ADE frame of the \(\mathbb Q(\sqrt{-2})\) even type-(1,3) NS.

Honest failures: disc 64 is not the \(\mathbb Q(i)\) remaining-Weil
member (Hermitian disc 3; the \(\mathbb Q(i)\) even NS has disc 4).
Classical Shioda–Inose wants two \(E_8\)'s and \(T\) of rank \(\le 4\);
a Kummer has \(T\) of rank \(\le 6\). Type (1,3) has \(T\) of rank 8.
Low-degree polynomial sections are empty; Lefschetz traces do not sit
at \(14p\), so MW=0 is not claimed for this model.

## 3. Disc-2500 positive MW

No ADE tuple of rank 12 has discriminant 2500. For \(r=\mathrm{rank}\,\mathrm{MW}\ge 1\)
one needs ADE of rank \(12-r\) whose discriminant divides \(2500=4\cdot 5^4\).
Rank 11 (\(r=1\)) includes \(E_8\oplus A_3\) and \(D_{11}\) (det 4, height 625),
\(E_7\oplus A_4\) (det 10, height 250), among others. These are
lattice-theoretic. A 5-isogeny of the remaining Weil fourfold
\(\mathbb Q(\sqrt{-5})\) is an isogeny of abelian fourfolds, not a K3.
Classical SI / CM products cannot produce \(T\) of rank 8.

## 4. LMHS / Kerr–Pearlstein

On \(H^4\) (dimension 70), \(N^2=0\) has \(\mathrm{im}=20\), \(\ker=50\).
The monodromy weight filtration has graded pieces
\(\mathrm{Gr}_2=20\), \(\mathrm{Gr}_4=30\), \(\mathrm{Gr}_6=20\).
Remaining \(W_K\) is not in \(\ker N\), so its image in \(\mathrm{Gr}_6\)
has rank 2. The associated normal function is not admissible in the
sense of Kerr–Pearlstein: it has a nontrivial singularity invariant
along this boundary divisor of the \(\mathrm{SU}(2,2)\) Shimura variety.
That blocks degeneration of an algebraic cycle along this \(N\). Along
the interior, \(W_K\) remains Hodge-flat and Griffiths \(J^2\) of
dimension 28 is not engaged. Interior algebraicity is open.

## Locks

103 / 123 / 404 / \(S_3\times F=202\). Independent stdlib verifier
recomputes the \(F_p\) and \(F_{p^2}\) traces by a second encoding.
`HC-616-disc4-mw-sections` stays status `open` (remaining \(W_K\) is
not a cycle; 615 CI lock). Next: `HC-617-disc64-mw-disc2500-geometry`.
