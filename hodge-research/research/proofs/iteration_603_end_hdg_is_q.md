# Iteration 603 — the dihedral correspondence on \(H^2\), and \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\)

The unrestricted rational Hodge conjecture is not claimed. Picard number
\(\rho(S_3/\mathbb C)=10\) is taken from iteration 602.

Write \(S=S_3\), \(\mathrm{NS}=\mathrm{NS}(S/\mathbb C)\cong U\oplus D_4(-1)\oplus A_1(-1)^4\),
and \(T=\mathrm{NS}^\perp\subset H^2(S,\mathbb Q)\) of rank 12 and signature \((2,10)\).
Let \(\pi:S^\sim\to S\) be the double cover of the Weierstrass model along
\(u=(v+1)^2/v\), with deck involution \(\sigma\), and let
\[
\Psi:(X,Y,v)\longmapsto(\lambda^2 X,\,\lambda^3 Y,\,\varepsilon v),
\qquad\varepsilon=\zeta_{16}^2,\quad\lambda=\zeta_{16}^3,
\]
be the automorphism of Theorem A. The correspondence is
\(Z=(\pi,\pi\circ\Psi)_*[S^\sim]\), inducing
\(\varphi=\pi_*\circ\Psi^*\circ\pi^*\) on cohomology.

## Theorem D — Rosati self-adjointness, and preservation of \(\mathrm{NS}\) and \(T\)

On the integral model \(Y^2=X^3-3s^2 v^6 X+v((v^8+1)^2-2s^3 v^8)\), the deck
involution is
\[
\sigma:(X,Y,v)\longmapsto(X v^{-6},\,Y v^{-9},\,v^{-1}).
\]
A direct expansion in \(\mathbb Z[\zeta_{16}]\) gives \(\lambda^4=\varepsilon^6\)
and \(\lambda^6=\varepsilon^9\), hence
\[
\sigma\circ\Psi\circ\sigma=\Psi^{-1}.
\]
The transpose correspondence is \((\pi,\pi\circ\Psi^{-1})_*[S^\sim]\). Changing
variables by \(\sigma\) on \(S^\sim\) and using \(\pi\circ\sigma=\pi\) yields
\(Z^t=Z\). Therefore \(\varphi\) is self-adjoint for the intersection form
(Rosati). Complex conjugation on \(\mathbb Q(\zeta_{16})\) sends \(\Psi\) to
\(\Psi^{-1}\), hence sends \(Z\) to \(Z^t=Z\). So \(Z\) is defined over the
maximal real subfield \(\mathbb Q(\mu)\), \(\mu=\zeta_{16}+\zeta_{16}^{-1}\).

Algebraic correspondences preserve \(\mathrm{NS}\). Self-adjointness then
preserves \(T=\mathrm{NS}^\perp\). Thus \(\varphi\) is a Hodge endomorphism of
\(T\) after extending scalars to \(\mathbb Q(\mu)\).

On the hyperbolic plane \(\langle O,F\rangle\), \(\varphi\) acts as \(2\,\mathrm{id}\):
every fibre is linearly equivalent to \(F\), \(\Psi\) permutes fibres, and
\(\pi_*\pi^*=2\); the zero section of \(S^\sim\) is \(\Psi\)-stable and maps
\(2:1\) onto \(O\).

The four \(I_2\) fibres of \(S\) sit at \(v^8=-1\), i.e. the odd sixteenth
roots of unity, paired by \(v\sim v^{-1}\). Writing \(\Theta_A,\Theta_B,\Theta_C,\Theta_D\)
for the extra components, the rule \(\Psi^*({\mathrm{fibre}}_w)={\mathrm{fibre}}_{\varepsilon^{-1}w}\)
gives
\[
\varphi(\Theta_A)=\Theta_A+\Theta_B,\quad
\varphi(\Theta_B)=\Theta_A+\Theta_C,\quad
\varphi(\Theta_C)=\Theta_B+\Theta_D,\quad
\varphi(\Theta_D)=\Theta_C+\Theta_D.
\]
The matrix is symmetric (Rosati on this span, whose Gram is \(-2I\)) with
characteristic polynomial \(T(T-2)(T^2-2)\). Eigenvalues \(0,2,\pm\sqrt{2}\)
lie in \(\mathbb Q(\mu)\). The \(D_4\) at the ramified fibre \(u=0\) (\(v=-1\))
is not claimed componentwise; its class still lands in \(\mathrm{NS}\).

On \(H^{2,0}\), Theorem A gives \(\varphi=\mu\). The inverse has the same
eigenvalue, which now matches Rosati on this line and on all of \(H^2\).
The polynomial \(P(t)=t^4-4t^2+2\) therefore divides the minimal polynomial
of \(\varphi\) on \(T_{\mathbb C}\). This does not make \(\varphi\) a
\(\mathbb Q\)-linear real-multiplication operator on \(T_{\mathbb Q}\): \(Z\)
is defined over \(\mathbb Q(\mu)\), not over \(\mathbb Q\).

## Theorem E — \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\)

Zarhin: the Hodge endomorphism algebra of a Hodge structure of K3 type is a
field, totally real or CM. André, *Publ. IHÉS* **83** (1996): Hodge classes
on K3 surfaces, and motivated classes on their products, are absolute Hodge.
Consequently every element of \(\mathrm{End}_{\mathrm{Hdg}}(T)\) commutes with
\(\mathrm{Gal}(\overline{\mathbb Q}/\mathbb Q)\) on \(T_{\mathrm{\acute et}}\),
hence with \(\mathrm{Frob}_p\) for good \(p\).

At \(p=11\) the characteristic polynomial of Frobenius on \(T_{\mathrm{\acute et}}\)
(rank 12) is
\[
(T^4+11^4)\,C_{11}(T),\qquad C_{11}=T^8+3993\,T^4+11^8.
\]
Both factors are irreducible over \(\mathbb Q\) and coprime, so
\(T_{\mathrm{\acute et}}=V_4\oplus V_8\) as \(\mathbb Q[\mathrm{Frob}]\)-modules.
A field \(D\subset\mathrm{End}_{\mathrm{Hdg}}(T)\) acts invertibly on \(T\),
preserves the splitting, and therefore embeds in both
\(\mathrm{End}_{\mathrm{Frob}}(V_4)\cong\mathbb Q(\zeta_8)=\mathbb Q(i,\sqrt{2})\)
and \(\mathrm{End}_{\mathrm{Frob}}(V_8)\cong K_{11}=\mathbb Q[T]/(C_{11})\).

The proper subfields of \(\mathbb Q(\zeta_8)\) are \(\mathbb Q(i)\),
\(\mathbb Q(\sqrt{2})\), \(\mathbb Q(\sqrt{-2})\), and \(\mathbb Q(\zeta_8)\)
itself. Over each of these, and over \(\mathbb Q(\mu)\), the octic \(C_{11}\)
remains irreducible, so none of them embeds in \(K_{11}\). Hence \(D=\mathbb Q\).

The same conclusion is visible from ramification, independently of
\(\mathbb Q(\zeta_8)\). Any common subfield of the three octic fields
\(K_7=\mathbb Q[T]/(C_7)\), \(K_{11}\), \(K_{17}\) can ramify only at \(2\):
the odd primes in the polynomial discriminants are \(\{7,89\}\),
\(\{5,11,19\}\), and \(\{17\}\). The only quadratic fields ramified only at
\(2\) are \(\mathbb Q(\sqrt{\pm 2})\), neither of which embeds in \(K_{11}\).
A degree-\(4\) subfield of \(K_{11}\) must meet the biquadratic
\(\mathbb Q(\sqrt{-11},\sqrt{-19})\subset K_{11}\) in at least a quadratic
(otherwise the compositum would have degree \(16>8\)), and those quadratics
ramify at \(11\) or \(19\), so cannot embed in \(K_7\). A degree-\(8\)
identification \(K_7\cong K_{11}\) is impossible for the same ramified primes.

Thus \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\). In particular there is no
real multiplication by \(\mathbb Q(\mu)\) on \(T_{\mathbb Q}\), and no CM.
The operator \(\varphi|_T\) lies in \(\mathrm{End}_{\mathrm{Hdg}}(T)\otimes\mathbb Q(\mu)=\mathbb Q(\mu)\),
so it is multiplication by the scalar \(\mu\). Combined with Theorem A,
\[
\varphi=2\,\mathrm{id}_{\mathrm{NS}'}+\mu\,\mathrm{id}_T
\]
on \(H^2\otimes\mathbb Q(\mu)\), up to the explicit non-scalar action on the
span of the four \(I_2\) components recorded above (which stays inside
\(\mathrm{NS}\)).

## Theorem F — Hodge classes on \(S\times S\)

Künneth and Lefschetz \((1,1)\) give
\[
H^{2,2}(S\times S,\mathbb Q)
=\mathbb Q[\mathrm{pt}\times S]\oplus\mathbb Q[S\times\mathrm{pt}]
\oplus(\mathrm{NS}\boxtimes\mathrm{NS})
\oplus\mathrm{End}_{\mathrm{Hdg}}(T).
\]
The mixed terms \(\mathrm{Hom}_{\mathrm{Hdg}}(\mathrm{NS},T)\) vanish because
\(T_{\mathbb Q}\cap H^{1,1}=0\). With \(\rho=10\) and
\(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\),
\[
\dim_{\mathbb Q} H^{2,2}(S\times S,\mathbb Q)=2+100+1=103.
\]
The two point classes, the \(100\) products of curves, and the diagonal
(which supplies \(\mathrm{id}_T\)) are algebraic. The graph of the
hyperelliptic involution \(y\mapsto -y\) acts as \(-\mathrm{id}\) on \(T\)
(it is \(-1\) on \(H^{2,0}\), and \(T\) is Hodge-irreducible because
\(\mathrm{End}_{\mathrm{Hdg}}=\mathbb Q\)) and is already in this span.

The Galois traces \(\mathrm{Tr}_{\mathbb Q(\mu)/\mathbb Q}(\mu^k Z)\) act on
\(H^{2,0}\) by \(\mathrm{Tr}(\mu^{k+1})\in\mathbb Q\), hence as rational
multiples of the identity on \(T\). They do not produce a Hodge class beyond
the diagonal.

There is no remaining unaccounted rational Hodge class on \(S\times S\).
This is the Hodge conjecture for the fourfold \(S_3\times S_3\). It is not
the unrestricted rational Hodge conjecture.

## What is not proved

- The unrestricted rational Hodge conjecture.
- An identification of \(Z\) with a Hodge class on any synthetic fivefold.
- A componentwise matrix of \(\varphi\) on the \(D_4\) at \(u=0\).
