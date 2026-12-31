# Cyberdeck start screen. Python 3 on Raspberry Pi OS, in a terminal:  python3 deck.py
# It shows how the machine is doing and which gadgets it has talked to in your own network.
import os, shutil, socket, subprocess, time

GREEN, DIM, OFF = "\033[92m", "\033[2m", "\033[0m"

def read(path):
    try:
        with open(path) as f:
            return f.read()
    except OSError:
        return ""

def busy():                                   # share of time the processor worked, since the start
    n = [int(x) for x in read("/proc/stat").split("\n")[0].split()[1:]]
    return sum(n), n[3] + n[4]

def bar(share, width=30):
    full = round(max(0, min(1, share)) * width)
    return "#" * full + "." * (width - full)

def neighbours():
    try:
        out = subprocess.run(["ip", "neigh"], capture_output=True, text=True, timeout=5).stdout
    except (OSError, subprocess.TimeoutExpired):
        return []
    rows = [line.split() for line in out.splitlines() if "lladdr" in line and ":" not in line.split()[0]]
    return sorted((r[0], r[r.index("lladdr") + 1], r[-1].lower()) for r in rows)

old = busy()
while True:
    time.sleep(2)
    new = busy()
    work = 1 - (new[1] - old[1]) / max(1, new[0] - old[0])
    old = new
    mem = {l.split(":")[0]: int(l.split()[1]) for l in read("/proc/meminfo").splitlines() if ":" in l}
    disk = shutil.disk_usage("/")
    heat = int(read("/sys/class/thermal/thermal_zone0/temp") or 0) / 1000
    used = 1 - mem["MemAvailable"] / mem["MemTotal"]
    os.system("clear")
    print(GREEN + "  " + socket.gethostname().upper() + OFF + time.strftime("   %H:%M   %A"))
    print()
    print("  work    ", bar(work), "%3d %%" % (work * 100))
    print("  memory  ", bar(used), "%3d %%" % (used * 100))
    print("  disk    ", bar(disk.used / disk.total), "%3d %%" % (disk.used * 100 / disk.total))
    print("  heat    ", bar((heat - 30) / 55), "%3d C" % heat)
    print()
    print(DIM + "  seen in this network" + OFF)
    for ip, address, state in neighbours()[:12]:
        print("  %-16s %s  %s" % (ip, address, state))
    print(DIM + "\n  Ctrl+C to stop" + OFF)
