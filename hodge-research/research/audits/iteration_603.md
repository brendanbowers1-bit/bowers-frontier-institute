# Audit 603

Date: 17 December 2026 (America/Denver).

The dihedral correspondence \(Z\) of Theorem A equals its transpose, is
defined over \(\mathbb Q(\mu)\), and preserves both \(\mathrm{NS}\) and the
rank-12 transcendental lattice \(T\). It is Rosati self-adjoint. On
\(H^{2,0}\) it acts by \(\mu=\zeta_{16}+\zeta_{16}^{-1}\). On the hyperbolic
plane it acts as \(2\,\mathrm{id}\). On the four extra \(I_2\) components it
acts by the symmetric matrix with characteristic polynomial
\(T(T-2)(T^2-2)\).

Frobenius at \(p=11\) splits \(T_{\mathrm{\acute et}}\) as \(V_4\oplus V_8\)
with irreducible characteristic polynomials \(T^4+11^4\) and
\(C_{11}=T^8+3993 T^4+11^8\). Any Hodge endomorphism algebra, being a field
that commutes with Frobenius (André's motivated cycles), must embed in
\(\mathbb Q(\zeta_8)\) and in \(\mathbb Q[T]/(C_{11})\). No proper subfield of
\(\mathbb Q(\zeta_8)\) embeds in the latter. Therefore
\[
\mathrm{End}_{\mathrm{Hdg}}(T)=\mathbb Q.
\]
There is no real multiplication by \(\mathbb Q(\mu)\) on \(T_{\mathbb Q}\),
and no CM. The rational Hodge classes in \(T\boxtimes T\) are the span of the
diagonal. All \(103\) rational Hodge classes on \(S_3\times S_3\) are
algebraic. The unrestricted rational Hodge conjecture remains open.

## Verifier

```text
python3 research/scripts/verify_603.py
```
