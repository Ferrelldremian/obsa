import re,sys
def strip(s):
    out=[];i=0;n=len(s)
    while i<n:
        c=s[i]
        if s.startswith('--',i):
            m=re.match(r'--\[(=*)\[',s[i:])
            if m:
                j=s.find(']'+m.group(1)+']',i); j=n if j<0 else j+len(m.group(1))+2
                out.append(re.sub(r'[^\n]','',s[i:j])); i=j
            else:
                j=s.find('\n',i); i=j if j>=0 else n
            continue
        if c in '"\'`':
            j=i+1
            while j<n and s[j]!=c:
                j+= 2 if s[j]=='\\' else 1
            out.append('""'); i=j+1; continue
        out.append(c); i+=1
    return ''.join(out)
for f in sys.argv[1:]:
    lines=strip(open(f).read()).split('\n')
    decl={}
    for n,l in enumerate(lines,1):
        m=re.match(r'local function (\w+)',l)
        if m: decl.setdefault(m.group(1),n); continue
        m=re.match(r'local ([\w, ]+?)(=|$)',l)
        if m:
            for nm in m.group(1).split(','):
                decl.setdefault(nm.strip(),n)
    for n,l in enumerate(lines,1):
        for m in re.finditer(r'(?<![\w.:])([A-Za-z_]\w*)\b(?!\s*=[^=])',l):
            nm=m.group(1)
            if nm in decl and decl[nm]>n:
                # skip if it's a local/param declared in an enclosing scope nearby (heuristic: declared as local/param within previous 80 lines indented)
                ctx='\n'.join(lines[max(0,n-120):n])
                if re.search(r'(local\s+[\w, ]*\b%s\b|function[^\n]*\([^)]*\b%s\b|for\s+[\w, ]*\b%s\b)'%(nm,nm,nm),ctx): continue
                print(f"{f}:{n}: uses '{nm}' declared at {decl[nm]}: {l.strip()[:90]}")
