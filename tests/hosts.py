"""Offline discovery and local Claude plugin install in disposable profiles."""
from pathlib import Path
import json
import os
import shutil
import subprocess as sp
import tempfile

root = Path(__file__).resolve().parents[1]
skills = root / 'skills'
expected = {p.parent.name for p in skills.glob('*/SKILL.md')}
version = json.loads((root / '.claude-plugin/plugin.json').read_text())['version']

with tempfile.TemporaryDirectory() as scratch:
    home = Path(scratch)
    (home / 'codex').mkdir()
    project = home / 'example'
    profile = dict(HOME=str(home), PATH=os.environ['PATH'],
                   CODEX_HOME=str(home / 'codex'),
                   CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC='1')
    shutil.copytree(skills, project / '.agents/skills')
    sp.run(['git','init','-q'], cwd=project, check=True, env=profile)

    def cli(*args):
        return sp.run(args, cwd=project, env=profile, check=True, timeout=80,
                      stdout=sp.PIPE, text=True).stdout

    print(cli('claude','--version'), cli('codex','--version'))
    print(cli('claude','plugin','validate',str(root)))
    print(cli('claude','plugin','install','portfolio-journal','--marketplace',str(root)))
    installed = home / '.claude/plugins/cache/portfolio-journal/portfolio-journal' / version / 'skills'
    def contents(folder):
        return {p.relative_to(folder):p.read_bytes() for p in folder.rglob('*') if p.is_file()}
    assert contents(skills) == contents(installed), 'Claude installation differs from source'
    print('Claude installation matches', len(expected), 'skills')

    p = sp.Popen(['codex','app-server'], stdin=sp.PIPE, stdout=sp.PIPE, text=True,
                 cwd=project, env=profile)
    def ask(i, method, params):
        print(json.dumps(dict(id=i,method=method,params=params)),file=p.stdin,flush=True)
        for line in p.stdout:
            msg=json.loads(line)
            if msg.get('id')==i:
                return msg['result']
        raise RuntimeError('Codex closed before replying')
    try:
        ask(1,'initialize',{'clientInfo':{'name':'portfolio-check','version':'1'}})
        print('{"method":"initialized"}',file=p.stdin,flush=True)
        data=ask(2,'skills/list',{'cwds':[str(project)],'forceReload':True})['data'][0]
        found={s['name'] for s in data['skills'] if s['enabled'] and str(project) in s['path']}
        assert found==expected, (found ^ expected)
        print('Codex discovered',len(found),'project skills')
    finally:
        p.terminate()
        p.wait(timeout=15)
