/* Resolved point counts of S_3 : y^2 = x^3 - 27 u^2 x + u^3 (P(u-2)^2 - 54)
 * over F_{p^k}, P(z)=z^4-4z^2+2.  Usage: s3_pointcount p k [ustart uend]
 *
 * Hardcoded irreducibles x^d + a x + b were checked with
 * sympy.Poly(..., modulus=p).is_irreducible. Counts recorded in
 * research/certificates/iteration_601/frobenius.json.
 *
 * gcc -O3 -std=c11 -o s3_pointcount s3_pointcount.c -lm
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>
#include <time.h>

static int P, DEG;
static uint32_t Q, QM1;
static uint32_t RED[8];
static uint32_t *LOGT, *EXPT;
static uint32_t GEN;

static void die(const char *s) { fprintf(stderr, "error: %s\n", s); exit(1); }

static uint32_t pack(const uint32_t *c) {
    uint32_t a = 0;
    for (int i = DEG - 1; i >= 0; i--) a = a * (uint32_t)P + c[i];
    return a;
}
static void unpack(uint32_t a, uint32_t *c) {
    for (int i = 0; i < DEG; i++) { c[i] = a % (uint32_t)P; a /= (uint32_t)P; }
}
static uint32_t fe_add(uint32_t a, uint32_t b) {
    uint32_t ca[8], cb[8], o[8];
    unpack(a, ca); unpack(b, cb);
    for (int i = 0; i < DEG; i++) o[i] = (ca[i] + cb[i]) % (uint32_t)P;
    return pack(o);
}
static uint32_t fe_neg(uint32_t a) {
    uint32_t c[8];
    unpack(a, c);
    for (int i = 0; i < DEG; i++) if (c[i]) c[i] = (uint32_t)P - c[i];
    return pack(c);
}
static uint32_t fe_sub(uint32_t a, uint32_t b) { return fe_add(a, fe_neg(b)); }

static uint32_t mul_raw(uint32_t a, uint32_t b) {
    uint32_t ca[8], cb[8];
    unpack(a, ca); unpack(b, cb);
    int acc[16];
    memset(acc, 0, sizeof acc);
    for (int i = 0; i < DEG; i++) for (int j = 0; j < DEG; j++)
        acc[i + j] += (int)ca[i] * (int)cb[j];
    for (int k = 2 * DEG - 2; k >= DEG; k--) {
        int coef = acc[k];
        acc[k] = 0;
        for (int i = 0; i < DEG; i++) acc[k - DEG + i] += coef * (int)RED[i];
    }
    uint32_t out[8];
    for (int i = 0; i < DEG; i++) {
        int v = acc[i] % P; if (v < 0) v += P;
        out[i] = (uint32_t)v;
    }
    return pack(out);
}
static inline uint32_t fe_mul(uint32_t a, uint32_t b) {
    if (!a || !b) return 0;
    uint32_t s = LOGT[a] + LOGT[b];
    if (s >= QM1) s -= QM1;
    return EXPT[s];
}
static inline int fe_chi(uint32_t a) {
    if (!a) return 0;
    return (LOGT[a] & 1u) ? -1 : 1;
}
static uint32_t fe_inv(uint32_t a) {
    if (!a) die("zero inverse");
    return EXPT[(QM1 - LOGT[a]) % QM1];
}
static uint32_t fe_const(int n) {
    int v = n % P; if (v < 0) v += P;
    return (uint32_t)v;
}

static void set_irreducible(void) {
    memset(RED, 0, sizeof RED);
    /* x^d + a x + b = 0  =>  x^d = -a x - b */
    int a = 0, b = 0;
    if (DEG == 1) { RED[0] = 0; return; }
    if (P == 11 && DEG == 2) { a = 0; b = 1; }
    else if (P == 11 && DEG == 3) { a = 1; b = 4; }
    else if (P == 11 && DEG == 4) { a = 1; b = 2; }
    else if (P == 11 && DEG == 5) { a = 0; b = 2; } /* x^5 + 2 */
    else if (P == 11 && DEG == 6) { a = 1; b = 1; }
    else if (P == 17 && DEG == 2) { a = 0; b = 3; }
    else if (P == 17 && DEG == 3) { a = 1; b = 3; }
    else if (P == 17 && DEG == 4) { a = 0; b = 3; }
    else if (P == 17 && DEG == 5) { a = 1; b = 3; }
    else if (P == 17 && DEG == 6) { a = 5; b = 1; }
    else if (P == 19 && DEG == 2) { a = 0; b = 1; }
    else if (P == 19 && DEG == 3) { a = 0; b = 2; }
    else if (P == 19 && DEG == 4) { a = 1; b = 8; }
    else if (P == 19 && DEG == 5) { a = 1; b = 3; }
    else if (P == 19 && DEG == 6) { a = 0; b = 4; } /* x^6 + 4 */
    else if (P == 23 && DEG == 2) { a = 0; b = 1; }
    else if (P == 23 && DEG == 3) { a = 1; b = 3; }
    else if (P == 23 && DEG == 4) { a = 1; b = 2; }
    else if (P == 23 && DEG == 5) { a = 1; b = 3; }
    else if (P == 23 && DEG == 6) { a = 1; b = 15; } /* x^6 + x + 15 */
    else if (P == 29 && DEG == 2) { a = 0; b = 2; }
    else if (P == 29 && DEG == 3) { a = 1; b = 4; }
    else if (P == 29 && DEG == 4) { a = 0; b = 2; }
    else if (P == 29 && DEG == 5) { a = 1; b = 8; }
    else if (P == 29 && DEG == 6) { a = 1; b = 3; } /* x^6 + x + 3 */
    else if (P == 31 && DEG == 2) { a = 0; b = 1; }
    else if (P == 31 && DEG == 3) { a = 0; b = 3; }
    else if (P == 31 && DEG == 4) { a = 1; b = 1; }
    else if (P == 31 && DEG == 5) { a = 0; b = 2; }
    else if (P == 31 && DEG == 6) { a = 0; b = 5; } /* x^6 + 5 */
    else if (P == 37 && DEG == 2) { a = 0; b = 2; }
    else if (P == 37 && DEG == 3) { a = 0; b = 2; }
    else if (P == 37 && DEG == 4) { a = 0; b = 2; }
    else if (P == 37 && DEG == 5) { a = 1; b = 5; } /* x^5 + x + 5 */
    else if (P == 41 && DEG == 2) { a = 0; b = 3; }
    else if (P == 41 && DEG == 3) { a = 1; b = 1; }
    else if (P == 41 && DEG == 4) { a = 0; b = 3; }
    else if (P == 41 && DEG == 5) { a = 0; b = 2; } /* x^5 + 2 */
    else die("no hardcoded irreducible");
    RED[0] = (uint32_t)((P - b) % P);
    RED[1] = (uint32_t)((P - a) % P);
    fprintf(stderr, "irreducible x^%d + %d x + %d\n", DEG, a, b);
}

static int is_prime(int n) {
    if (n < 2) return 0;
    for (int d = 2; d * d <= n; d++) if (n % d == 0) return 0;
    return 1;
}

static uint32_t pow_raw(uint32_t a, uint32_t e) {
    uint32_t r = 1;
    while (e) {
        if (e & 1u) r = mul_raw(r, a);
        a = mul_raw(a, a);
        e >>= 1u;
    }
    return r;
}

static void build_field(void) {
    Q = 1;
    for (int i = 0; i < DEG; i++) Q *= (uint32_t)P;
    QM1 = Q - 1;
    int fac[32], nf = 0;
    uint32_t t = QM1;
    for (int d = 2; (uint32_t)d * (uint32_t)d <= t; d++) if (t % (uint32_t)d == 0) {
        fac[nf++] = d;
        while (t % (uint32_t)d == 0) t /= (uint32_t)d;
    }
    if (t > 1) fac[nf++] = (int)t;
    fprintf(stderr, "q-1 factors:");
    for (int i = 0; i < nf; i++) fprintf(stderr, " %d", fac[i]);
    fprintf(stderr, "\n");
    GEN = 0;
    for (uint32_t g = 1; g < Q; g++) {
        int ok = 1;
        for (int i = 0; i < nf; i++) if (pow_raw(g, QM1 / (uint32_t)fac[i]) == 1) { ok = 0; break; }
        if (ok) { GEN = g; break; }
    }
    if (!GEN) die("generator order");
    fprintf(stderr, "primitive root %u\n", GEN);
    LOGT = malloc((size_t)Q * sizeof(uint32_t));
    EXPT = malloc((size_t)QM1 * sizeof(uint32_t));
    if (!LOGT || !EXPT) die("oom");
    memset(LOGT, 0xff, (size_t)Q * sizeof(uint32_t));
    uint32_t acc = 1;
    for (uint32_t i = 0; i < QM1; i++) {
        EXPT[i] = acc;
        LOGT[acc] = i;
        acc = mul_raw(acc, GEN);
    }
    if (acc != 1 || LOGT[0] != 0xffffffffu) die("generator order");
    /* self-test */
    uint32_t x = fe_const(3), y = fe_const(5);
    if (fe_add(x, y) != fe_const(8)) die("add");
    if (mul_raw(x, y) != fe_const(15 % P)) die("mul const");
    fprintf(stderr, "field selftest ok\n");
}

static uint32_t poly_P(uint32_t z) {
    uint32_t z2 = fe_mul(z, z);
    uint32_t z4 = fe_mul(z2, z2);
    return fe_add(fe_sub(z4, fe_mul(fe_const(4), z2)), fe_const(2));
}

static void curve_AB(uint32_t u, uint32_t *A, uint32_t *B, uint32_t *poly) {
    uint32_t z = fe_sub(u, fe_const(2));
    *poly = poly_P(z);
    uint32_t u2 = fe_mul(u, u);
    uint32_t u3 = fe_mul(u2, u);
    *A = fe_neg(fe_mul(fe_const(27 % P), u2));
    uint32_t br = fe_sub(fe_mul(*poly, *poly), fe_const(54 % P));
    *B = fe_mul(u3, br);
}

static int count_roots_cubic(void) {
    int n = 0;
    for (uint32_t t = 0; t < Q; t++) {
        uint32_t v = fe_add(fe_mul(fe_mul(t, t), t), fe_mul(fe_const((P - 27 % P) % P), t));
        v = fe_add(v, fe_const((P - 50 % P) % P));
        if (v == 0) n++;
    }
    return n;
}
static int count_roots_P(void) {
    int n = 0;
    for (uint32_t t = 0; t < Q; t++) if (poly_P(t) == 0) n++;
    return n;
}

typedef struct { uint32_t x, y; int inf; } Pt;
static Pt Pinf(void) { Pt p; p.x = p.y = 0; p.inf = 1; return p; }
static Pt Pmake(uint32_t x, uint32_t y) { Pt p; p.x = x; p.y = y; p.inf = 0; return p; }
static int Peq(Pt a, Pt b) {
    if (a.inf || b.inf) return a.inf && b.inf;
    return a.x == b.x && a.y == b.y;
}
static Pt Pneg(Pt a) { if (a.inf) return a; a.y = fe_neg(a.y); return a; }
static Pt padd(Pt a, Pt b, uint32_t A) {
    if (a.inf) return b;
    if (b.inf) return a;
    uint32_t lam;
    if (a.x == b.x) {
        if (a.y != b.y || a.y == 0) return Pinf();
        uint32_t num = fe_add(fe_mul(fe_const(3), fe_mul(a.x, a.x)), A);
        lam = fe_mul(num, fe_inv(fe_mul(fe_const(2), a.y)));
    } else {
        lam = fe_mul(fe_sub(b.y, a.y), fe_inv(fe_sub(b.x, a.x)));
    }
    uint32_t xr = fe_sub(fe_sub(fe_mul(lam, lam), a.x), b.x);
    uint32_t yr = fe_sub(fe_mul(lam, fe_sub(a.x, xr)), a.y);
    return Pmake(xr, yr);
}
static Pt pmul(Pt a, int n, uint32_t A) {
    Pt r = Pinf();
    if (n < 0) { a = Pneg(a); n = -n; }
    while (n) {
        if (n & 1) r = padd(r, a, A);
        a = padd(a, a, A);
        n >>= 1;
    }
    return r;
}

static int legendre_trace(uint32_t A, uint32_t B) {
    int acc = 0;
    for (uint32_t x = 0; x < Q; x++) {
        uint32_t rhs = fe_add(fe_add(fe_mul(fe_mul(x, x), x), fe_mul(A, x)), B);
        acc += fe_chi(rhs);
    }
    return -acc;
}

static int curve_trace2(uint32_t A, uint32_t B, int *fallback) {
    int H = (int)(2.0 * sqrt((double)Q) + 1.0);
    int m = (int)sqrt((double)H) + 2;
    for (uint32_t x = 0; x < Q; x++) {
        uint32_t rhs = fe_add(fe_add(fe_mul(fe_mul(x, x), x), fe_mul(A, x)), B);
        int ch = fe_chi(rhs);
        if (ch != 1) continue;
        uint32_t y = EXPT[LOGT[rhs] >> 1];
        Pt G = Pmake(x, y);
        /* babies */
        int cap = m + 1;
        uint32_t *bx = malloc((size_t)cap * sizeof(uint32_t));
        uint32_t *by = malloc((size_t)cap * sizeof(uint32_t));
        unsigned char *binf = malloc((size_t)cap);
        if (!bx) die("oom");
        Pt cur = Pinf();
        int repeat = 0, nb = 0;
        for (int i = 0; i <= m; i++) {
            for (int j = 0; j < nb; j++) {
                if (binf[j] == (unsigned char)cur.inf && bx[j] == cur.x && by[j] == cur.y) { repeat = 1; break; }
            }
            if (repeat) break;
            binf[nb] = (unsigned char)cur.inf;
            bx[nb] = cur.x; by[nb] = cur.y;
            nb++;
            cur = padd(cur, G, A);
        }
        if (repeat || nb < m) { free(bx); free(by); free(binf); continue; }
        Pt mG = pmul(G, m, A);
        Pt target = pmul(G, (int)Q + 1, A);
        int hits[8], nh = 0;
        int bmax = H / m + 3;
        Pt walk_add = target;
        Pt walk_sub = target;
        for (int b = 0; b <= bmax; b++) {
            for (int dir = 0; dir < 2; dir++) {
                if (b == 0 && dir == 1) continue;
                Pt w = (dir == 0) ? walk_add : walk_sub;
                for (int a = 0; a < nb; a++) {
                    Pt baby; baby.inf = binf[a]; baby.x = bx[a]; baby.y = by[a];
                    if (!Peq(w, baby)) continue;
                    /* dir 0: (q+1 + b m)G = a G => t = a - b m
                     * dir 1: (q+1 - b m)G = a G => t = a + b m */
                    int t = (dir == 0) ? (a - b * m) : (a + b * m);
                    if (t < -H || t > H) continue;
                    Pt chk = pmul(G, (int)Q + 1 - t, A);
                    if (!chk.inf) continue;
                    Pt G2 = padd(G, G, A);
                    if (!G2.inf) {
                        Pt chk2 = pmul(G2, (int)Q + 1 - t, A);
                        if (!chk2.inf) continue;
                    }
                    int seen = 0;
                    for (int k = 0; k < nh; k++) if (hits[k] == t) seen = 1;
                    if (!seen && nh < 8) hits[nh++] = t;
                }
            }
            walk_add = padd(walk_add, mG, A);
            walk_sub = padd(walk_sub, Pneg(mG), A);
        }
        free(bx); free(by); free(binf);
        if (nh == 1) { *fallback = 0; return hits[0]; }
        if (nh > 1) {
            /* unique among those that match a second random point */
            int uniq = 0, val = 0;
            for (int i = 0; i < nh; i++) {
                int ok = 1;
                for (int j = 0; j < i; j++) if (hits[j] == hits[i]) { ok = 0; break; }
                if (!ok) continue;
                uniq++; val = hits[i];
            }
            if (uniq == 1) { *fallback = 0; return val; }
        }
        /* try next point */
    }
    *fallback = 1;
    return legendre_trace(A, B);
}

static const unsigned long long KNOWN_11[7] = {
    0, 155ULL, 15005ULL, 1779548ULL, 214386833ULL, 25937907755ULL, 3138439006088ULL
};

int main(int argc, char **argv) {
    if (argc < 3) { fprintf(stderr, "usage: s3fast p k [ustart uend]\n"); return 1; }
    P = atoi(argv[1]); DEG = atoi(argv[2]);
    if (P < 5 || DEG < 1 || DEG > 6) die("bad p or k");
    set_irreducible();
    build_field();
    uint32_t ustart = 0, uend = Q;
    if (argc >= 5) { ustart = (uint32_t)strtoul(argv[3], 0, 10); uend = (uint32_t)strtoul(argv[4], 0, 10); }
    int H = (int)(2.0 * sqrt((double)Q) + 1.0);
    int m = (int)sqrt((double)H) + 2;
    fprintf(stderr, "H=%d m=%d q=%u\n", H, m, Q);
    int nlin = count_roots_cubic();
    int ni2 = count_roots_P();
    fprintf(stderr, "nlin=%d ni2=%d\n", nlin, ni2);
    int exc_case = (nlin == 0) ? 0 : (nlin == 1) ? 1 : 3;
    unsigned __int128 partial = 0;
    unsigned nsing = 0, nfallback = 0;
    clock_t t0 = clock();
    int use_leg = getenv("LEGENDRE") != NULL;
    for (uint32_t u = ustart; u < uend; u++) {
        uint32_t A, B, poly;
        curve_AB(u, &A, &B, &poly);
        uint32_t disc = fe_add(fe_mul(fe_mul(fe_mul(A, A), A), fe_const(4)),
                              fe_mul(fe_mul(B, B), fe_const(27 % P)));
        if (disc != 0) {
            int fb = 0;
            int tr = use_leg ? legendre_trace(A, B) : curve_trace2(A, B, &fb);
            if (fb) nfallback++;
            partial += (unsigned __int128)((int64_t)Q + 1 - tr);
        } else {
            nsing++;
            unsigned __int128 s;
            if (A == 0 && B == 0) s = Q;
            else {
                uint32_t r = fe_mul(fe_mul(fe_const(P - 3), B), fe_inv(fe_mul(fe_const(2), A)));
                int c = fe_chi(fe_mul(r, fe_const(3)));
                s = (unsigned __int128)((int64_t)Q - c);
            }
            if (u == 0) {
                unsigned __int128 exc = (exc_case == 0) ? (unsigned __int128)Q + 1
                    : (exc_case == 1) ? (unsigned __int128)2 * Q + 1
                    : (unsigned __int128)4 * Q + 1;
                partial += s + exc;
            } else if (poly == 0) {
                partial += s + Q + 1;
            } else {
                partial += s + 1;
            }
        }
    }
    double dt = (double)(clock() - t0) / CLOCKS_PER_SEC;
    printf("p=%d k=%d q=%u range=%u..%u partial=", P, DEG, Q, ustart, uend);
    /* print 128 */
    unsigned __int128 x = partial;
    char buf[64]; int n = 0;
    if (x == 0) buf[n++] = '0';
    char tmp[64]; int t = 0;
    while (x) { tmp[t++] = (char)('0' + (int)(x % 10)); x /= 10; }
    while (t) buf[n++] = tmp[--t];
    buf[n] = 0;
    printf("%s nsing=%u nlin=%d ni2=%d fallback=%u sec=%.3f\n", buf, nsing, nlin, ni2, nfallback, dt);
    if (ustart == 0 && uend == Q) {
        unsigned __int128 N = partial + Q + 1;
        __int128 trace = (__int128)N - 1 - (__int128)Q * Q;
        __int128 nu = (__int128)Q * (3 + nlin + ni2);
        __int128 gap = trace - nu;
        printf("N=");
        x = N; t = 0; while (x) { tmp[t++] = (char)('0' + (int)(x % 10)); x /= 10; }
        while (t) putchar(tmp[--t]);
        printf(" trace=%lld nu=%lld gap=%lld\n", (long long)trace, (long long)nu, (long long)gap);
        if (P == 11 && DEG >= 1 && DEG <= 6) {
            if ((unsigned long long)N != KNOWN_11[DEG]) {
                fprintf(stderr, "known-answer fail %llu\n", (unsigned long long)N);
                return 2;
            }
        }
    }
    return 0;
}
