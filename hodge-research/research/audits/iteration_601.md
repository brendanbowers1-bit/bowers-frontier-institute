# Audit 601

Date: 17 December 2026 (America/Denver).

The van Luijk interval
\[
10\le\rho(S_3/\mathbb C)\le 13
\]
is re-verified from the characteristic polynomials at \(p=7\) and \(p=17\).
Resolved point counts of \(S_3\) at the further good primes \(19,23,29,31,37,41\)
are recorded, together with the Newton coefficients they determine. The
degree-12 Weil quotients at \(19,23,29\) are not unique from the available
traces: each has a window for the middle coefficient. The displayed candidates
are Weil polynomials of geometric Picard number 14, but that number is not
proved at those primes.

The trivial lattice \(U\oplus D_4(-1)\oplus A_1(-1)^4\) has rank 10, discriminant
\(-64\), and signature \((1,9)\). There is no polynomial Mordell–Weil section of
degree at most 3, the Weierstrass cubic is irreducible over \(\mathbb Q(u)\),
and there is no monic polynomial section of degree 4. No extra independent
curve over \(\mathbb C\) was found, so the lower bound remains 10.

The integer in \(\{10,11,12,13\}\) is not identified. Geometric Picard number
13 is not excluded, because every uniquely determined reduction still has even
Picard number 14. Geometric Picard number 12 is not excluded, because no
reduction of Picard number 12 was uniquely determined. The unrestricted
rational Hodge conjecture remains open.

## Bound certificate, from scratch

The transcendental polynomials
\[
\begin{align*}
C_7&=T^8-154T^6+10633T^4-369754T^2+7^8,\\
C_{17}&=T^8+40T^7+1292T^6+25432T^5+501126T^4\\
&\qquad+7349848T^3+107909132T^2+965502760T+17^8
\end{align*}
\]
are those of iterations 597 and 599. Artin–Tate puts
\(\mathrm{Disc}\,\mathrm{NS}_{\overline{\mathbb F}_7}\equiv -1\) and
\(\mathrm{Disc}\,\mathrm{NS}_{\overline{\mathbb F}_{17}}\equiv -17\) in
\(\mathbb Q^\times/(\mathbb Q^\times)^2\). Van Luijk's comparison therefore
gives \(\rho\le 13\). The Gram matrix of the trivial lattice has determinant
\(-64\) and signature \((1,9)\), so \(\rho\ge 10\).

## Additional primes

Good reduction holds at \(19,23,29,31,37,41\): none of these divide \(2\cdot 3\cdot 5\cdot 13\),
\(s^3=27\not\equiv 0,1\), and the \(I_0^*\) cubic discriminant \(432\cdot 26\) is
nonzero. The C program `research/scripts/s3_pointcount.c` produced the resolved
counts in `research/certificates/iteration_601/frobenius.json`.

At \(p=19\), the quotient power sums for \(k=1,\ldots,5\) are
\(0,0,0,466412,0\). Newton's identities give \(a_1=a_2=a_3=a_5=0\) and
\(a_4=-116603\). The choice \(a_6=0\) yields the Weil polynomial
\[
(T^4+19^4)(T^8-246924T^4+19^8).
\]
A Sturm window for \(a_6\) remains, so this polynomial is not unique.

At \(p=23\), the sums are \(0,368,0,1138408,0\). The even polynomial with
\(a_6=115854174\) is
\[
(T^2+23^2)^2(T^8-1242T^6+766521T^4-1242\cdot 23^4T^2+23^8).
\]
The \(a_6\)-window has length \(25745372\).

At \(p=29\), the sums through \(k=4\) are \(0,0,0,-5072912\), so
\(a_4=1268228\). The analogous \(T^4+29^4\) candidate is a Weil polynomial
and sits inside an \(a_6\)-window. A \(k=6\) count, or a Descartes window of
length less than one, would unique it.

The primes \(31,37,41\) contribute the first three traces each. At \(p=31\)
the first quotient power sum is already nonzero, as at \(p=17\).

More primes of geometric Picard number 14 cannot exclude \(\rho=13\), because
geometric Picard numbers of K3 reductions in odd characteristic are even.
Excluding 13 requires a prime with \(\rho_p\le 12\) or extra curves over
\(\mathbb C\). Excluding 12 requires a prime with \(\rho_p=10\), or two primes
of \(\rho_p=12\) with distinct discriminant square classes.

## Mordell–Weil search

Write \(A=-27u^2\) and \(B=u^3(P(u-2)^2-54)\), so \(\deg B=11\). A polynomial
section with \(\deg x=d\) forces the right-hand side to have even degree
\(\max(3d,2+d,11)\). This is odd for \(d\le 3\) and even for \(d=4\). A
\(\mathbb Q(u)\)-root of the cubic would be a ratio \(n/d\) whose three
leading degrees \(3k\), \(2+k+2m\), \(11+3m\) share a maximum; no such pair
\((k,m)\) exists, so there is no 2-torsion over \(\mathbb Q(u)\).

For a monic degree-4 section the coefficients of \(y^2-x^3-Ax-B\) determine
\(b_5,\ldots,b_0\) from \(a_0,\ldots,a_3\), leaving six polynomial equations.
Their Gröbner basis over \(\mathbb F_{19}\) is \((1)\). A rational solution
would reduce to a solution over \(\mathbb F_{19}\), so no monic degree-4
polynomial section exists over \(\mathbb Q\).

No extra generator of Néron–Severi over \(\mathbb C\) was produced. The
intersection matrix checked in CI is that of the trivial lattice.

## Hodge classes on products

The integer \(\rho(S_3/\mathbb C)\) is not pinned, so the Néron–Severi lattice
over \(\mathbb C\), its transcendental lattice, and the Hodge conjecture for
\(S_3\times S_3\) are not computed. Lefschetz \((1,1)\) already gives the
Hodge conjecture in codimension 1 on a K3. Even \(\rho=10\) would not prove
the unrestricted rational Hodge conjecture.

## Verifier

```text
python3 research/scripts/verify_601.py
```
