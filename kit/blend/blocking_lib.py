"""Where everyone stands and walks (world metres, floor z=0). Shared by the scene files.
Walks follow a polyline at constant speed with eased starts and stops (trapezoid speed), so feet can stay planted."""
from mathutils import Vector

def walker(start, walks):
    """walks: [(t0, t1, [(x, y), ...])]; the first point of each walk is where the previous one ended"""
    segs = []
    pos = Vector((*start, 0))
    for t0, t1, pts in walks:
        P = [pos.copy()] + [Vector((x, y, 0)) for x, y in pts]
        L = [0.0]
        for a, b in zip(P, P[1:]): L.append(L[-1] + (b - a).length)
        segs.append((t0, t1, P, L)); pos = P[-1].copy()

    def at(P, L, d):
        for i in range(len(P) - 1):
            if d <= L[i + 1] or i == len(P) - 2:
                k = 0 if L[i + 1] == L[i] else (d - L[i]) / (L[i + 1] - L[i])
                return P[i].lerp(P[i + 1], max(0, min(1, k)))

    def dist(T, total, u):
        # trapezoid speed: accelerate for a seconds, cruise, decelerate for a seconds
        a = min(0.38, T / 3); v = total / (T - a)
        t = u * T
        if t < a: return 0.5 * v / a * t * t
        if t > T - a: r = T - t; return total - 0.5 * v / a * r * r
        return 0.5 * v * a + v * (t - a)

    def path(t):
        p = Vector((*start, 0))
        for t0, t1, P, L in segs:
            if t < t0: return p
            if t <= t1: return at(P, L, dist(t1 - t0, L[-1], (t - t0) / (t1 - t0)))
            p = P[-1].copy()
        return p
    return path

