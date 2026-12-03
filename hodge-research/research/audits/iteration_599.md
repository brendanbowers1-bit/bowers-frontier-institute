# Audit 599

Date: 3 December 2026 (America/Denver).

At the good prime \(17\), Frobenius on the minimal resolution of \(S_3\) has a
uniquely determined characteristic polynomial on \(H^2\). Exactly 14 of its 22
roots are \(17\) times a root of unity. The geometric Picard number of this
reduction is 14. The geometric Picard number of \(S_3\) over \(\mathbb C\)
remains an integer between 10 and 14.

This is the same upper bound already obtained at \(p=7\) and at \(p=11\). It
does not decide which integer occurs over \(\mathbb C\), and it does not prove
the Hodge conjecture.

## A correction to audit 596

Audit 596 recorded
\[
\#X(\mathbb F_{17^2})=86608,\qquad \#X(\mathbb F_{17^4})=6976621104.
\]
Both integers are 24 too large. The corrected counts are \(86584\) and
\(6976621080\). The values at \(k=1,3,5\) in that list were already right.
Replacing the two even counts by the larger ones moves the alpha polynomial
off the critical point \(\alpha=34\) used below, so those integers do not
determine a Weil quotient.

## Good reduction

For \(s=3\), one has \(s^3=27\equiv 10\pmod{17}\), so \(s^3\notin\{0,1\}\).
The same discriminant identity as in audit 598 has the characteristic-zero
valuations: \(P(0)=2\) and \(P=-2\) wherever \(P'=0\), the roots of
\(P^2=108\) are simple because \(108\not\equiv 0,4\pmod{17}\), and the
auxiliary cubic \(T^3-27T-50\) has discriminant \(432\cdot 26\), not divisible
by \(17\). In the chart at infinity, \(Q(0)=1\), so the fiber at infinity
remains type \(II\). The Euler number of the fibers remains \(24\). The
minimal resolution is an elliptic K3 surface in characteristic \(17\).

## The trivial lattice

Modulo \(17\), \(P\) has roots \(5,8,9,12\), so all four \(I_2\) components are
rational. The cubic of the \(I_0^*\) legs has the single root \(10\), and the
complementary factor \(T^2+10T+5\) has discriminant \(12\), which is not a
square. Frobenius fixes one leg and swaps the other two. Those two roots lie
in \(\mathbb F_{17^2}\) and in \(\mathbb F_{17^k}\) precisely when \(k\) is
even.

The eigenvalues on the rank-10 trivial lattice are \(+17\) nine times and
\(-17\) once. The nine are the zero section, the fiber, the central component
of \(I_0^*\), the rational leg, the trivial character of the transposition,
and the four rational \(I_2\) components. The sign character of the
transposition contributes the eigenvalue \(-17\). Their power sums are
\[
\nu_k=17^k\bigl(9+(-1)^k\bigr)=17^k\bigl(3+n_{\mathrm{legs}}(k)+4\bigr),
\]
where \(n_{\mathrm{legs}}(k)\) is \(3\) for even \(k\) and \(1\) for odd \(k\).

## Point counts

The resolved counts of \(S_3(\mathbb F_{17^k})\) for \(k=1,\ldots,6\) are
\[
\begin{align*}
454,&\quad 86584,\quad 24211270,\\
6976621080,&\quad 2016012436614,\quad 582622674825784.
\end{align*}
\]
The values at \(k=1\) and \(k=2\) are the character-sum counts in
`research/scripts/verify_599_weil.py`. The value at \(k=1\) agrees with the
blow-up count. The value at \(k=4\) is the sum of four character-sum blocks of
the base,
\[
1744658250,\ 1743931375,\ 1743940822,\ 1744007111.
\]
The values at \(k=3\) and \(k=5\) come from the same point-counting program.
The value at \(k=6\) is the sum of four blocks of that program and was not
used to choose the middle coefficient:
\[
\begin{align*}
145655821216874,&\quad 145655617139319,\\
145655590066720,&\quad 145655622265301.
\end{align*}
\]
That count meets \(13\) singular places, the number of Kodaira singular
points of the model.

The traces \(\tau_k=\#X(\mathbb F_{17^k})-1-17^{2k}\) are
\[
164,\ 3062,\ 73700,\ 863638,\ 18536164,\ 437596022.
\]
The quotient power sums \(\sigma_k=\tau_k-\nu_k\) are
\[
28,\ 172,\ 34396,\ 28428,\ 7177308,\ 196220332.
\]

## The unique Weil quotient

Newton's identities and the first five quotient power sums give
\[
a_1=-28,\ a_2=306,\ a_3=-12716,\ a_4=309519,\ a_5=-4677176.
\]
Every eigenvalue has complex absolute value \(17\), so the degree-12 quotient
satisfies the functional equation of a weight-2 Weil polynomial. The positive
sign leaves the middle coefficient \(a_6\) free. In the variable
\(\alpha=\lambda+17^2/\lambda\),
\[
S(\alpha)+a_6
=(\alpha-34)^2(\alpha^4+40\alpha^3+136\alpha^2-9248\alpha-78608)
+(a_6-85191420).
\]
The change of variables \(z=\alpha-34\) rewrites the equation as
\[
z^6+176z^5+11152z^4+295936z^3+2672672z^2+d=0,
\]
where \(d=a_6-85191420\).

If \(d>0\), every nonzero coefficient is positive, so Descartes' rule gives no
positive real root. The substitution \(z=-t\) has four sign changes, so there
are at most four negative real roots, counted with multiplicity. A Weil
polynomial needs six real values of \(\alpha\) in \([-34,34]\).

If \(d<0\), the constant term is negative and the leading coefficient is
positive, so there is a positive real root. Its value of \(\alpha\) is strictly
larger than \(34\). At most five roots then lie in \((-\infty,0]\).

If \(d=0\), the polynomial is \(z^2W(z)\) with
\[
W(z)=z^4+176z^3+11152z^2+295936z+2672672.
\]
Sturm's theorem puts four distinct real roots of \(W\) in \((-68,0)\), and
\(W(0)\neq 0\), so \(z=0\) has multiplicity exactly two. Thus \(\alpha=34\) is
a double root and the other four roots lie in \((-34,34)\). The double root
contributes \((T-17)^4\). Each remaining root \(\alpha\) contributes a
quadratic \(T^2-\alpha T+17^2\) whose roots have absolute value \(17\). The
positive polynomial with
\[
a_6=85191420
\]
is therefore a Weil polynomial, and the sign count shows it is the only one.

The negative functional equation forces \(a_6=0\). That polynomial changes
sign on the integers \(11,12\) and on \(25,26\), so it has real roots whose
absolute values are not \(17\).

## Fourteen algebraic eigenvalues

The trivial lattice contributes ten eigenvalues \(17\zeta\). The factor
\((T-17)^4\) contributes four more eigenvalues equal to \(17\).

The complementary factor is
\[
\begin{align*}
C(T)={}&T^8+40T^7+1292T^6+25432T^5+501126T^4\\
&+7349848T^3+107909132T^2+965502760T+17^8.
\end{align*}
\]
For a root, the number \(y=T/17\) satisfies
\[
17y^8+40y^7+76y^6+88y^5+102y^4+88y^3+76y^2+40y+17=0.
\]
Modulo \(3\), the monic scalar multiple of this polynomial divides
\(x^{3^8}-x\) and is coprime to \(x^{3^4}-x\), so the polynomial is
irreducible over \(\mathbb Z\). Its leading coefficient is \(17\), so \(y\) is
not an algebraic integer and cannot be a root of unity. Those eight
eigenvalues are not of the form \(17\zeta\).

Exactly 14 eigenvalues are \(17\) times a root of unity.

## A norm from the real cyclotomic field

Let \(\mu=\zeta_{16}+\zeta_{16}^{-1}\) and \(E=\mathbb Q(\mu)\). The element
\[
\alpha=-6\mu^3+4\mu^2+10\mu-18
\]
has minimal polynomial \(u^4+40u^3+136u^2-9248u-78608\). Consequently
\[
C(T)=\mathrm{Norm}_{E/\mathbb Q}(T^2-\alpha T+17^2).
\]
A rank-8 complement fixed by real multiplication by \(E\) would have a
Frobenius polynomial of this shape. The identity is a factorization of the
polynomial computed here. It does not prove that the dihedral correspondence
acts on that complement.

## Picard numbers

The Tate conjecture for K3 surfaces in odd characteristic identifies the
geometric Picard number of the reduction with the number of eigenvalues
\(17\zeta\). That number is 14. Specialization does not decrease
Néron–Severi rank under this good reduction, and the trivial lattice already
has rank 10. The geometric Picard number of \(S_3\) over \(\mathbb C\) is an
integer between 10 and 14 inclusive.

The minimal polynomial of the dihedral correspondence on the whole
transcendental lattice, the Rosati identity off \(H^{2,0}\), and the
unrestricted rational Hodge conjecture remain open.

## Verifier

```text
python3 research/scripts/verify_599_weil.py
```
