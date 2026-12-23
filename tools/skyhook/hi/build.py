"""Sculpted models -> meshes. people.py and machines.py hold the shapes."""
import json, subprocess, os, math
from lib import rot, Kit, old
import people
G = dict(people.G); HERE = os.path.dirname(os.path.abspath(__file__))
try:
    import machines; G.update(machines.G)
except ImportError: pass
J = {"TIN": (.72, .19, 1.24, .42), "BRUTE": (.86, .42, 1.98, 1.02), "VALE": (.92, .13, 1.5, .34), "ELITE": (.9, .13, 1.46, .33), "SNIPER": (.9, .13, 1.46, .33), "ACE": (.9, .13, 1.46, .33), "TWIN": (.9, .13, 1.46, .33), "DEUCE": (.92, .22, 1.62, .56)}
def assemble(n):   # for pictures: where every joint goes when standing
    if n in J:
        hip, gap, sh, reach = J[n]; tin, big = n == "TIN", n == "BRUTE"; hy = sh + (0 if big else .12 if tin else .2); ay = sh - .06; a = -.5
        o = [(n + ".leg", (-gap, hip, 0), (0, 0, 0), 0), (n + ".leg", (gap, hip, 0), (0, 0, 0), 0), (n + ".body", (0, hip, 0), (0, 0, 0), 0), (n + ".head", (0, hy, 0), (0, 0, 0), 0), (n + ".glow", (0, hy, 0), (0, 0, 0), 0), (n + ".arm", (-reach, ay, 0), (a, 0, -.08), 0), (n + ".arm", (reach, ay, 0), (-.1, 0, .08), 0), (n + ".gun", (-reach, ay, 0), (a, 0, -.08), 0)]
        if n == "TWIN": o.append(("PACK", (0, hip, 0), (0, 0, 0), 0))
        return [q for q in o if q[0] in G]
    if n in G: return [(n, (0, 0, 0), (0, 0, 0), 0)]
    return machines.assemble(n)
