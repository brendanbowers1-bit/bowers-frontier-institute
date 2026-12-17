# Dihedral action, Rosati, and why there is no RM on \(T\)

Date: 17 December 2026 (America/Denver).

## The correspondence preserves \(\mathrm{NS}\) and \(T\)

The deck involution of the \(v\)-cover conjugates \(\Psi\) to \(\Psi^{-1}\).
The correspondence \(Z=(\pi,\pi\circ\Psi)_*[S^\sim]\) therefore equals its
transpose, so the induced operator is Rosati self-adjoint. Algebraic cycles
preserve \(\mathrm{NS}\); the adjoint preserves \(T\). This is over
\(\mathbb Q(\mu)\), because conjugation on \(\mathbb Q(\zeta_{16})\) also
sends \(\Psi\) to \(\Psi^{-1}\).

Explicitly: \(\varphi=2\,\mathrm{id}\) on \(\langle O,F\rangle\), and on the
four \(I_2\) extra components
\[
\begin{pmatrix}
1&1&0&0\\
1&0&1&0\\
0&1&0&1\\
0&0&1&1
\end{pmatrix},
\]
characteristic polynomial \(T(T-2)(T^2-2)\). The \(D_4\) at the ramified
place \(v=-1\) is not listed componentwise.

## Real multiplication does not occur

If \(\mathbb Q(\mu)\subset\mathrm{End}_{\mathrm{Hdg}}(T)\), then the
transcendental Weil polynomial at a good prime would be a norm from
\(\mathbb Q(\mu)\). At \(p=7\) and \(p=17\) that happens; at \(p=11\) the
octic \(C_{11}=T^8+3993 T^4+11^8\) stays irreducible over \(\mathbb Q(\mu)\)
and over \(\mathbb Q(\sqrt{2})\). The extra block \(T^4+11^4\) is
\(\Phi_8(T/11)\) times a power of \(11\), so the Frob algebra on the
rank-12 lattice \(T_{\mathrm{\acute et}}\) is
\(\mathbb Q(\zeta_8)\times K_{11}\). A field of Hodge endomorphisms would
have to sit in both factors. Nothing larger than \(\mathbb Q\) does.

So \(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\), \(T\) is Hodge-irreducible,
and \(\varphi|_T\) is the scalar \(\mu\) after extending to \(\mathbb Q(\mu)\).
The traces of Galois conjugates of \(Z\) are rational multiples of the
diagonal on \(T\).

## Hodge classes on \(S_3\times S_3\)

\(\dim\mathrm{End}_{\mathrm{Hdg}}(T)=1\), spanned by the diagonal. Together
with \(\mathrm{NS}\boxtimes\mathrm{NS}\) and the two point classes, every
rational Hodge class on the product is algebraic. This is not the
unrestricted Hodge conjecture.

## Next hypothesis

Recompute, from scratch, the Hodge numbers and the algebraic class count of
the synthetic fivefold named in the missing iteration archives, using
\(\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q\) rather than a degree-4 RM
hypothesis. If that fivefold's extra Hodge classes were counted under the
false assumption of RM by \(\mathbb Q(\mu)\), the count will change.
