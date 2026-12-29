# Lección 0.1 Terminal

## Moverse

Comandos que permiten dar órdenes al computador desde la terminal:

- `pwd` dónde estoy
- `ls` qué hay
- `cd` moverme de lugar

## `cd` tiene algunos atajos:

- `<nombre>` se refiere al nombre del lugar al que quiero entrar
- `..` dice que quiero salir un lugar hacia arriba
- `~` este es para ir a la carpeta personal, es decir, a mi usuario
- `-` este es para ir al lugar donde estaba anteriormente, es decir, atrás
- `.` significa aquí, es el lugar donde estoy

## Rutas

- **Absoluta:** esta funciona desde el lugar donde esté y siempre empieza con `/` (es decir, desde la raíz).
- **Relativa:** esta no empieza desde la raíz y permite entrar a lo que está en el lugar en el que estoy parado, es decir, a lo que se ve con `ls`.

---

# Lección 0.2 Crear, copiar, mover y borrar

- `mkdir` crear directorio
- `mkdir -p` crear cadena de carpetas (`-p` viene de _parents_)
- `touch` crea un archivo vacío
- `cp` copia un archivo
- `cp -r` copia un directorio con todo lo que contiene (`-r` es con todo lo que tiene adentro)
- `mv` mueve o renombra
- `rm` borra un archivo (no tiene papelera)
- `rm -r` borra un directorio con lo que contiene

---

# Lección 0.3 Ver, escribir y buscar texto

- `echo` imprime un texto en pantalla
- `>` manda salida a un archivo y reemplaza todo lo que había
- `>>` este también pero agrega la salida al final sin borrar lo que había
- `cat` muestra lo que tiene el archivo
- `grep` muestra solo las líneas que contiene una palabra (`-i` ignora mayúsculas, `-n` muestra el número de cada línea y `-w` busca la palabra completa, viene de _word_; se pueden juntar: `-in`, `-c` sirve para que cuente, es decir que nos diga un número, cuenta las líneas en vez de mostrarlas)
- `|` lo que sale de un comando entra al siguiente (tubería)

---

# Lección 0.5 Node y npm

_(0.4 saltada, ya la conocemos: es VS Code)._

- `node -v` / `npm -v` muestra la versión
- `node archivo.js` ejecuta archivo de JavaScript
- `npm init -y` crea `package.json`, la ficha del proyecto (`-y` acepta todo por defecto)
- `npm install paquete` descarga un paquete y lo anota en `dependencies`
- `npm install -D paquete` igual, pero lo anota en `devDependencies` (solo sirve mientras desarrollas)
- `npm install` descarga todo lo que diga `package.json`
- `npx paquete` ejecuta un paquete instalado
- `npm run nombre` ejecuta un script de `package.json`

## Al instalar

| Se crea             | Para qué                                                                                   |
| :------------------ | :----------------------------------------------------------------------------------------- |
| `node_modules/`     | La carpeta donde quedan los paquetes descargados (pesa mucho, por eso nunca se sube a Git) |
| `package.json`      | Anota qué paquetes usa el proyecto                                                         |
| `package-lock.json` | Anota la versión exacta de cada uno para que en cualquier PC quede igual                   |

El `package.json` es la receta que dice qué necesita el proyecto; por ende, `node_modules/` se puede eliminar, ya que en la analogía son los ingredientes que se pueden volver a comprar con `npm install`.

Los scripts son atajos inventados y se ven así:

```json
"scripts": {
  "saludar": "node hola.js"
}
```

Este se ejecutaría con `npm run saludar`. De los scripts, solo dos no usan el `run`: `npm start` y `npm test`.

---

# Lección 0.6 Git: las tres zonas

git guarda fotos del proyecto mediante commits, es semejante a un punto de guardado en un videojuego que permite volver a ese punto en cualquier momento

## Zonas

| Zona                               | Qué es                                                        |
| :--------------------------------- | :------------------------------------------------------------ |
| Directorio de trabajo              | mis archivos locales                                          |
| Staging area (área de preparación) | Lo que elegí poner en la próxoma foto                         |
| Repositorio                        | Todas las fotos guardadas (viven en la carpeta oculta `.git`) |

Los cambios (fotos) pasan de una zona a otra por medio de dos comandos:
Directorio de trabajo --> `git add` --> Staging area --> `git commit` --> Repositorio

## Comandos

`git init` Convierte el directorio en un repositorio (crea `.git`)
`git status` Dice que cambió y en que zona está cada cosa (te muestra cada archivo en uno de los siguientes estados):

- `Untracked files` Archivo nuevo que git aún no sigue
- `Changes not staged for commit` Archivo que git sigue, modificado pero sin add
- `Changes to be committed` Está en staging, listo para la foto
- `nothing to commit, working tree clean` Todo está guardado

`git add archivo` Pasa un archivo al staging.
`git add .` Pasa todo lo que cambió en esta carpeta.
`git commit -m "mensaje"` Toma la foto de lo que hay en staging y le da una descripción.

---

## Lección 0.7 Ver el historial y escribir buenos commits

`git log` Todas las fotos con código, autor, fecha y mensaje (puede abrir visor, la terminal queda atrapada y se sale con la tecla q)
`git log --oneline` Lo mismo pero una foto por línea
`git diff` Lo que cambie pero aún no pasa a la zona staging
`git diff --staged` lo que está en el staging listo para la foto
`git show` Que cambió en la última foto
`git show 8519c46` Que cambió en esa foto en específico
`git show --stat` Solo qué archivos cambiaron y cuántas líneas

`HEAD` es la foto donde estoy parado, `HEAD~1` la anterior, `HEAD~2` la de antes

## Conventional commits

`feat` Agrega algo nuevo que el usuario puede usar
`fix` Corrige un error
`docs` Solo documentación
`style` Formato, no cambia lo que hace el código
`refactor` Reorganiza el código sin cambiar lo que hace
`test` Agrega o corrige pruebas
`chore` Mantenimiento: instala paquetes, configura herramientas ...

Los mensajes se escriben en imperativo: agrega, corrige, elimina ...

---

# Lección 0.8 Qué no se sube: .gitignore y .gitattributes

Hay archivos que nuca deberían subirse al repo, ya sea porque guardan secretos como `.env` o porque no es necesario subirlos como `node_modules`, para esto se usa el `.gitignore` poniendo en cada linea los archivos o directorios que no deben subirse. Este mismo si se sube al repo para que quien trabaje en el sepa que no debe subir. `git status --ignored`, muestra que se está ignorando

Ahora, .gitattributes no fue muy explicado pero una de las cosas para las que sirve es para arreglar el mensaje de error que da la terminal `LF will be repllaced by CRLF`, básicamente un error por la diferente configuración de salto de línea de los sistemas operativos

---

# Lección 0.9 Ramas

Básicamente existe una rama principal la cual es main en nuestro caso, de esa rama se hacen copias, esas copias avanzan más pero no modifican la principal hasta que se fusione, eso son las ramas

`git branch` Lista las ramas, la que tiene \* es en donde estoy
`git switch -c nombre` Crea una rama y se pasa a ella
`git switch nombre` Se pasa a una rama que ya existe
`git merge nombre` Trae a la rama en la que estás los cambios de la rama nombre
`git branch -d nombre` Borra una rama que ya se juntó
`git logg --oneline --graph --all` Dibuja todas las ramas y sus fotos

## Formas de juntar ramas:

**Fast-forward**: se usa cuando main no tuvo fotos nuevas mientras trabajaba en la otra rama es decir se quedó quieta, y lo que hace git es mover main hacia adelante, esto no crea fotos nuevas
**Merge commit**: Es cuando las dos ramas, main y la nueva si tuvieron fotos nuevas, lo que hace git es crear una foto nueva que une las dos líneas, esto abre el editor para poner su mensaje

## Reglas de oro

- Lo que no tenga commit viaja conmigo por ende la regla es **antes de cambiar de rama** `git status` debe decir `wonking tree clean` para no generar confusiones
- Para juntar x en main, primero se para en main y luego se usa `git merge x`

---

# Lección 0.10 Conflictos

Git combina los cambios solo pero un conflicto se efectúa cuando en dos ramas que se están juntando se tocaron las mimas líneas de un mismo archivo, no es que sea un error grave, solo es cuestion de tomar la desición de lo que se debe quedar, en el archivo git lo marca así:

`<<<<<<< HEAD` Empieza la version de la rama en la que estoy parado\
`Color favorito: verde`\
`=======` Separa las dos versiones\
`Color favorito: rojo` Termina la version de la rama que estoy juntando\
`>>>>>>> rama-rojo`

## Como se resuelve:

1.  Se abre el archivo y se deja la versiojn que se quiere, una, otra o uan convinación
2.  Se deben borrar las líneas macrcadas, es decir donde empieza, la separación y donde termina, para tener en cuenta vs code ayuda poniendo estás opciones encima: accept current, accept incoming o accept both, esta última conserva las dos versiones
3.  Es buno comprobar que no haya quedado nada con `grep -n"<<<<<<<" archivo` esto no debería mostrar nada
4.  Luego `git add` y `git commit` sin mensaje porque el mensaje ya viene escrito, solo se guarda y se cierra la pestaña
5.  En caso de enredo `git merge --abort` cancela el merge y deja todo como estába

**Los conflictos solo suceden siempre y cuando un commit después de la creación de la rama toca la misma línea, es decir si el cambio de esa línea se hizo antes de que esa rama existiera, no hay problema pero si esa línea se cambia en main y la rama también la cambio ahí es cuando se crea el conflicto**

---

# Lección 0.11 Deshacer cambios

Como equivocarse es inebitable, git tiene varias maneras de remediar los errores que podamos tener, estas son algunas de ellas:

`git restore archivo` Si modificaste un archivo y quieres dejarlo como en la última foto, mis cambios se pierden
`git restore --steged archivo` Esto es en el caso de haber hecho add de algo que no quería poner en staging, aquí los archivos vuelven al directorio de trabajo
`git commit --amend -m "nuevo mensaje"` En caso de que el último commit tenga el mensaje errado, se remplaza el último commit
`git add archivo` luego `git commit --amend --no-edit` En caso de que al último commit le haya faltado un archivo, se agrega al último commit con el mismo mensaje
`git reset soft HEAD~1` En caso de querer deshacer el último commit pero dejando los cambios en el staging area
`git reset HEAD~1` Este es el modo por defecto que sería _mixed_ y se usa en caso de querer deshacer el último commit y dejar los cambios pero sin add, es decir quedan en el directorio de trabajo
`git reset --hard HEAD~1` Este si borra el último commit y sus cambios y los elimina del todo, es decir se pierden
`git revert código` En caso de que el commit ya se haya subido y se quiera deshacer, lo que hace es crear una foto nueva que hace lo contrario, este no rompe el historial del repo
`git stash` luego `git stash pop` En caso de necesitar guardar cambios a medias para hacer algo en otra rama por ejemplo, estos se guardan en una caja y luego vuelven con `pop`, también con `list` se puede ver el listado de lo que etsá en stash
`git rm --cached archivo` En caso de que un archivo ya tenga commit y lo queramos poner en gitignore, claro siempre y cuando después lo pongamos en `.gitignore`

Tanto `--amend` como `reset` son delicados porque reescriben el historial y es conveniente usarlos solo cuando no se ha subido nada a la nube aún, para lo que ya se subió es mejor usar revert ya que no mueve el hitorial

---

# Lección 0.12 Subir y bajar cambios

EL repo tiene dos instancias, la local y la online la local vieve en mis archivos locales y la online, tambnien conocida como remota y dicha por costumbre origin vive en GitHub, estos son algunos comandos para mover de un lado a otro:

`git remote add origin URL` Conecta el repo local con el origin
`git remote -v` Muestra a que remoto estoy conectado
`git push -u origin main` Sube las fotos de main. La `-u` hace que git recuerde el destino
`git push` Sube las fotos siempr ey cuando ya haya usado `-u`
`git fetch` Descarga lo nuevo del remoto, pero no toca mis archivos
`git pull` Descarga y de una vez junta lo nuevo en mi rama, es `fetch` + `merge`
`git clone URL` Descarga el repo completo de GitHub en una carpeta nueva

origin/main es la foto que mi computador tiene diciendo como está main en GitHub. esta solo se actualiza cuando hago `fetch` o `pull`. Por esto `git status` puede decir "up to date" aunque en GitHub haya cambios nuevos, compara con la última vez que preguntó, no con ahora

---

# Lección 0.13 Pull request y main protegida

En una empresa los cambios no se suben directamente a main, en realidad cada cambio se hace en su propia rama y estas ramás se piden mergearon por una especie de permiso por medio de las pull request las cuales las debe revisar una persona que comenta, o jusnta si todo está bien, esto se ve así:

rama nueva -> commits -> push -> abrir PR -> revisión -> merge en GitHub -> en mi PC: switch main + pull + borrar la rama

Para que nadie se salte este flujo hay una herramienta de GitHub llamada roleset que impide que se hagan push directos a esta rama, esto funciona en las gratuitas si el repo es público, de lo contrario no

## Un buen PR tiene:

- Título con conventional commits: docs: agrega apuntes de la lección 0.12
- Descripción con tres partes qué cambia, porqué y cómo revisarlo

Después de mergear un pr, la rama se limpia así en local y en el repo

`git switch main` y `git pull` Trae a main el merge que se hixo en GitHub
`git branch -d rama` elimina la rama del pc
`git fetch --prune` Borra las referencias a ramas que ya no existen en GitHub
`git branch -a` Lista todas las ramas, incluídas las de GitHub (remotes/origin/...)

---

# Lección 0.14 Issues, historias de usuario, tablero y README

Esta lección se enfoca en como se organiza el trabajo, esto nos ayuda a saber que hay que hacer y más si trabajamos en equipo, esto se hace por medio de:

## Issue

Esta es una tarjeta en GitHub la cual corresponde a una tarea, una idea o un error, está compuesta de un número (#1, #2, ...), etiquetas (labels) y una descripción. Si en la descripción de un PR escribo Closes #1, el issue se cierra cuando se junta el PR

## Historias de Usuario

Son la forma de escribir una funcionalidad desde el punto de vista de quien la usa y esta debe contestar las preguntas Como[quién], quiero[qué], para[para qué]. Estas siempre deben ir acompañadas de criteriosa de aceptación los cuales son condiciones que se deben aprobar para saber si la hitoria está terminada; las hu se ven así:

Como persona buscando empleo, quiero registrar una vacante a la que me postulé, para no perder de vista a qué empresas apliqué

Criterios de aceptación:

- Puedo guardar el cargo, la empresa, el enlace y la fecha
- Si falta el cargo o la empresa, no me deja guardar y me dice qué falta
- La vacante aparece de primera en mi lista

Un criterio como "que funcione" no sirve porque no se puede comprobar

## GitHub Projects

Esta es una herramienta que nos permite organizar nuestro trabajo, la que nos interesa en este caso es el tablero kanban que nos permite avanzar tareas (Issues) entre estados como Todo, In progress y Done

## README

Este es la portada de un proyecto, es lo primero que ve alguien que visita nuestro repo y se escribe en markdown, estos son algunos estilos de este:

- `# Título` y `## Subtítulo` Son títulos de diferente tamaño
- `- elemento` Lista con viñetas
- ``Código dentro de una línea
- Tres comillas invertidas antes y después Un bloque de código
- `[texto](https://enlace)`Un enlace
- `- [ ] tarea`Una casilla para marcar
- `| A | B |`y debajo`| --- | --- |` Una tabla

---

# Lección 1.1 Ejecutar JavaScript y leer errore

JavaScript es el lenguaje que vamos a usar en todo el curso tanto en el frontend como en el backend, el encargado de ejecutarlo en nuestro pc es Node. Las instrucciones se ponen en un archivo con la extension .js y Node las ejecuta de arriba hacia abajo una por una

## Mostrar algo en la terminal

`console.log("Hola");` Imprime un texto (va entre comillas)
`console.log(2027)` Inprime un número (va sin comillas)
`console.log("Año:", 2027)` Varios valores separados por coma, los junta con un espacio
`console.log()` Línea en blanco

## Comentarios para personas

`//` comentario de una línea
`/**/` comentario de dos líneas

Los comentarios son ignorados por Node

## Leer un error

Node cuando hay un error se detiene y lo muestra y de esta manera se leer:
`R:\...\errores.js:3` <- archivo y número de línea
`consol.log("hola");` <- la línea con el problema
`^` <- donde está exactamente
`ReferenceError: consol is not defined` <- tipo de error y mensaje

## Tipos de error:

SyntaxError Algo está mal escrito: falta una comilla, un paréntesis...
ReferenceError Usaste un nombre que no existe

---

# Lección 1.5 Textos 2: buscar, limpiar, cortar y reemplazar

`includes("x")` El texto contiene x?
`startsWith("x")` El texto empieza con x?
`endsWith("x")` El texto termina con x?
`trim()` Quita los espacios del inicio y el final
`split("x")` Parte el texto en pedazos cada vez que encuentra x (devuelve un arreglo)
`slice(inicio, fin)` Corta un pedazo, desde inicio hasta **antes** de fin (`"Carlos".slice(0, 3)` devolvería "Car", y si usamos números negativos, este cuenta desde el final, por ejemplo `"Calos".slice(-2)` nos devolvería "os"). Si no le damos el fin, este cortará hasta el final del texto
`replace("a", "b")` Cambia la primera a por b
`replaceAll("a", "b")` Cambia todas

Para tener en cuenta todos distinguen mayúsculas por ende se suelen usar junto a toLowerCase(), por otro lado `trim` es clave en formularios ya que la gente suele poner espacios en los inputs si darse cuenta, y por último tener presente que se pueden encadenar métodos por ejemplo `busqueda.trim().toLowerCase()` primero limpia espacios y luego pone todo en minusculas
