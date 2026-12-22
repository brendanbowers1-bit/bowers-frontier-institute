# What is proved, what is verified, and what remains open

Date: 22 December 2026 (America/Denver). Research only. The unrestricted
rational Hodge conjecture is not claimed.

The registry field is \(\mathbb Q(\sqrt{-3})\), not the real quadratic
\(\mathbb Q(\sqrt{3})\). The latter is rejected as a Weil field.

## Proved in this laboratory (machine-checked)

- Eisenstein integers: \(\omega\) satisfies \(t^2+t+1=0\), \(\omega^3=1\),
  field disc \(-3\). Hermitian disc \(1\) is a norm from
  \(\mathbb Q(\sqrt{-3})\); disc \(2\) is not (\(p=3\)).
- On this field, \(W_K\) is still rank \(2\) of type \((2,2)\), and
  \(\langle h^2\rangle\oplus W_K\) has dimension \(3\).
- Poincaré pairing on \(\langle h^2\rangle\oplus W_K\) is orthogonal:
  Gram \(\mathrm{diag}(24,8,8)\) for \(K=\mathbb Q(i)\) and
  \(\mathrm{diag}(24,72,24)\) for \(K=\mathbb Q(\sqrt{-3})\). Both
  determinants are nonzero.
- The order-3 automorphism \(\sigma=\mathrm{diag}(\omega,\omega,\omega^2,\omega^2)\)
  of the split \(E_\omega^4\) lies in \(\mathrm{SU}\) (\(\det_K=\omega^6=1\))
  and preserves \(W_K\). The integer proxy satisfies \((2\omega)^3=8I\).
- Product formula locks 103 / 123 / 404 / 202 and abelian \(b_4=70\),
  \(h^{2,2}=36\).

## Barrier: Hom-cups that work for \(\mathbb Q(i)\) fail here

The NS\(\cup\)NS span of polarizations and Hom-graphs of
\(\sqrt{-d}\) on \(E^4\) **contains** \(W_K\) for \(K=\mathbb Q(i)\)
and **does not contain** \(W_K\) for \(K=\mathbb Q(\sqrt{-3})\), even
on the split disc-\(1\) member. The \(\mathbb Q(i)\) cups themselves
also miss. So Schoen’s cycle is not the analogue of the iteration-605
identity. That failure is an explicit negative control.

## Schoen’s theorem (citation, not a lab cycle)

Schoen proves \(W_K\) algebraic for \(\mathbb Q(\sqrt{-3})\) at every
Hermitian discriminant. This laboratory does not construct that cycle,
on either disc \(1\) or disc \(2\). Status:
`schoen_applies_cycle_not_in_lab`.

## Open

- A 4-vector identity for Schoen’s correspondence.
- Algebraicity for \(\mathbb Q(\sqrt{-2})\) disc \(5\),
  \(\mathbb Q(\sqrt{-5})\) disc \(2\), and \(\mathbb Q(i)\) disc \(3\)
  (Schoen and Markman do not apply; Hom-cups fail).
- `HC-604-Weil`, `HC-606-nonsplit`, unrestricted Hodge.

## Next target (pre-registered)

`HC-610-remaining-weil`: the Weil families not covered by Schoen,
Markman disc 1, or the split \(\mathbb Q(i)\) Hom-cups.
