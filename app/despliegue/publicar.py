"""Publica VOCA en el servidor mediante Portainer. No guarda ni imprime claves.
Uso: python app/despliegue/publicar.py <carpeta con el .env del servidor> [--activar-dominio]"""
import io, json, os, sys, tarfile, time, urllib.parse, urllib.request, urllib.error
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def leer_env(p):
    e = {}
    if os.path.exists(p):
        for l in open(p, encoding='utf-8-sig'):
            if '=' in l and not l.strip().startswith('#'):
                k, v = l.strip().split('=', 1); e[k] = v.strip().strip('"\'')
    return e
S, A = leer_env(os.path.join(sys.argv[1], '.env')), leer_env(os.path.join(RAIZ, '.env'))
EP, BASE = S['PORTAINER_ENDPOINT_ID'], S['PORTAINER_URL'].rstrip('/')
D = f'/api/endpoints/{EP}/docker'

def api(m, p, o=None, crudo=None, tipo='application/json'):
    d = crudo if crudo is not None else (json.dumps(o).encode() if o is not None else None)
    for i in range(4):
        try:
            r = urllib.request.urlopen(urllib.request.Request(BASE + p, d, {'X-API-Key': S['PORTAINER_API_KEY'], 'Content-Type': tipo}, method=m), timeout=60)
            t = r.read()
            try: return json.loads(t) if t else {}
            except ValueError: return {}
        except urllib.error.HTTPError as e:
            raise SystemExit(f'{m} {p.split("?")[0]}: {e.code} {e.read()[:200]}')
        except (urllib.error.URLError, ConnectionError, TimeoutError):
            if i == 3: raise
            time.sleep(2)

def archivos():
    for b, ds, fs in os.walk(RAIZ):
        ds[:] = [d for d in ds if d not in ('pruebas', 'despliegue', 'node_modules')]
        for f in fs:
            if f.startswith('.env'): continue
            p = os.path.join(b, f); yield p, 'app/' + os.path.relpath(p, RAIZ).replace('\\', '/')
    for f in ('manantial-carreras.csv', 'manantial-perfiles.csv'):
        yield os.path.join(RAIZ, '..', 'data', f), 'data/' + f

if '--abierto' in sys.argv: A['ACCESO_CLAVE'] = ''  # decisión del equipo: web abierta para probar y para el jurado
if not A.get('ACCESO_CLAVE') and '--sin-clave' not in sys.argv and '--abierto' not in sys.argv:
    raise SystemExit('Falta ACCESO_CLAVE en app/.env: la data no debe quedar abierta.')
aux = api('POST', D + '/containers/create?name=voca-subida-' + str(int(time.time())), {'Image': 'node:22-alpine', 'Cmd': ['sleep', '600'], 'HostConfig': {'Binds': ['/opt/tecmasters/voca:/destino']}})['Id']
try:
    api('POST', f'{D}/containers/{aux}/start')
    n = 0
    for p, rel in archivos():
        b = io.BytesIO(); c = open(p, 'rb').read()
        with tarfile.open(fileobj=b, mode='w') as t:
            partes = rel.split('/')[:-1]
            for k in range(1, len(partes) + 1):
                d = tarfile.TarInfo('/'.join(partes[:k])); d.type = tarfile.DIRTYPE; d.mode = 0o755; t.addfile(d)
            i = tarfile.TarInfo(rel); i.size = len(c); i.mode = 0o644; i.mtime = int(time.time()); t.addfile(i, io.BytesIO(c))
        api('PUT', f'{D}/containers/{aux}/archive?path=/destino', crudo=b.getvalue(), tipo='application/x-tar'); n += 1
    print(n, 'archivos subidos')
finally:
    api('DELETE', f'{D}/containers/{aux}?force=true')
env = {'GROQ_API_KEY': A.get('GROQ_API_KEY', ''), 'GROQ_MODELO': A.get('GROQ_MODELO') or 'openai/gpt-oss-120b', 'ACCESO_USUARIO': A.get('ACCESO_USUARIO') or 'voca', 'ACCESO_CLAVE': A.get('ACCESO_CLAVE', ''), 'TRAEFIK_ACTIVO': 'true' if '--activar-dominio' in sys.argv else 'false'}
E = [{'name': k, 'value': v} for k, v in env.items()]
yml = open(os.path.join(RAIZ, 'despliegue', 'stack.yml'), encoding='utf-8').read()
ya = [s for s in api('GET', '/api/stacks') if s['Name'] == 'voca']
if ya:
    api('PUT', f"/api/stacks/{ya[0]['Id']}?endpointId={EP}", {'stackFileContent': yml, 'env': E, 'prune': True, 'pullImage': False})
    sv = [s for s in api('GET', D + '/services') if s['Spec']['Name'] == 'voca_app'][0]; sp = sv['Spec']; sp['TaskTemplate']['ForceUpdate'] = sp['TaskTemplate'].get('ForceUpdate', 0) + 1
    api('POST', f"{D}/services/{sv['ID']}/update?version={sv['Version']['Index']}", sp)
else:
    sw = api('GET', D + '/swarm')['ID']
    api('POST', f'/api/stacks/create/swarm/string?endpointId={EP}', {'name': 'voca', 'swarmID': sw, 'stackFileContent': yml, 'env': E})
print('servicio', 'actualizado' if ya else 'creado', '| dominio', env['TRAEFIK_ACTIVO'], '| Eko con IA:', bool(env['GROQ_API_KEY']))
