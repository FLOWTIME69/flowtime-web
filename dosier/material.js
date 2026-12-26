/* MATERIAL DEL DOSIER
   Cada hueco tiene un archivo provisional en la carpeta m/ y un nombre propio en la carpeta TU MATERIAL/.
   Si en TU MATERIAL/ hay un archivo con ese nombre (.mp4, .mov H.264, .jpg o .png), se usa ese. Si no, el provisional.
   Cada línea: 'hueco': [provisional, nombre en TU MATERIAL, qué plano es, encuadre del tuyo (opcional, p. ej. '50% 20%')] */
window.HUECOS = {
  'r-1':        ['r-1.mp4',        '02-reel-1',         'Ventana de arriba a la izquierda. Tres o cuatro planos montados.'],
  'r-2':        ['r-2.mp4',        '02-reel-2',         'Ventana de arriba a la derecha.'],
  'r-3':        ['r-3.mp4',        '02-reel-3',         'Ventana de abajo a la izquierda (la más ancha).'],
  'r-4':        ['r-4.mp4',        '02-reel-4',         'Ventana de abajo a la derecha (casi cuadrada: sujeto centrado).'],
  'j-varios':   ['j-varios.mp4',   '03-popitas-pequeno', 'El recuadro del principio: Ernesto Sevilla con las Popitas. Proporción 4:3.'],
  'j-cine':     ['j-cine.mp4',     '03-popitas-grande',  'Lo que se ve al abrirse a pantalla completa. Que empiece en la explosión.'],
  'jp-tasados': ['jp-tasados.mp4', '04-johnny',          'Johnny Precios: árbol, robot, seiscientos, cocinero y Johnny, en un solo montaje. Con el tuyo no salen las etiquetas.'],
  'dt-caso':    ['dt-caso.mp4',    '04b-detective',      'Detective Synergym a pantalla completa. Empieza en el plano general del interrogatorio.', '50% 50%'],
  'c-jardin':   ['c-jardin.mp4',   '05-jardin',          'Octavio en su jardín, plano general. Es la imagen del principio, partida en tres franjas.'],
  'c-perrito':  ['c-perrito.mp4',  '05-octavio-1',       'Octavio en la barbacoa. Se ve en una franja vertical: sujeto centrado.'],
  'c-padel':    ['c-padel.mp4',    '05-octavio-2',      'Octavio en la pista de pádel.'],
  'c-mopa':     ['c-mopa.mp4',     '05-octavio-3',      'Octavio con la mopa y los rayos.'],
  'c-despues':  ['c-despues.mp4',  '05-octavio-4',      'Octavio en el jardín, de cuerpo entero.'],
  'c-octavius': ['c-octavius.mp4', '05-premio',         'El premio: Gates of Octavius.'],
  't-bota':     ['t-abre.mp4',     '06-bota',           'La bota morada: se abre desde un taco hasta la bota entera y se queda girando.'],
  't-alfaro':   ['t-alfaro.mp4',   '06-pablo-alfaro',   'Primer plano de Pablo Alfaro, lo más cerrado que haya.', '50% 30%'],
  't-flota':    ['t-flota.mp4',    '06-bota-bucle',      'La bota ya entera, flotando. Bucle de seis segundos que empieza en el último fotograma de 06-bota.'],
  't-golpe':    ['t-golpe.mp4',    '06-segada',          'La segada al maniquí. El golpe, en el segundo 0,73: ahí llega la ventana y saltan las letras. Después, cámara lenta.'],
  'cp-revista': ['cp-revista.mp4', '07-pantomima',       'Confecciones Pantomima, sin subtítulos. Proporción 3:2.'],
  'equipo':     ['equipo.jpg',     '08-primos',         'La foto de los dos con las ovejas, apaisada y con cielo arriba para el título.', '50% 100%'],
  'k-1':        ['k-ernesto.mp4',     '09-casting-1',      'Ernesto Sevilla.', '50% 20%'],
  'k-2':        ['k-segura.mp4',      '09-casting-2',      'Santiago Segura.', '50% 20%'],
  'k-3':        ['k-wyoming.mp4',     '09-casting-3',      'El Gran Wyoming.', '50% 20%'],
  'k-4':        ['k-panto.mp4',       '09-casting-4',      'Pantomima Full.', '50% 20%'],
  'k-5':        ['k-victoria.mp4',    '09-casting-5',      'Victoria Martín.', '50% 20%'],
  'k-6':        ['k-lofer.mp4',       '09-casting-6',      'Antón Lofer.', '50% 20%'],
  'k-7':        ['k-juicy.mp4',       '09-casting-7',      'Juicy Allan.', '50% 20%'],
  'k-8':        ['k-monjas.mp4',      '09-casting-8',      'Venga Monjas.', '50% 20%'],
  'k-9':        ['k-pringada.mp4',    '09-casting-9',      'Soy una Pringada.', '50% 20%'],
  'top-plano':  ['top-plano.jpg',  '11-top-coche',       'El plano general, con el coche encima del otro. Vale una foto o un vídeo.'],
  'top-cae':    ['tc-cae.mp4',     '11-caida',          'El coche cae encima del otro y se queda en el plano general. Suena una vez y se para.', '50% 50%'],
  'tc-video':   ['tc-popurri.mp4', '12-top-coche',       'El vídeo grande de arriba: popurrí rápido de las escenas más vistosas de Top Coche.'],
  'rodaje':     ['rodaje.mp4',     '12-rodaje',         'Rodaje en el volumen LED: ocho escenas seguidas, con el equipo y las pantallas a la vista.'],
  'tc-real':    ['tc-real.mp4',    '12-real',            'Imagen real: los dos actores delante del holograma, sin que se vea.', '50% 30%'],
  'tc-holo':    ['tc-holo.mp4',    '12-holograma',       'Primer plano del holograma.', '50% 40%'],
  'ap-rotulo':  ['ap-rotulo.mp4',  '13-aprenderas',      'El arranque del videoclip con su rótulo. Proporción 4:3.'],
  'ap-rompen':  ['ap-rompen.mp4',  '14-rompen',          'Ventana grande de arriba: ellas rompen el decorado. Muy apaisada, 2,4:1.', '50% 50%'],
  'ap-sets':    ['ap-sets.mp4',    '14-decorados',       'Abajo en el centro: los decorados de tela enteros. Proporción 4:3.', '50% 50%'],
  'ap-making-1':['ap-making-1.jpg','14-making-1',        'Foto del rodaje, abajo a la izquierda: el campo de tela en pleno rodaje.', '62% 25%'],
  'ap-making-2':['ap-making-2.jpg','14-making-2',        'Foto del rodaje, abajo a la derecha: los muñecos y quien los mueve.', '60% 40%'],
  /* piezas completas: se ven dentro del dosier. Vacías: el enlace sale fuera hasta que haya archivo */
  'pz-jumpers':    ['videos/jumpers.mp4',    '03-pieza', 'Pieza completa de Jumpers, con sonido y sin subtítulos.'],
  'pz-johnny':     ['videos/johnny.mp4',     '04-pieza', 'Pieza completa de Johnny Precios, con sonido y sin subtítulos.'],
  'pz-detective':  ['videos/detective.mp4',  '04b-pieza', 'Detective Synergym: el interrogatorio a la máquina, con sonido y sin subtítulos.'],
  'pz-casino':     ['videos/casino.mp4',     '05-pieza', 'Pieza completa de Casino, con sonido.'],
  'pz-tacos':      ['videos/tacos.mp4',      '06-pieza', 'Pieza completa de La bota de tacos, con sonido.'],
  'pz-pantomima':  ['videos/pantomima.mp4',  '07-pieza', 'Pieza completa de Confecciones Pantomima, con sonido y sin subtítulos.'],
  'pz-topcoche':   ['videos/topcoche.mp4',   '11-pieza', 'Extracto de Top Coche: del holograma al disparo, con sonido y sin subtítulos.'],
  'pz-aprenderas': ['videos/aprenderas.mp4', '13-pieza', 'Extracto de Aprenderás, con sonido.'],
  'cine':       ['cine.mp4',       '15-ovejas',         'Las ovejas en la sala. No hace falta cambiarlo.'],
};
/* CASTING, página 9. Para quitar o añadir a alguien, borra o copia una línea.
   [hueco, nombre, dónde salió, x de los ojos con la franja estrecha, x con la franja abierta, y de los ojos, tamaño, proporción del vídeo, ancho al abrirse].
   Los seis últimos solo valen para el provisional. */
window.CASTING = [
  ['k-1', 'Ernesto Sevilla', 'Jumpers × Popitas', 0.5, 0.5, 0.3, 1.75, 1.778, 1],
  ['k-2', 'Santiago Segura', 'Trailettos. Choque', 0.515, 0.48, 0.33, 1.15, 2.387, 1],
  ['k-3', 'El Gran Wyoming', 'Trailettos. Presidance', 0.435, 0.44, 0.42, 1.0, 2.067, 1],
  ['k-4', 'Pantomima Full', 'Confecciones Pantomima', 0.46, 0.45, 0.4, 1.0, 1.778, 1],
  ['k-5', 'Victoria Martín', 'Malas personas', 0.54, 0.54, 0.215, 1.3, 1.778, 1],
  ['k-6', 'Antón Lofer', 'Trailettos. Choque', 0.525, 0.53, 0.44, 1.0, 2.387, 1],
  ['k-7', 'Juicy Allan', 'Synergym', 0.515, 0.515, 0.205, 1.45, 1.778, 1],
  ['k-8', 'Venga Monjas', 'Trailettos. Concesionario Confesionario', 0.36, 0.505, 0.36, 1.0, 2.387, 1.55],
  ['k-9', 'Soy una Pringada', 'Se tiene que morir mucha gente', 0.48, 0.48, 0.42, 1.05, 1.778, 1]
];
window.ESTRENOS = [['afilador','El afilador'],['caldito','Caldito'],['confesionario','Concesionario Confesionario'],['grumiers','The Grumiers'],['presidance','Presidance'],['sword','Sword Police'],['croquetas','Las croquetas de mi madre'],['indeciser','Indeciser'],['papa','Papá por un día'],['topcoche','Top Coche'],['temporada2','Trailettos. Temporada 2']];
