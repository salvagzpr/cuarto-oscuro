"""Prueba de la página con datos ficticios. Uso: python3 pruebas/prueba.py [copia.json] [carpeta de capturas]"""
import sys,os,json,http.server,threading,functools,datetime
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));H=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory='.')
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=s.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{s.server_port}/'
D=sys.argv[2] if len(sys.argv)>2 else None;d=lambda n:(datetime.date.today()+datetime.timedelta(n)).isoformat()
J=json.load(open(sys.argv[1])) if len(sys.argv)>1 and sys.argv[1] else dict(procesos=[dict(id='a',n='Copia',cada='2',ord='1',dib='nube'),dict(id='b',n='Nunca hecho',cada='',ord='2')],tareas=[dict(id='t1',blq='Uno',n='Dos pasos',pasos='Ver | Subir',ord='1'),dict(id='t2',blq='Uno',n='Simple <b>',ord='2')],llegadas=[],cuaderno=[dict(id='c',fecha=d(-20),tipo='proceso',ref='a',txt='Copia')])
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport=dict(width=390,height=844),device_scale_factor=2,locale='es-ES',timezone_id='Europe/Madrid');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:m.type=='error' and er.append(m.text))
    cap=lambda n,f=False:D and (g.wait_for_timeout(500),g.screenshot(path=f'{D}/{n}.png',full_page=bool(f)))
    g.goto(U);assert 'revelar' in g.inner_text('#frase');g.click('#mas');g.set_input_files('#cc',dict(name='c.json',mimeType='application/json',buffer=json.dumps(J).encode()));g.wait_for_selector('.copia');n=len(J['procesos']);assert g.locator('.copia').count()==n
    cap('hoy',1);x=g.locator('.copia').last;x.click();cap('proceso');antes=g.locator('.sello').count();g.click('#fh .lapiz');assert g.locator('.sello').count()<=antes;assert 'Hecho el' in g.locator('.copia').last.inner_text()
    g.click('#llego');g.fill('[name=n]','Fotos de una boda');g.fill('[name=cuantas]','120');g.click('#fl .lapiz');assert g.locator('.pliego').count()==1;g.locator('#cubeta').scroll_into_view_if_needed();cap('cubeta')
    g.click('.pliego');g.click('#cp');assert g.locator('.pliego').count()==0
    g.click('nav [data-v=tareas]');assert g.locator('[data-t]').count()==len(J['tareas']);m=g.locator('.marca').first;m.click();g.wait_for_timeout(1400);cap('tareas-paso');g.locator('.marca').first.click();g.wait_for_timeout(1400);assert g.locator('.foto.ok').count()==1;g.locator('.marca').nth(1).click();g.wait_for_timeout(1400);cap('tareas',1)
    g.locator('.ver').first.click();g.locator('.paso').first.click();cap('tarea');g.click('#cierra');assert 'ok' not in g.locator('[data-t]').first.get_attribute('class')
    g.locator('[data-nt]').first.click();g.fill('[name=n]','Tarea nueva');g.click('#ft .lapiz');assert g.get_by_text('Tarea nueva').count()
    g.click('nav [data-v=cuaderno]');g.fill('#txt','Nota <script>alert(1)</script>\nsegunda línea');g.click('#apunta .lapiz');cap('cuaderno',1);assert g.locator('[data-n]').first.inner_text().count('<script>')==1
    g.locator('[data-n]').first.click();g.click('#at');g.click('#ft .lapiz');assert g.locator('body').get_attribute('data-v')=='tareas'
    g.reload();g.wait_for_selector('.copia');assert g.evaluate('document.documentElement.scrollWidth')<=390,'se sale por el lado'
    for a in(320,1280):
        g.set_viewport_size(dict(width=a,height=800))
        for v in('hoy','tareas','cuaderno'):g.click(f'nav [data-v={v}]');g.wait_for_timeout(100);assert g.evaluate('document.documentElement.scrollWidth')<=a,(a,v);a==1280 and cap('ancho-'+v)
    assert not er,er;print('Página: correcto')
