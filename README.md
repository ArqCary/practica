## Bitacora de practicas

Este repositorio es una bitacora de practicas para un perfil de full stack, encierra las lecciones y apuntes de estas mismas en todos sus archivos

| Módulo | Tema                            | Porcentage | Qué construyes al final                                                         |
| ------ | ------------------------------- | ---------- | ------------------------------------------------------------------------------- |
| 0      | Terminal y Git                  | 90%        | El repo de práctica y el repo nuevo de Postula, con tablero e historias         |
| 1      | JavaScript desde cero           | 0%         | Un analizador de vacantes por consola, en JavaScript                            |
| 2      | TypeScript y POO                | 0%         | El mismo analizador en TypeScript, y el modelo de dominio de Postula con clases |
| 3      | Bases de datos y SQL            | 0%         | La base de datos de Postula con datos de prueba y 20 consultas de negocio       |
| 4      | Backend: HTTP, Express y NestJS | 0%         | La API de Postula con base de datos                                             |
| 5      | Autenticación y seguridad       | 0%         | Registro, inicio de sesión y datos privados por usuario                         |
| 6      | Frontend: HTML, CSS y React     | 0%         | El frontend de Postula conectado a la API                                       |
| 7      | Pruebas y código limpio         | 0%         | Pruebas unitarias, de integración y un flujo completo                           |
| 8      | Linux, Docker, CI/CD y nube     | 0%         | Postula en línea, con despliegue automático                                     |
| 9      | IA aplicada                     | 0%         | Un analizador de vacantes con IA dentro de Postula                              |
| 10     | Arquitectura de software        | 0%         | Diagrama, caché, cola de trabajos y decisiones documentadas                     |
| 11     | Entrevistas y empleo            | 0%         | CV, perfiles y tres simulacros de entrevista aprobados                          |
| 12     | Puente a Java o C# (opcional)   | 0%         | Una parte de la API de Postula en el otro stack                                 |

# Listado de comandos — Módulo 0

## 0.1 Terminal

- `pwd` — Muestra en qué carpeta estás (ruta actual).
- `ls` — Lista lo que hay en la carpeta actual.
- `cd <nombre>` — Entra a la carpeta `<nombre>`.
- `cd ..` — Sube una carpeta hacia arriba.
- `cd ~` — Va a tu carpeta personal (usuario).
- `cd -` — Vuelve a la carpeta anterior en la que estabas.
- `cd .` — Hace referencia a la carpeta actual.

## 0.2 Crear, copiar, mover y borrar

- `mkdir <carpeta>` — Crea una carpeta.
- `mkdir -p <a/b/c>` — Crea una cadena de carpetas anidadas (`-p` por _parents_).
- `touch <archivo>` — Crea un archivo vacío.
- `cp <origen> <destino>` — Copia un archivo.
- `cp -r <origen> <destino>` — Copia una carpeta y todo su contenido (`-r` por _recursive_).
- `mv <origen> <destino>` — Mueve o renombra un archivo o carpeta.
- `rm <archivo>` — Borra un archivo de forma permanente (sin papelera).
- `rm -r <carpeta>` — Borra una carpeta y todo lo que contiene.

## 0.3 Ver, escribir y buscar texto

- `echo "<texto>"` — Imprime un texto en la terminal.
- `<comando> > <archivo>` — Envía la salida a un archivo y reemplaza lo que había.
- `<comando> >> <archivo>` — Agrega la salida al final del archivo sin borrar lo anterior.
- `cat <archivo>` — Muestra el contenido de un archivo.
- `grep "<palabra>" <archivo>` — Muestra las líneas que contienen `<palabra>` (`-i` ignora mayúsculas, `-n` muestra número de línea, `-w` palabra completa, `-c` cuenta líneas; se pueden combinar como `-in`).
- `<comando1> | <comando2>` — Envía la salida de un comando como entrada del siguiente (tubería).

## 0.5 Node y npm

- `node -v` / `npm -v` — Muestra la versión instalada de Node o npm.
- `node <archivo.js>` — Ejecuta un archivo de JavaScript.
- `npm init -y` — Crea `package.json` aceptando valores por defecto.
- `npm install <paquete>` — Instala un paquete y lo agrega a `dependencies`.
- `npm install -D <paquete>` — Instala un paquete de desarrollo y lo agrega a `devDependencies`.
- `npm install` — Instala todas las dependencias listadas en `package.json`.
- `npx <paquete>` — Ejecuta un paquete o herramienta sin tener que llamarla desde `node_modules/.bin` a mano.
- `npm run <script>` — Ejecuta un script definido en `package.json` (`npm start` y `npm test` funcionan sin `run`).

## 0.6 Git: las tres zonas

- `git init` — Inicializa un repositorio Git en la carpeta actual (crea `.git`).
- `git status` — Muestra el estado de los archivos en el directorio de trabajo y staging area.
- `git add <archivo>` — Pasa un archivo al staging area.
- `git add .` — Pasa todos los cambios de la carpeta actual al staging area.
- `git commit -m "<mensaje>"` — Guarda una foto (commit) con lo que está en staging area.

## 0.7 Historial y commits

- `git log` — Muestra el historial de commits (sal con `q`).
- `git log --oneline` — Muestra el historial resumido a una línea por commit.
- `git diff` — Muestra cambios no agregados a staging.
- `git diff --staged` — Muestra cambios que están en staging listos para commit.
- `git show` — Muestra los detalles del último commit.
- `git show <hash>` — Muestra los detalles de un commit específico.
- `git show --stat` — Muestra qué archivos cambiaron y cuántas líneas se modificaron.

## 0.8 Archivos ignorados

- `git status --ignored` — Muestra los archivos o carpetas ignorados por `.gitignore`.

## 0.9 Ramas

- `git branch` — Lista las ramas locales (la activa se marca con `*`).
- `git switch -c <rama>` — Crea una nueva rama y cambia a ella.
- `git switch <rama>` — Cambia a una rama existente.
- `git merge <rama>` — Fusiona los cambios de `<rama>` dentro de la rama actual.
- `git branch -d <rama>` — Borra una rama local que ya fue fusionada.
- `git log --oneline --graph --all` — Muestra un gráfico en texto de todas las ramas y commits.

## 0.10 Conflictos

- `grep -n "<<<<<<<" <archivo>` — Busca si quedaron marcas de conflicto sin resolver en un archivo.
- `git merge --abort` — Cancela una fusión en curso y vuelve al estado anterior.

## 0.11 Deshacer cambios

- `git restore <archivo>` — Descarta cambios locales en el archivo y vuelve al último commit.
- `git restore --staged <archivo>` — Saca el archivo de staging area manteniendo los cambios en el directorio de trabajo.
- `git commit --amend -m "<nuevo mensaje>"` — Reemplaza el último commit (útil para corregir su mensaje).
- `git commit --amend --no-edit` — Agrega cambios en staging al último commit conservando su mensaje.
- `git reset --soft HEAD~1` — Deshace el último commit manteniendo los cambios en staging area.
- `git reset HEAD~1` — Deshace el último commit (`--mixed`) dejando los cambios en el directorio de trabajo.
- `git reset --hard HEAD~1` — Deshace el último commit y elimina sus cambios.
- `git revert <hash>` — Crea un nuevo commit que revierte los cambios de `<hash>` (seguro para historial compartido).
- `git stash` — Guarda temporalmente cambios sin commit en una pila.
- `git stash pop` — Recupera y aplica los cambios guardados más recientes del stash.
- `git stash list` — Lista los cambios guardados en el stash.
- `git rm --cached <archivo>` — Deja de rastrear un archivo en Git sin borrarlo de tu disco (útil tras añadirlo a `.gitignore`).

## 0.12 Remotos (GitHub)

- `git remote add origin <URL>` — Vincula el repositorio local con el remoto `origin`.
- `git remote -v` — Muestra las URLs de los remotos configurados.
- `git push -u origin <rama>` — Sube la rama al remoto y guarda el upstream (`-u`).
- `git push` — Sube los commits de la rama actual a su remoto configurado.
- `git fetch` — Descarga cambios del remoto sin fusionarlos en tu rama actual.
- `git pull` — Descarga del remoto y fusiona (`fetch` + `merge`) en la rama actual.
- `git clone <URL>` — Clona un repositorio remoto en una nueva carpeta local.

## 0.13 Flujo con Pull Requests y limpieza

- `git fetch --prune` — Elimina referencias locales a ramas remotas que ya fueron borradas en el servidor.
- `git branch -a` — Lista ramas locales y remotas (`remotes/origin/...`).

# 1. Ir a la carpeta de trabajo y crear la estructura del proyecto

```
cd ~
mkdir -p proyectos/postula/src
cd proyectos/postula
```

# 2. Crear archivos base e ignorar node_modules y .env

```
touch .gitignore README.md src/index.js
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
cat .gitignore
```

# 3. Inicializar proyecto con Node/npm y agregar un script

```
npm init -y
echo 'console.log("Postula listo para arrancar");' > src/index.js
node src/index.js
npm run start
```

# 4. Iniciar Git y hacer el primer commit en main

```
git init
git status
git add .
git commit -m "chore: inicializa proyecto Postula y configuración base"
```

# 5. Crear una rama para trabajar una mejora y registrar cambios

```
git switch -c feat/estructura-inicial
echo "# Postula" > README.md
git status
git add README.md
git commit -m "docs: agrega título inicial en el README"
git log --oneline --graph --all
```

# 6. Volver a main y fusionar la rama

```
git switch main
git merge feat/estructura-inicial
git branch -d feat/estructura-inicial
git status --ignored
```

- GitHub: [ArqCary](https://github.com/ArqCary)
