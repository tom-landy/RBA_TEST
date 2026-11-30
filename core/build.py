#!/usr/bin/env python3
"""Inline core/src/*.css and *.js into a single standalone core/index.html."""
import pathlib
root = pathlib.Path(__file__).parent
src = root / 'src'
tpl = (src / 'template.html').read_text()
css = (src / 'styles.css').read_text()
order = ['areas_1_2.js', 'areas_3_6.js', 'areas_7_10.js', 'areas_11_13.js', 'calc.js', 'esp.js', 'exam.js', 'app.js']
js = '\n'.join((src / f).read_text() for f in order)
out = tpl.replace('/*STYLES*/', css).replace('/*SCRIPTS*/', js.replace('</script', '<\\/script'))
(root / 'index.html').write_text(out)
print('core/index.html', len(out) // 1024, 'KB')
