"""Sinh toạ độ 2D cho các phân tử dùng trong nội dung (công thức khung).

Quét src/data/**/*.ts tìm lời gọi mol("SMILES"...), dùng RDKit tính toạ độ,
ghi ra src/data/mols.json. Chạy lại mỗi khi thêm phân tử mới:
    python3 scripts/gen-mols.py
Quy ước SMILES:
  - [1*] R, [2*] R′, [3*] R″, [4*] Ar, [5*] Nu, [6*] Z, [7*] Y
  - số map nguyên tử ([CH3:4]) = số chỉ vị trí hiện trên hình khi bật num
"""
import glob, json, math, re
from rdkit import Chem
from rdkit.Chem import AllChem, rdDepictor

rdDepictor.SetPreferCoordGen(True)
BOND = 40.0
DUMMY = {1: "R", 2: "R′", 3: "R″", 4: "Ar", 5: "Nu", 6: "Z", 7: "Y", 8: "X"}

def label_for(atom, mol, pos, idx):
    sym = atom.GetSymbol()
    if sym == "*":
        return DUMMY.get(atom.GetIsotope(), "R"), "c"
    if sym == "C" and atom.GetDegree() > 0:
        return None, None
    h = atom.GetTotalNumHs()
    hs = "" if h == 0 else ("H" if h == 1 else f"H{h}")
    if not hs:
        return sym, "c"
    # nếu các liên kết đi sang phải thì viết H phía trái
    nb = [pos[n.GetIdx()] for n in atom.GetNeighbors()]
    dx = sum(p[0] - pos[idx][0] for p in nb)
    if nb and dx > 0.1:
        return hs + sym, "r"
    return sym + hs, "l"

def build(smi):
    mol = Chem.MolFromSmiles(smi)
    if mol is None:
        raise SystemExit(f"SMILES lỗi: {smi}")
    # thêm H tường minh cho nhóm CHO để vẽ được trong công thức khung
    rw = Chem.RWMol(mol)
    for a in list(mol.GetAtoms()):
        if a.GetSymbol() == "C" and a.GetTotalNumHs() > 0 and any(
            b.GetBondTypeAsDouble() == 2 and b.GetOtherAtom(a).GetSymbol() == "O" for b in a.GetBonds()):
            for _ in range(a.GetTotalNumHs()):
                h = rw.AddAtom(Chem.Atom(1))
                rw.AddBond(a.GetIdx(), h, Chem.BondType.SINGLE)
            rw.GetAtomWithIdx(a.GetIdx()).SetNoImplicit(True)
            rw.GetAtomWithIdx(a.GetIdx()).SetNumExplicitHs(0)
    mol = rw.GetMol()
    Chem.SanitizeMol(mol)
    Chem.Kekulize(mol, clearAromaticFlags=True)
    rdDepictor.Compute2DCoords(mol)
    conf = mol.GetConformer()
    pts = [conf.GetAtomPosition(i) for i in range(mol.GetNumAtoms())]
    # độ dài liên kết trung bình -> BOND px
    ls = [(pts[b.GetBeginAtomIdx()] - pts[b.GetEndAtomIdx()]).Length() for b in mol.GetBonds()] or [1.5]
    k = BOND / (sum(ls) / len(ls))
    pos = [(p.x * k, -p.y * k) for p in pts]
    # xoay để trục dài nhất nằm ngang (mạch hở trông như hình zig-zag ngang)
    heavy = [i for i, a in enumerate(mol.GetAtoms()) if a.GetSymbol() != "H"]
    if len(heavy) > 2:
        mx = sum(pos[i][0] for i in heavy) / len(heavy)
        my = sum(pos[i][1] for i in heavy) / len(heavy)
        sxx = sum((pos[i][0] - mx) ** 2 for i in heavy)
        syy = sum((pos[i][1] - my) ** 2 for i in heavy)
        sxy = sum((pos[i][0] - mx) * (pos[i][1] - my) for i in heavy)
        th = 0.5 * math.atan2(2 * sxy, sxx - syy)
        # làm tròn về bội số 60° để giữ góc zig-zag chuẩn (liên kết nghiêng ±30°)
        th = round(math.degrees(th) / 60) * 60
        c, s_ = math.cos(math.radians(-th)), math.sin(math.radians(-th))
        pos = [(x * c - y * s_, x * s_ + y * c) for x, y in pos]
    # hướng O của nhóm C=O lên trên
    co = None
    for b in mol.GetBonds():
        if b.GetBondTypeAsDouble() == 2:
            a1, a2 = b.GetBeginAtom(), b.GetEndAtom()
            if a2.GetSymbol() == "C" and a1.GetSymbol() == "O":
                a1, a2 = a2, a1
            if a1.GetSymbol() == "C" and a2.GetSymbol() == "O":
                co = (a1.GetIdx(), a2.GetIdx())
                break
    if co:
        ci, oi = co
        def up(ps):
            return -(ps[oi][1] - ps[ci][1]) / BOND
        if len(heavy) <= 5:
            best, bp = None, pos
            for k6 in range(6):
                t = math.radians(k6 * 60)
                c, s_ = math.cos(t), math.sin(t)
                for fx in (1, -1):
                    ps = [((x * c - y * s_) * fx, x * s_ + y * c) for x, y in pos]
                    w = max(q[0] for q in ps) - min(q[0] for q in ps)
                    sc = up(ps) * 100 + w * 0.01
                    if best is None or sc > best:
                        best, bp = sc, ps
            pos = bp
        elif up(pos) < -0.2:
            pos = [(x, -y) for x, y in pos]
    cx = (min(p[0] for p in pos) + max(p[0] for p in pos)) / 2
    cy = (min(p[1] for p in pos) + max(p[1] for p in pos)) / 2
    pos = [(round(x - cx, 1), round(y - cy, 1)) for x, y in pos]
    atoms, bonds, nums = [], [], []
    for a in mol.GetAtoms():
        i = a.GetIdx()
        lab, al = label_for(a, mol, pos, i)
        if a.GetSymbol() == "H":
            lab, al = "H", "c"
        d = {"id": str(i), "x": pos[i][0], "y": pos[i][1]}
        if lab:
            d["label"] = lab
            if al != "c":
                d["al"] = al
        ch = a.GetFormalCharge()
        if ch:
            d["charge"] = "+" if ch > 0 else "-"
            if lab and "H" in lab:
                d["ca"] = 90  # đặt dấu điện tích phía trên để không đè chữ H
        atoms.append(d)
        m = a.GetAtomMapNum()
        if m:
            # đặt số ở giữa khoảng trống lớn nhất giữa các liên kết
            angs = sorted(math.atan2(pos[n.GetIdx()][1] - pos[i][1], pos[n.GetIdx()][0] - pos[i][0]) for n in a.GetNeighbors())
            if not angs:
                best = math.pi / 2
            elif len(angs) == 1:
                best = angs[0] + math.pi
            else:
                gaps = [((angs[(j + 1) % len(angs)] - angs[j]) % (2 * math.pi) or 2 * math.pi, j) for j in range(len(angs))]
                g, j = max(gaps)
                best = angs[j] + g / 2
            off = 15 if not lab else 18
            nums.append({"n": m, "x": round(pos[i][0] + math.cos(best) * off, 1), "y": round(pos[i][1] + math.sin(best) * off + 4, 1)})
    for b in mol.GetBonds():
        o = int(round(b.GetBondTypeAsDouble()))
        bonds.append({"a": str(b.GetBeginAtomIdx()), "b": str(b.GetEndAtomIdx()), "o": o})
    return {"atoms": atoms, "bonds": bonds, "nums": nums}

def main():
    found = set()
    for f in glob.glob("src/data/**/*.ts", recursive=True):
        for m in re.finditer(r'\bmol\(\s*"([^"]+)"', open(f, encoding="utf-8").read()):
            found.add(m.group(1))
    out = {s: build(s) for s in sorted(found)}
    json.dump(out, open("src/data/mols.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print(f"{len(out)} phân tử -> src/data/mols.json")

main()
