(() => {
  QuizBank.register({
    id: 'daw',
    name: QuizBank.textTranslation(`Despliegue de aplicaciones web`, `Desplegament d'aplicacions web`),
    units: [

      /* ══════════════ Ud1 · CONTROL DE VERSIONES ══════════════ */
      {
        id: 'ud1', name: QuizBank.textTranslation(`Ud1 · Control de versiones`, `Ud1 · Control de versions`),
        topics: [
          { id: 't1_2', name: QuizBank.textTranslation(`1.2 Sistemas de control de versiones`, `1.2 Sistemes de control de versions`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué caracteriza a un sistema de control de versiones distribuido?`, `Què caracteritza un sistema de control de versions distribuït?`), [
              QuizBank.textTranslation(`Hay un único repositorio central del que es responsable un solo usuario`, `Hi ha un únic repositori central del qual és responsable un sol usuari`),
              QuizBank.textTranslation(`Cada usuario tiene su propio repositorio y pueden intercambiar y mezclar revisiones entre ellos`, `Cada usuari té el seu propi repositori i poden intercanviar i barrejar revisions entre ells`),
              QuizBank.textTranslation(`Los cambios se guardan solo en local y no se comparten con nadie`, `Els canvis es guarden només en local i no es comparteixen amb ningú`),
              QuizBank.textTranslation(`Es obligatorio estar conectado para guardar cambios`, `És obligatori estar connectat per a guardar canvis`)], [1]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cuáles son ejemplos de sistemas de control de versiones centralizados?`, `Quins són exemples de sistemes de control de versions centralitzats?`),
              [`CVS`, `Apache Subversion`, `Git`, `Mercurial`], [0, 1]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué ventajas tienen los sistemas distribuidos?`, `Quins avantatges tenen els sistemes distribuïts?`), [
              QuizBank.textTranslation(`No hace falta conexión para guardar cambios`, `No cal connexió per a guardar canvis`),
              QuizBank.textTranslation(`Se puede seguir trabajando si el repositorio remoto no está accesible`, `Es pot continuar treballant si el repositori remot no està accessible`),
              QuizBank.textTranslation(`Toda decisión importante necesita la aprobación de un único responsable`, `Tota decisió important necessita l'aprovació d'un únic responsable`),
              QuizBank.textTranslation(`Se necesitan menos recursos en el repositorio remoto`, `Calen menys recursos al repositori remot`)], [0, 1, 3])
          ]},

          { id: 't1_3', name: QuizBank.textTranslation(`1.3 Introducción a git`, `1.3 Introducció a git`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cómo modela Git sus datos?`, `Com modela Git les seues dades?`), [
              QuizBank.textTranslation(`Como una lista de cambios en cada archivo`, `Com una llista de canvis en cada arxiu`),
              QuizBank.textTranslation(`Como un conjunto de instantáneas de un mini sistema de archivos`, `Com un conjunt d'instantànies d'un mini sistema d'arxius`),
              QuizBank.textTranslation(`Como un único archivo comprimido`, `Com un únic arxiu comprimit`),
              QuizBank.textTranslation(`Como una base de datos relacional`, `Com una base de dades relacional`)], [1]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cuáles son los tres estados principales de un archivo en Git?`, `Quins són els tres estats principals d'un arxiu en Git?`), [
              QuizBank.textTranslation(`Confirmado (committed)`, `Confirmat (committed)`), QuizBank.textTranslation(`Modificado (modified)`, `Modificat (modified)`),
              QuizBank.textTranslation(`Preparado (staged)`, `Preparat (staged)`), QuizBank.textTranslation(`Publicado (published)`, `Publicat (published)`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué flujo de trabajo se usa en proyectos con cientos de colaboradores, como el kernel de Linux?`, `Quin flux de treball s'usa en projectes amb centenars de col·laboradors, com el nucli de Linux?`), [
              QuizBank.textTranslation(`Dictador y tenientes`, `Dictador i tinents`), QuizBank.textTranslation(`Centralizado`, `Centralitzat`),
              QuizBank.textTranslation(`Gestor de integraciones`, `Gestor d'integracions`), `Peer-to-peer`], [0])
          ]},

          { id: 't1_4', name: QuizBank.textTranslation(`1.4 Instalación y configuración de Git`, `1.4 Instal·lació i configuració de Git`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando muestra la versión de Git instalada?`, `Quina ordre mostra la versió de Git instal·lada?`),
              [`git --version`, `git config --version`, `git status --version`, `git init --version`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué órdenes forman parte de la configuración inicial recomendada de Git?`, `Quines ordres formen part de la configuració inicial recomanada de Git?`), [
              `git config --global user.name "John Doe"`, `git config --global user.email johndoe@example.com`,
              `git config --global push.default simple`, `git commit --amend`], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando instala Git en una distribución basada en Debian, según los apuntes?`, `Quina ordre instal·la Git en una distribució basada en Debian, segons els apunts?`),
              [`apt-get install git-all`, `yum install git-core`, `brew install git`, `git install --debian`], [0],
              QuizBank.textTranslation(`yum es para Fedora y brew para MacOS.`, `yum és per a Fedora i brew per a MacOS.`))
          ]},

          { id: 't1_5', name: QuizBank.textTranslation(`1.5 Uso básico de Git`, `1.5 Ús bàsic de Git`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden crea un nuevo repositorio en el directorio actual?`, `Quina ordre crea un nou repositori al directori actual?`),
              [`git init`, `git start`, `git new`, `git create`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden pasa un archivo modificado del Working Directory a la Staging Area?`, `Quina ordre passa un arxiu modificat del Working Directory a la Staging Area?`),
              [`git add`, `git commit`, `git status`, `git log`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cuáles son las secciones principales de un repositorio git?`, `Quines són les seccions principals d'un repositori git?`),
              [`Workspace`, `Staging area`, `Local repository`, `Remote repository`, `Docker registry`], [0, 1, 2, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué afirmaciones sobre .gitignore son correctas?`, `Quines afirmacions sobre .gitignore són correctes?`), [
              QuizBank.textTranslation(`*.o ignora todos los archivos con extensión .o en todos los directorios`, `*.o ignora tots els arxius amb extensió .o en tots els directoris`),
              QuizBank.textTranslation(`!dir1/info.txt excluye ese archivo del ignore de dir1/`, `!dir1/info.txt exclou eixe arxiu de l'ignore de dir1/`),
              QuizBank.textTranslation(`dir2/*.txt ignora los archivos txt que hay en dir2`, `dir2/*.txt ignora els arxius txt que hi ha a dir2`),
              QuizBank.textTranslation(`Una línea que empieza por # fuerza la inclusión del archivo`, `Una línia que comença per # força la inclusió de l'arxiu`)], [0, 1, 2],
              QuizBank.textTranslation(`Una línea que empieza por # es un comentario.`, `Una línia que comença per # és un comentari.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando muestra el historial con un commit por línea?`, `Quina ordre mostra l'historial amb un commit per línia?`),
              [`git log --oneline`, `git log --all-lines`, `git history`, `git show --short`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden crea una etiqueta v1 sobre el commit actual?`, `Quina ordre crea una etiqueta v1 sobre el commit actual?`),
              [`git tag v1`, `git label v1`, `git tag -d v1`, `git checkout v1`], [0])
          ]},

          { id: 't1_6', name: QuizBank.textTranslation(`1.6 Uso avanzado de Git`, `1.6 Ús avançat de Git`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`Has modificado hola.php pero aún no lo has añadido a staging. ¿Qué orden descarta esos cambios?`, `Has modificat hola.php però encara no l'has afegit a staging. Quina ordre descarta eixos canvis?`),
              [`git restore hola.php`, `git restore --staged hola.php`, `git revert HEAD`, `git commit --amend`], [0],
              QuizBank.textTranslation(`git restore --staged solo saca el archivo de la Staging Area; no descarta los cambios del Working Directory.`, `git restore --staged només trau l'arxiu de la Staging Area; no descarta els canvis del Working Directory.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace git revert HEAD?`, `Què fa git revert HEAD?`), [
              QuizBank.textTranslation(`Crea un nuevo commit que deshace los cambios del último commit`, `Crea un nou commit que desfà els canvis de l'últim commit`),
              QuizBank.textTranslation(`Elimina el último commit sin dejar rastro en el historial`, `Elimina l'últim commit sense deixar rastre a l'historial`),
              QuizBank.textTranslation(`Mueve HEAD al primer commit del repositorio`, `Mou HEAD al primer commit del repositori`),
              QuizBank.textTranslation(`Modifica el mensaje del último commit`, `Modifica el missatge de l'últim commit`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden permite modificar el último commit, por ejemplo para añadir un cambio olvidado?`, `Quina ordre permet modificar l'últim commit, per exemple per a afegir un canvi oblidat?`),
              [`git commit --amend`, `git revert --amend`, `git restore --amend`, `git commit --new`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué advertencias hacen los apuntes sobre estos comandos?`, `Quines advertències fan els apunts sobre aquestes ordres?`), [
              QuizBank.textTranslation(`git reset es delicado, sobre todo en repositorios compartidos`, `git reset és delicat, sobretot en repositoris compartits`),
              QuizBank.textTranslation(`Nunca hay que modificar un commit ya sincronizado con otro repositorio`, `Mai no s'ha de modificar un commit ja sincronitzat amb un altre repositori`),
              QuizBank.textTranslation(`git revert borra los commits del historial`, `git revert esborra els commits de l'historial`),
              QuizBank.textTranslation(`git mv solo funciona dentro del mismo directorio`, `git mv només funciona dins del mateix directori`)], [0, 1]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden mueve un archivo a otro directorio dejando el cambio ya preparado en staging?`, `Quina ordre mou un arxiu a un altre directori deixant el canvi ja preparat en staging?`),
              [`git mv`, `git move`, `git rename --stage`, `git cp`], [0])
          ]},

          { id: 't1_7', name: QuizBank.textTranslation(`1.7 Ramas`, `1.7 Branques`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden crea una rama y cambia a ella en un solo paso?`, `Quina ordre crea una branca i canvia a ella en un sol pas?`),
              [`git checkout -b hola`, `git branch hola`, `git checkout hola`, `git merge hola`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden incorpora a la rama actual los cambios de otra rama?`, `Quina ordre incorpora a la branca actual els canvis d'una altra branca?`),
              [`git merge nombrerama`, `git fork nombrerama`, `git clone nombrerama`, `git tag nombrerama`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué indican las marcas <<<<<<< HEAD, ======= y >>>>>>> dentro de un archivo?`, `Què indiquen les marques <<<<<<< HEAD, ======= i >>>>>>> dins d'un arxiu?`), [
              QuizBank.textTranslation(`Un conflicto de fusión: el código de la rama actual y el de la rama que se fusiona`, `Un conflicte de fusió: el codi de la branca actual i el de la branca que es fusiona`),
              QuizBank.textTranslation(`Que el archivo está ignorado por .gitignore`, `Que l'arxiu està ignorat per .gitignore`),
              QuizBank.textTranslation(`Que el archivo ha sido borrado`, `Que l'arxiu ha sigut esborrat`),
              QuizBank.textTranslation(`Que el archivo está en la Staging Area`, `Que l'arxiu està a la Staging Area`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué afirmaciones sobre git rebase son correctas?`, `Quines afirmacions sobre git rebase són correctes?`), [
              QuizBank.textTranslation(`Reaplica los cambios de la rama sobre el último commit de otra, dejando un historial lineal`, `Reaplica els canvis de la branca sobre l'últim commit d'una altra, deixant un historial lineal`),
              QuizBank.textTranslation(`Modifica el orden o la historia de creación de los cambios`, `Modifica l'ordre o la història de creació dels canvis`),
              QuizBank.textTranslation(`Es recomendable usarlo en ramas compartidas`, `És recomanable usar-lo en branques compartides`),
              QuizBank.textTranslation(`Si hay conflictos, se resuelven y se continúa con git rebase --continue`, `Si hi ha conflictes, es resolen i es continua amb git rebase --continue`)], [0, 1, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Para qué sirve --no-ff en git merge?`, `Per a què serveix --no-ff en git merge?`), [
              QuizBank.textTranslation(`Para dejar constancia de la fusión evitando el fast-forward`, `Per a deixar constància de la fusió evitant el fast-forward`),
              QuizBank.textTranslation(`Para forzar la resolución automática de conflictos`, `Per a forçar la resolució automàtica de conflictes`),
              QuizBank.textTranslation(`Para borrar la rama tras fusionarla`, `Per a esborrar la branca després de fusionar-la`),
              QuizBank.textTranslation(`Para impedir que se creen conflictos`, `Per a impedir que es creen conflictes`)], [0])
          ]},

          { id: 't1_8', name: QuizBank.textTranslation(`1.8 Github`, `1.8 GitHub`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando genera un par de claves SSH para identificarte en GitHub?`, `Quina ordre genera un parell de claus SSH per a identificar-te a GitHub?`),
              [`ssh-keygen -t rsa -C "Cuenta GitHub"`, `git keygen --ssh`, `git config --global ssh.key`, `ssh-copy-id github.com`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace git fetch?`, `Què fa git fetch?`), [
              QuizBank.textTranslation(`Trae la información de los cambios del remoto, pero no los incorpora a tu directorio de trabajo`, `Porta la informació dels canvis del remot, però no els incorpora al teu directori de treball`),
              QuizBank.textTranslation(`Envía tus commits al repositorio remoto`, `Envia els teus commits al repositori remot`),
              QuizBank.textTranslation(`Clona un repositorio en un nuevo directorio`, `Clona un repositori en un nou directori`),
              QuizBank.textTranslation(`Descarta los cambios locales sin confirmar`, `Descarta els canvis locals sense confirmar`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué efecto tiene el parámetro -u en git push -u origin main?`, `Quin efecte té el paràmetre -u en git push -u origin main?`), [
              QuizBank.textTranslation(`Vincula la rama local con la remota para no tener que indicar los parámetros en los siguientes push`, `Vincula la branca local amb la remota per a no haver d'indicar els paràmetres en els següents push`),
              QuizBank.textTranslation(`Fuerza el envío aunque haya conflictos`, `Força l'enviament encara que hi haja conflictes`),
              QuizBank.textTranslation(`Actualiza la rama local desde el remoto`, `Actualitza la branca local des del remot`),
              QuizBank.textTranslation(`Deshace el último push`, `Desfà l'últim push`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Tienes cambios sin confirmar y quieres sincronizar con el remoto. ¿Qué órdenes forman la solución con stash?`, `Tens canvis sense confirmar i vols sincronitzar amb el remot. Quines ordres formen la solució amb stash?`),
              [`git stash save`, `git pull`, `git stash pop`, `git reset --hard`], [0, 1, 2],
              QuizBank.textTranslation(`También puedes hacerlo de una vez con git pull --autostash.`, `També pots fer-ho d'una vegada amb git pull --autostash.`))
          ]},

          { id: 't1_9', name: QuizBank.textTranslation(`1.9 Flujo de trabajo en GitHub`, `1.9 Flux de treball a GitHub`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué texto en la descripción de un Pull Request cierra automáticamente la issue 1 al hacer el merge?`, `Quin text en la descripció d'un Pull Request tanca automàticament la issue 1 en fer el merge?`),
              [`Closes #1`, `Merge #1`, `Delete issue 1`, `Close-after-merge 1`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué es un Pull Request (PR)?`, `Què és un Pull Request (PR)?`), [
              QuizBank.textTranslation(`Una solicitud para fusionar los cambios de una rama en otra, normalmente la principal`, `Una sol·licitud per a fusionar els canvis d'una branca en una altra, normalment la principal`),
              QuizBank.textTranslation(`Un comando para descargar el repositorio remoto`, `Una ordre per a descarregar el repositori remot`),
              QuizBank.textTranslation(`Una etiqueta que marca una versión estable`, `Una etiqueta que marca una versió estable`),
              QuizBank.textTranslation(`Un archivo de configuración de GitHub`, `Un arxiu de configuració de GitHub`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué opciones ofrece GitHub para cerrar un Pull Request?`, `Quines opcions ofereix GitHub per a tancar un Pull Request?`), [
              QuizBank.textTranslation(`Crear un merge commit`, `Crear un merge commit`), QuizBank.textTranslation(`Rebase y merge`, `Rebase i merge`),
              QuizBank.textTranslation(`Squash y merge`, `Squash i merge`), QuizBank.textTranslation(`Fast-forward sin commit de fusión`, `Fast-forward sense commit de fusió`)], [0, 1, 2],
              QuizBank.textTranslation(`GitHub siempre desactiva el fast-forward.`, `GitHub sempre desactiva el fast-forward.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace «squash and merge»?`, `Què fa «squash and merge»?`), [
              QuizBank.textTranslation(`Crea un solo commit con los cambios de todos los commits de la rama`, `Crea un sol commit amb els canvis de tots els commits de la branca`),
              QuizBank.textTranslation(`Aplica cada commit de la rama por separado en main`, `Aplica cada commit de la branca per separat a main`),
              QuizBank.textTranslation(`Borra la rama sin incorporar sus cambios`, `Esborra la branca sense incorporar els seus canvis`),
              QuizBank.textTranslation(`Reescribe el historial de main desde el primer commit`, `Reescriu l'historial de main des del primer commit`)], [0])
          ]}
        ]
      },

      /* ══════════════ Ud2 · CONTENEDORES ══════════════ */
      {
        id: 'ud2', name: QuizBank.textTranslation(`Ud2 · Contenedores`, `Ud2 · Contenidors`),
        topics: [
          { id: 't2_1', name: QuizBank.textTranslation(`1 Introducción`, `1 Introducció`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué es un hipervisor?`, `Què és un hipervisor?`), [
              QuizBank.textTranslation(`Software que permite crear y ejecutar máquinas virtuales sobre un mismo hardware`, `Programari que permet crear i executar màquines virtuals sobre un mateix maquinari`),
              QuizBank.textTranslation(`Un gestor de imágenes de Docker`, `Un gestor d'imatges de Docker`),
              QuizBank.textTranslation(`Un servidor web de alto rendimiento`, `Un servidor web d'alt rendiment`),
              QuizBank.textTranslation(`Un sistema de control de versiones`, `Un sistema de control de versions`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿En qué tecnología de contenedores se centra la unidad?`, `En quina tecnologia de contenidors es centra la unitat?`), [
              QuizBank.textTranslation(`Docker sobre contenedores Linux`, `Docker sobre contenidors Linux`),
              QuizBank.textTranslation(`Contenedores de Windows Server Core`, `Contenidors de Windows Server Core`),
              QuizBank.textTranslation(`Máquinas virtuales de proceso (JVM)`, `Màquines virtuals de procés (JVM)`), `Solaris Zones`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué ventajas se atribuyen a los contenedores frente a las máquinas virtuales?`, `Quins avantatges s'atribueixen als contenidors enfront de les màquines virtuals?`), [
              QuizBank.textTranslation(`Son más ligeros porque comparten el kernel del anfitrión`, `Són més lleugers perquè comparteixen el nucli de l'amfitrió`),
              QuizBank.textTranslation(`Arrancan rápidamente`, `Arrenquen ràpidament`),
              QuizBank.textTranslation(`Cada contenedor incluye un sistema operativo completo con su propio kernel`, `Cada contenidor inclou un sistema operatiu complet amb el seu propi nucli`),
              QuizBank.textTranslation(`Facilitan la portabilidad de las aplicaciones entre entornos`, `Faciliten la portabilitat de les aplicacions entre entorns`)], [0, 1, 3])
          ]},

          { id: 't2_2', name: QuizBank.textTranslation(`2 Instalación`, `2 Instal·lació`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué edición de Docker se estudia en el curso?`, `Quina edició de Docker s'estudia en el curs?`),
              [`Docker CE (Community Edition)`, `Docker EE (Enterprise Edition)`, `Docker Desktop Business`, `Docker Hub Pro`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando comprueba que Docker funciona ejecutando un contenedor de ejemplo?`, `Quina ordre comprova que Docker funciona executant un contenidor d'exemple?`),
              [`sudo docker run hello-world`, `sudo docker test`, `sudo docker ps --check`, `sudo docker hello`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando permite a tu usuario administrar Docker sin usar sudo?`, `Quina ordre permet al teu usuari administrar Docker sense usar sudo?`),
              [`sudo usermod -aG docker $USER`, `sudo docker --no-root`, `sudo chmod 777 /usr/bin/docker`, `sudo apt install docker-nosudo`], [0],
              QuizBank.textTranslation(`Después hay que cerrar y volver a abrir la sesión.`, `Després cal tancar i tornar a obrir la sessió.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`Al ejecutar docker run hello-world por primera vez, ¿qué ocurre?`, `En executar docker run hello-world per primera vegada, què passa?`), [
              QuizBank.textTranslation(`El cliente contacta con el daemon de Docker`, `El client contacta amb el daemon de Docker`),
              QuizBank.textTranslation(`Si la imagen no está en local, se descarga del registro público`, `Si la imatge no està en local, es descarrega del registre públic`),
              QuizBank.textTranslation(`Se crea y ejecuta un contenedor a partir de la imagen`, `Es crea i executa un contenidor a partir de la imatge`),
              QuizBank.textTranslation(`Se instala automáticamente Docker Compose`, `S'instal·la automàticament Docker Compose`)], [0, 1, 2])
          ]},

          { id: 't2_3', name: QuizBank.textTranslation(`3 Principales acciones con Docker`, `3 Principals accions amb Docker`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`En docker exec -d ubuntu_pruebas touch /tmp/prueba, ¿qué efecto tiene el parámetro -d?`, `A docker exec -d ubuntu_pruebas touch /tmp/prueba, quin efecte té el paràmetre -d?`), [
              QuizBank.textTranslation(`Ejecuta el comando en segundo plano (background)`, `Executa l'ordre en segon pla (background)`),
              QuizBank.textTranslation(`Borra el contenedor al terminar`, `Esborra el contenidor en acabar`),
              QuizBank.textTranslation(`Abre una terminal interactiva`, `Obri un terminal interactiu`),
              QuizBank.textTranslation(`Muestra los logs del contenedor`, `Mostra els logs del contenidor`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando abre una shell bash en el contenedor en ejecución ubuntu_pruebas?`, `Quina ordre obri una shell bash al contenidor en execució ubuntu_pruebas?`),
              [`docker exec -it ubuntu_pruebas bash`, `docker run -it ubuntu_pruebas`, `docker logs -it ubuntu_pruebas`, `docker cp ubuntu_pruebas bash`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando enlaza la salida estándar de un contenedor en ejecución con tu terminal?`, `Quina ordre enllaça l'eixida estàndard d'un contenidor en execució amb el teu terminal?`),
              [`docker attach`, `docker exec`, `docker cp`, `docker inspect`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comandos sirven para interactuar con un contenedor en ejecución?`, `Quines ordres serveixen per a interactuar amb un contenidor en execució?`),
              [`docker exec`, `docker cp`, `docker logs`, `docker build`], [0, 1, 2])
          ]},

          { id: 't2_4', name: QuizBank.textTranslation(`4 Imágenes`, `4 Imatges`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué es una imagen de Docker?`, `Què és una imatge de Docker?`), [
              QuizBank.textTranslation(`Una plantilla de solo lectura a partir de la cual se inician los contenedores`, `Una plantilla de només lectura a partir de la qual s'inicien els contenidors`),
              QuizBank.textTranslation(`Un contenedor que se está ejecutando`, `Un contenidor que s'està executant`),
              QuizBank.textTranslation(`Un volumen para guardar datos`, `Un volum per a guardar dades`),
              QuizBank.textTranslation(`Una captura de pantalla del servidor`, `Una captura de pantalla del servidor`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué instrucción de un Dockerfile copia un archivo del anfitrión al sistema de archivos de la imagen?`, `Quina instrucció d'un Dockerfile copia un arxiu de l'amfitrió al sistema d'arxius de la imatge?`),
              [`ADD`, `EXPOSE`, `RUN`, `FROM`], [0], QuizBank.textTranslation(`Ejemplo de los apuntes: ADD ./start.sh /start.sh`, `Exemple dels apunts: ADD ./start.sh /start.sh`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando lanza la imagen alpineapache enlazando el puerto 8080 del anfitrión con el 80 del contenedor?`, `Quina ordre llança la imatge alpineapache enllaçant el port 8080 de l'amfitrió amb el 80 del contenidor?`),
              [`docker run -d -p 8080:80 alpineapache`, `docker run -d -p 80:8080 alpineapache`, `docker run -d -P 8080 alpineapache`, `docker run -d --expose 8080:80 alpineapache`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Trabajas en una máquina virtual de AWS y lanzas el contenedor en el puerto 8080. ¿Qué debes hacer para acceder desde tu navegador?`, `Treballes en una màquina virtual d'AWS i llances el contenidor al port 8080. Què has de fer per a accedir des del teu navegador?`), [
              QuizBank.textTranslation(`Abrir el puerto 8080 en el grupo de seguridad y usar la IP pública en lugar de localhost`, `Obrir el port 8080 al grup de seguretat i usar la IP pública en lloc de localhost`),
              QuizBank.textTranslation(`Nada: localhost funciona siempre`, `Res: localhost funciona sempre`),
              QuizBank.textTranslation(`Reinstalar Docker`, `Reinstal·lar Docker`),
              QuizBank.textTranslation(`Cambiar el puerto a 22`, `Canviar el port a 22`)], [0])
          ]},

          { id: 't2_5', name: QuizBank.textTranslation(`5 Volúmenes`, `5 Volums`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué maneras ofrece Docker de almacenar datos de un contenedor?`, `Quines maneres ofereix Docker d'emmagatzemar dades d'un contenidor?`), [
              QuizBank.textTranslation(`Volúmenes`, `Volums`), QuizBank.textTranslation(`Montar un directorio de la máquina anfitrión`, `Muntar un directori de la màquina amfitriona`),
              QuizBank.textTranslation(`La memoria del sistema (se pierde al reiniciar)`, `La memòria del sistema (es perd en reiniciar)`),
              QuizBank.textTranslation(`Guardarlos siempre en la imagen`, `Guardar-los sempre a la imatge`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando crea un volumen llamado wordpress-db?`, `Quina ordre crea un volum anomenat wordpress-db?`),
              [`docker volume create wordpress-db`, `docker create volume wordpress-db`, `docker volume new wordpress-db`, `docker mkvolume wordpress-db`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué ocurre con los datos de un volumen cuando se borra el contenedor que lo usaba?`, `Què passa amb les dades d'un volum quan s'esborra el contenidor que l'usava?`), [
              QuizBank.textTranslation(`Se conservan: solo se pierden si se borra explícitamente el volumen`, `Es conserven: només es perden si s'esborra explícitament el volum`),
              QuizBank.textTranslation(`Se borran siempre junto con el contenedor`, `S'esborren sempre junt amb el contenidor`),
              QuizBank.textTranslation(`Se mueven a la imagen`, `Es mouen a la imatge`),
              QuizBank.textTranslation(`Se copian automáticamente al anfitrión`, `Es copien automàticament a l'amfitrió`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Según los apuntes, ¿qué conviene usar para guardar los datos de una base de datos?`, `Segons els apunts, què convé usar per a guardar les dades d'una base de dades?`), [
              QuizBank.textTranslation(`Un volumen`, `Un volum`), QuizBank.textTranslation(`Un directorio montado del anfitrión`, `Un directori muntat de l'amfitrió`),
              QuizBank.textTranslation(`La memoria del sistema`, `La memòria del sistema`), QuizBank.textTranslation(`docker cp`, `docker cp`)], [0],
              QuizBank.textTranslation(`El directorio montado se reserva para el código fuente, que debe ser accesible desde el entorno de desarrollo.`, `El directori muntat es reserva per al codi font, que ha de ser accessible des de l'entorn de desenvolupament.`))
          ]},

          { id: 't2_6', name: QuizBank.textTranslation(`6 Integrar contenedores y volúmenes`, `6 Integrar contenidors i volums`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace --mount source=vol-wordpress-db,target=/var/lib/mysql?`, `Què fa --mount source=vol-wordpress-db,target=/var/lib/mysql?`), [
              QuizBank.textTranslation(`Enlaza el volumen con el directorio donde MariaDB guarda sus datos`, `Enllaça el volum amb el directori on MariaDB guarda les seues dades`),
              QuizBank.textTranslation(`Copia la base de datos al anfitrión una sola vez`, `Copia la base de dades a l'amfitrió una sola vegada`),
              QuizBank.textTranslation(`Crea una red entre dos contenedores`, `Crea una xarxa entre dos contenidors`),
              QuizBank.textTranslation(`Descarga la imagen de MariaDB`, `Descarrega la imatge de MariaDB`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace -p 8080:80 en docker run?`, `Què fa -p 8080:80 en docker run?`), [
              QuizBank.textTranslation(`Enlaza el puerto 8080 del anfitrión con el puerto 80 del contenedor`, `Enllaça el port 8080 de l'amfitrió amb el port 80 del contenidor`),
              QuizBank.textTranslation(`Enlaza el puerto 80 del anfitrión con el 8080 del contenedor`, `Enllaça el port 80 de l'amfitrió amb el 8080 del contenidor`),
              QuizBank.textTranslation(`Limita el contenedor a 8080 procesos`, `Limita el contenidor a 8080 processos`),
              QuizBank.textTranslation(`Expone el puerto 8080 solo a otros contenedores`, `Exposa el port 8080 només a altres contenidors`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué parámetro vincula un contenedor con otro usando un alias?`, `Quin paràmetre vincula un contenidor amb un altre usant un àlies?`),
              [`--link`, `--mount`, `--restart`, `--name`], [0],
              QuizBank.textTranslation(`Está desaconsejado desde Docker 1.13 en favor de las redes.`, `Està desaconsellat des de Docker 1.13 a favor de les xarxes.`))
          ]},

          { id: 't2_7', name: QuizBank.textTranslation(`7 Docker Compose`, `7 Docker Compose`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿En qué fichero se define una aplicación multicontenedor con Docker Compose?`, `En quin fitxer es defineix una aplicació multicontenidor amb Docker Compose?`),
              [`docker-compose.yml`, `Dockerfile`, `compose.json`, `docker.conf`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué secciones tiene un fichero de Compose?`, `Quines seccions té un fitxer de Compose?`),
              [`services`, `volumes`, `networks`, `images`], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Según la actualización de noviembre de 2025, ¿cuál es la forma actual de arrancar los servicios en segundo plano?`, `Segons l'actualització de novembre de 2025, quina és la forma actual d'arrancar els serveis en segon pla?`),
              [`docker compose up -d`, `docker-compose up -d`, `docker compose launch`, `docker-compose build -d`], [0],
              QuizBank.textTranslation(`El formato con guion (docker-compose) está en desuso.`, `El format amb guió (docker-compose) està en desús.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué borra docker-compose down -v?`, `Què esborra docker-compose down -v?`), [
              QuizBank.textTranslation(`Los contenedores y también los volúmenes`, `Els contenidors i també els volums`),
              QuizBank.textTranslation(`Solo los contenedores`, `Només els contenidors`),
              QuizBank.textTranslation(`Solo los volúmenes`, `Només els volums`),
              QuizBank.textTranslation(`Las imágenes descargadas`, `Les imatges descarregades`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿A qué parámetro de Compose equivale -e de docker run?`, `A quin paràmetre de Compose equival -e de docker run?`),
              [`environment`, `ports`, `volumes`, `depends_on`], [0])
          ]},

          { id: 't2_9', name: QuizBank.textTranslation(`9 Trucos`, `9 Trucs`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué es Portainer?`, `Què és Portainer?`), [
              QuizBank.textTranslation(`Un gestor de contenedores e imágenes con interfaz web`, `Un gestor de contenidors i imatges amb interfície web`),
              QuizBank.textTranslation(`Un registro público de imágenes`, `Un registre públic d'imatges`),
              QuizBank.textTranslation(`Un sistema de control de versiones`, `Un sistema de control de versions`),
              QuizBank.textTranslation(`Un servidor de bases de datos`, `Un servidor de bases de dades`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando borra los objetos de Docker que no están en uso?`, `Quina ordre esborra els objectes de Docker que no estan en ús?`),
              [`docker system prune`, `docker rm --all`, `docker clean`, `docker volume prune --images`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cuál es la imagen base más ligera de la lista de los apuntes?`, `Quina és la imatge base més lleugera de la llista dels apunts?`),
              [`busybox`, `alpine`, `debian`, `ubuntu`], [0], QuizBank.textTranslation(`busybox (1,16 MB) frente a alpine (4,4 MB).`, `busybox (1,16 MB) enfront d'alpine (4,4 MB).`))
          ]}
        ]
      },

      /* ══════════════ Ud3 · SERVIDORES WEB ══════════════ */
      {
        id: 'ud3', name: QuizBank.textTranslation(`Ud3 · Servidores web`, `Ud3 · Servidors web`),
        topics: [
          { id: 't3_1', name: QuizBank.textTranslation(`3.1 Implantación de arquitecturas web`, `3.1 Implantació d'arquitectures web`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`En el modelo cliente-servidor, ¿quién suele iniciar la comunicación?`, `En el model client-servidor, qui sol iniciar la comunicació?`), [
              QuizBank.textTranslation(`El cliente`, `El client`), QuizBank.textTranslation(`El servidor`, `El servidor`),
              QuizBank.textTranslation(`El balanceador de carga`, `El balancejador de càrrega`), QuizBank.textTranslation(`El servidor de base de datos`, `El servidor de base de dades`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué componentes forman la plataforma LAMP?`, `Quins components formen la plataforma LAMP?`),
              [`Linux`, `Apache`, `MySQL`, `PHP`, `Nginx`], [0, 1, 2, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué plataforma está basada en tecnologías de Microsoft (Windows, IIS, SQL Server, ASP.NET)?`, `Quina plataforma està basada en tecnologies de Microsoft (Windows, IIS, SQL Server, ASP.NET)?`),
              [`WISA`, `LAMP`, `LNMP`, `XAMPP`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`En un modelo multinivel (N-tier), ¿cómo se ejecuta cada nivel?`, `En un model multinivell (N-tier), com s'executa cada nivell?`), [
              QuizBank.textTranslation(`En un hardware diferente al del resto de niveles`, `En un maquinari diferent del de la resta de nivells`),
              QuizBank.textTranslation(`Siempre en la misma computadora`, `Sempre en el mateix ordinador`),
              QuizBank.textTranslation(`Dentro del navegador del cliente`, `Dins del navegador del client`),
              QuizBank.textTranslation(`En el mismo proceso que la base de datos`, `En el mateix procés que la base de dades`)], [0],
              QuizBank.textTranslation(`En el modelo multicapa (N-layer), varias capas pueden ejecutarse en la misma máquina.`, `En el model multicapa (N-layer), diverses capes poden executar-se en la mateixa màquina.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`En la arquitectura MVC, ¿qué elemento contiene los datos y las reglas de negocio?`, `En l'arquitectura MVC, quin element conté les dades i les regles de negoci?`), [
              QuizBank.textTranslation(`El Modelo`, `El Model`), QuizBank.textTranslation(`La Vista`, `La Vista`), QuizBank.textTranslation(`El Controlador`, `El Controlador`), QuizBank.textTranslation(`El Descriptor de despliegue`, `El Descriptor de desplegament`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cómo se llama la escalabilidad que consiste en aumentar el número de nodos y balancear la carga entre ellos?`, `Com es diu l'escalabilitat que consisteix a augmentar el nombre de nodes i balancejar la càrrega entre ells?`), [
              QuizBank.textTranslation(`Escalabilidad horizontal`, `Escalabilitat horitzontal`), QuizBank.textTranslation(`Escalabilidad vertical`, `Escalabilitat vertical`),
              QuizBank.textTranslation(`Escalabilidad lineal`, `Escalabilitat lineal`), QuizBank.textTranslation(`Escalabilidad estática`, `Escalabilitat estàtica`)], [0])
          ]},

          { id: 't3_2', name: QuizBank.textTranslation(`3.2 Arquitectura web. Implantación y administración de servidores web`, `3.2 Arquitectura web. Implantació i administració de servidors web`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué se dice que el consumo de recursos de un servidor web tiene forma de «diente de sierra»?`, `Per què es diu que el consum de recursos d'un servidor web té forma de «dent de serra»?`), [
              QuizBank.textTranslation(`Porque puede pasar de un consumo muy bajo a una avalancha puntual de peticiones`, `Perquè pot passar d'un consum molt baix a una allau puntual de peticions`),
              QuizBank.textTranslation(`Porque siempre consume la misma cantidad de memoria`, `Perquè sempre consumeix la mateixa quantitat de memòria`),
              QuizBank.textTranslation(`Porque solo funciona por las noches`, `Perquè només funciona a les nits`),
              QuizBank.textTranslation(`Porque depende del sistema operativo`, `Perquè depén del sistema operatiu`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué contenidos consumen más recursos en un servidor web?`, `Quins continguts consumeixen més recursos en un servidor web?`), [
              QuizBank.textTranslation(`Los dinámicos y los servidos con cifrado HTTPS`, `Els dinàmics i els servits amb xifratge HTTPS`),
              QuizBank.textTranslation(`Las páginas HTML estáticas sin cifrar`, `Les pàgines HTML estàtiques sense xifrar`),
              QuizBank.textTranslation(`Los archivos CSS pequeños`, `Els arxius CSS xicotets`),
              QuizBank.textTranslation(`Todos consumen exactamente lo mismo`, `Tots consumeixen exactament el mateix`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué funciones adicionales ofrecen muchos servidores web además de servir contenido?`, `Quines funcions addicionals ofereixen molts servidors web a més de servir contingut?`), [
              QuizBank.textTranslation(`Cifrado de la comunicación vía HTTPS`, `Xifratge de la comunicació via HTTPS`),
              QuizBank.textTranslation(`Autenticación HTTP para áreas concretas`, `Autenticació HTTP per a àrees concretes`),
              QuizBank.textTranslation(`Redirección de peticiones (Rewrite Engine)`, `Redirecció de peticions (Rewrite Engine)`),
              QuizBank.textTranslation(`Caché de documentos dinámicos`, `Caché de documents dinàmics`),
              QuizBank.textTranslation(`Compilar el código fuente de la aplicación`, `Compilar el codi font de l'aplicació`)], [0, 1, 2, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿En qué protocolos de red se basa HTTP (y su variante HTTPS) para la transmisión?`, `En quins protocols de xarxa es basa HTTP (i la seua variant HTTPS) per a la transmissió?`),
              [`IP y TCP`, `IPX y SPX`, `FTP y SMTP`, `ARP y ICMP`], [0])
          ]},

          { id: 't3_3', name: QuizBank.textTranslation(`3.3 Los protocolos HTTP y HTTPS`, `3.3 Els protocols HTTP i HTTPS`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cuál es el puerto por defecto de HTTP?`, `Quin és el port per defecte d'HTTP?`), [`80`, `21`, `22`, `443`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué métodos recoge el estándar HTTP/1.0?`, `Quins mètodes arreplega l'estàndard HTTP/1.0?`),
              [`GET`, `HEAD`, `POST`, `PUT`, `DELETE`], [0, 1, 2], QuizBank.textTranslation(`PUT, DELETE, OPTIONS, TRACE y CONNECT llegan con HTTP/1.1.`, `PUT, DELETE, OPTIONS, TRACE i CONNECT arriben amb HTTP/1.1.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué grupo de códigos de estado indica un error generado en el servidor?`, `Quin grup de codis d'estat indica un error generat al servidor?`), [
              QuizBank.textTranslation(`5xx`, `5xx`), QuizBank.textTranslation(`4xx`, `4xx`), QuizBank.textTranslation(`3xx`, `3xx`), QuizBank.textTranslation(`2xx`, `2xx`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué cabecera de HTTP/1.1 permitió alojar varios dominios en la misma dirección IP?`, `Quina capçalera d'HTTP/1.1 va permetre allotjar diversos dominis en la mateixa adreça IP?`),
              [`Host`, `Accept`, `User-Agent`, `Content-Type`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Sobre qué protocolo de transporte funciona HTTP/3?`, `Sobre quin protocol de transport funciona HTTP/3?`), [
              QuizBank.textTranslation(`QUIC, que se apoya en UDP`, `QUIC, que es basa en UDP`), QuizBank.textTranslation(`TCP, igual que las versiones anteriores`, `TCP, igual que les versions anteriors`),
              QuizBank.textTranslation(`FTP`, `FTP`), QuizBank.textTranslation(`SMTP`, `SMTP`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué protocolo de cifrado emplea hoy HTTPS?`, `Quin protocol de xifratge empra hui HTTPS?`),
              [`TLS`, `SSL`, `SSH`, `IPsec`], [0], QuizBank.textTranslation(`SSL está obsoleto y fue sustituido por TLS.`, `SSL està obsolet i va ser substituït per TLS.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cuál es un identificador de tipo MIME válido para una página web HTML?`, `Quin és un identificador de tipus MIME vàlid per a una pàgina web HTML?`),
              [`text/html`, `html/text`, `page/html`, `text.html`], [0], QuizBank.textTranslation(`El formato es tipo/subtipo.`, `El format és tipus/subtipus.`))
          ]},

          { id: 't3_4', name: QuizBank.textTranslation(`3.4 Servidores web: Nginx vs Apache`, `3.4 Servidors web: Nginx vs Apache`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué problema busca resolver con más eficiencia Nginx?`, `Quin problema busca resoldre amb més eficiència Nginx?`), [
              QuizBank.textTranslation(`El problema C10K: atender muchísimas conexiones simultáneas`, `El problema C10K: atendre moltíssimes connexions simultànies`),
              QuizBank.textTranslation(`La compilación de código PHP`, `La compilació de codi PHP`),
              QuizBank.textTranslation(`El control de versiones`, `El control de versions`),
              QuizBank.textTranslation(`La gestión de bases de datos`, `La gestió de bases de dades`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué razones se dan para usar Nginx?`, `Quines raons es donen per a usar Nginx?`), [
              QuizBank.textTranslation(`Es ligero y reduce el consumo de RAM`, `És lleuger i reduïx el consum de RAM`),
              QuizBank.textTranslation(`Puede usarse como caché`, `Pot usar-se com a caché`),
              QuizBank.textTranslation(`Puede funcionar como balanceador de carga`, `Pot funcionar com a balancejador de càrrega`),
              QuizBank.textTranslation(`Solo funciona en Windows`, `Només funciona en Windows`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cómo pueden combinarse Nginx y Apache en una misma instalación?`, `Com poden combinar-se Nginx i Apache en una mateixa instal·lació?`), [
              QuizBank.textTranslation(`Nginx sirve el contenido estático y Apache el dinámico`, `Nginx servix el contingut estàtic i Apache el dinàmic`),
              QuizBank.textTranslation(`No pueden coexistir`, `No poden coexistir`),
              QuizBank.textTranslation(`Apache sirve estático y Nginx compila PHP`, `Apache servix l'estàtic i Nginx compila PHP`),
              QuizBank.textTranslation(`Solo pueden usarse juntos en Windows`, `Només poden usar-se junts en Windows`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué porcentaje de uso suman aproximadamente Apache y Nginx entre los servidores web?`, `Quin percentatge d'ús sumen aproximadament Apache i Nginx entre els servidors web?`), [
              QuizBank.textTranslation(`Más del 85 %`, `Més del 85 %`), QuizBank.textTranslation(`Alrededor del 40 %`, `Al voltant del 40 %`),
              QuizBank.textTranslation(`Menos del 10 %`, `Menys del 10 %`), QuizBank.textTranslation(`Exactamente el 100 %`, `Exactament el 100 %`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué servidor suele ser más eficiente para servir contenido estático y actuar como proxy inverso?`, `Quin servidor sol ser més eficient per a servir contingut estàtic i actuar com a proxy invers?`), [
              QuizBank.textTranslation(`Nginx`, `Nginx`), QuizBank.textTranslation(`Apache`, `Apache`),
              QuizBank.textTranslation(`MySQL`, `MySQL`), QuizBank.textTranslation(`IIS`, `IIS`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué problema estaba resolviendo Nginx cuando se popularizó como solución web?`, `Quin problema estava resolent Nginx quan es va popularitzar com a solució web?`), [
              QuizBank.textTranslation(`El problema C10K de atender muchas conexiones simultáneas`, `El problema C10K d'atendre moltes connexions simultànies`),
              QuizBank.textTranslation(`La gestión de bases de datos relacionales`, `La gestió de bases de dades relacionals`),
              QuizBank.textTranslation(`La compilación de programas Java`, `La compilació de programes Java`),
              QuizBank.textTranslation(`La resolución de nombres DNS`, `La resolució de noms DNS`)], [0])
          ]},

          { id: 't3_5', name: QuizBank.textTranslation(`3.5 Servicios web y balanceo`, `3.5 Serveis web i balanceig`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué función cumple un balanceador de carga en una arquitectura web?`, `Quina funció compleix un balancejador de càrrega en una arquitectura web?`), [
              QuizBank.textTranslation(`Distribuir la carga entre varios servidores para mejorar disponibilidad y rendimiento`, `Distribuir la càrrega entre diversos servidors per a millorar la disponibilitat i el rendiment`),
              QuizBank.textTranslation(`Guardar todas las peticiones para luego procesarlas en el cliente`, `Guardar totes les peticions per a després processar-les al client`),
              QuizBank.textTranslation(`Compilar el código PHP del servidor`, `Compilar el codi PHP del servidor`),
              QuizBank.textTranslation(`Sustituir completamente al servidor de base de datos`, `Substituir completament el servidor de base de dades`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué es un proxy inverso?`, `Què és un proxy invers?`), [
              QuizBank.textTranslation(`Un servidor que recibe peticiones del exterior y las reenvía a la infraestructura interna`, `Un servidor que rep peticions de l'exterior i les reenviï a la infraestructura interna`),
              QuizBank.textTranslation(`Un navegador que oculta la IP del cliente`, `Un navegador que amaga la IP del client`),
              QuizBank.textTranslation(`Un servidor de correo`, `Un servidor de correu`),
              QuizBank.textTranslation(`Un sistema de archivos compartido`, `Un sistema de fitxers compartit`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué ventaja aporta la alta disponibilidad en un servicio web?`, `Quina avantatge aporta l'alta disponibilitat en un servei web?`), [
              QuizBank.textTranslation(`Que el servicio siga funcionando aunque falle uno o varios nodos`, `Que el servei continue funcionant encara que falle un o diversos nodes`),
              QuizBank.textTranslation(`Que el servicio se ejecute más lento`, `Que el servei s'executi més lent`),
              QuizBank.textTranslation(`Que el cliente deje de hacer peticiones`, `Que el client deixe de fer peticions`),
              QuizBank.textTranslation(`Que el servidor deje de aceptar conexiones HTTPS`, `Que el servidor deixe d'acceptar connexions HTTPS`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué es la escalabilidad vertical?`, `Què és l'escalabilitat vertical?`), [
              QuizBank.textTranslation(`Aumentar la potencia del hardware de un mismo servidor`, `Augmentar la potència del maquinari d'un mateix servidor`),
              QuizBank.textTranslation(`Añadir más servidores y repartir la carga`, `Afegir més servidors i repartir la càrrega`),
              QuizBank.textTranslation(`Cambiar la zona horaria del sistema`, `Canviar la zona horària del sistema`),
              QuizBank.textTranslation(`Reducir los recursos del servidor`, `Reducir els recursos del servidor`)], [0])
          ]},

          { id: 't3_6', name: QuizBank.textTranslation(`3.6 Administración de Apache 2`, `3.6 Administració d'Apache 2`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`En Debian o Ubuntu, ¿qué afirmación describe correctamente la relación entre sites-available y sites-enabled?`, `En Debian o Ubuntu, quina afirmació descriu correctament la relació entre sites-available i sites-enabled?`), [
              QuizBank.textTranslation(`sites-available contiene las configuraciones y sites-enabled enlaces a las que están activas`, `sites-available conté les configuracions i sites-enabled enllaços a les que estan actives`),
              QuizBank.textTranslation(`Apache solo lee los ficheros de sites-available`, `Apache només llig els fitxers de sites-available`),
              QuizBank.textTranslation(`sites-enabled almacena los registros de acceso`, `sites-enabled emmagatzema els registres d'accés`),
              QuizBank.textTranslation(`Ambos directorios deben contener copias idénticas`, `Els dos directoris han de contindre còpies idèntiques`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué orden comprueba la sintaxis de la configuración de Apache antes de aplicarla?`, `Quina ordre comprova la sintaxi de la configuració d'Apache abans d'aplicar-la?`),
              [`apache2ctl configtest`, `apache2ctl --reload`, `a2ensite configtest`, `systemctl check apache2`], [0],
              QuizBank.textTranslation(`El resultado esperado si no hay errores es Syntax OK.`, `El resultat esperat si no hi ha errors és Syntax OK.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué órdenes se usan para activar un módulo y aplicar el cambio en Apache?`, `Quines ordres s'usen per a activar un mòdul i aplicar el canvi a Apache?`), [
              QuizBank.textTranslation(`a2enmod y después reiniciar Apache`, `a2enmod i després reiniciar Apache`),
              QuizBank.textTranslation(`a2ensite y después recargar Apache`, `a2ensite i després recarregar Apache`),
              QuizBank.textTranslation(`a2dismod y después detener Apache`, `a2dismod i després aturar Apache`),
              QuizBank.textTranslation(`a2enconf sin reiniciar ni recargar`, `a2enconf sense reiniciar ni recarregar`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Con qué identidad se ejecutan normalmente los procesos de Apache que atienden peticiones en Ubuntu?`, `Amb quina identitat s'executen normalment els processos d'Apache que atenen peticions a Ubuntu?`),
              [`www-data`, `root`, `apache-admin`, QuizBank.textTranslation(`nobody en todos los casos`, `nobody en tots els casos`)], [0],
              QuizBank.textTranslation(`Por ello, www-data necesita poder leer los ficheros publicados y atravesar sus directorios.`, `Per això, www-data ha de poder llegir els fitxers publicats i travessar els seus directoris.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`En Apache 2.4, ¿qué combinación exige que se cumplan todas las condiciones de acceso?`, `En Apache 2.4, quina combinació exigix que es complisquen totes les condicions d'accés?`),
              [`<RequireAll>`, `<RequireAny>`, `<RequireNone>`, `<IfModule>`], [0],
              QuizBank.textTranslation(`<RequireAny> permite el acceso cuando se cumple al menos una condición.`, `<RequireAny> permet l'accés quan es complix almenys una condició.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Dónde conviene guardar el fichero de contraseñas de la autenticación HTTP Basic?`, `On convé guardar el fitxer de contrasenyes de l'autenticació HTTP Basic?`), [
              QuizBank.textTranslation(`Fuera del DocumentRoot, para que no se pueda descargar desde la web`, `Fora del DocumentRoot, perquè no es puga descarregar des de la web`),
              QuizBank.textTranslation(`Dentro del directorio público junto a index.html`, `Dins del directori públic al costat d'index.html`),
              QuizBank.textTranslation(`En sites-enabled`, `A sites-enabled`),
              QuizBank.textTranslation(`En una URL protegida por el mismo usuario`, `En una URL protegida pel mateix usuari`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué afirmación sobre la autenticación HTTP Basic es correcta?`, `Quina afirmació sobre l'autenticació HTTP Basic és correcta?`), [
              QuizBank.textTranslation(`Codifica las credenciales en Base64, pero no las cifra; debe usarse sobre HTTPS`, `Codifica les credencials en Base64, però no les xifra; s'ha d'usar sobre HTTPS`),
              QuizBank.textTranslation(`Cifra siempre las credenciales aunque se use HTTP`, `Xifra sempre les credencials encara que s'use HTTP`),
              QuizBank.textTranslation(`Solo permite autenticar direcciones IP`, `Només permet autenticar adreces IP`),
              QuizBank.textTranslation(`Almacena la contraseña en claro en el fichero de usuarios`, `Emmagatzema la contrasenya en clar al fitxer d'usuaris`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué implica configurar AllowOverride None en un bloque <Directory>?`, `Què implica configurar AllowOverride None en un bloc <Directory>?`), [
              QuizBank.textTranslation(`Apache ignora los ficheros .htaccess de ese directorio`, `Apache ignora els fitxers .htaccess d'eixe directori`),
              QuizBank.textTranslation(`Todas las directivas se pueden definir en .htaccess`, `Totes les directives es poden definir a .htaccess`),
              QuizBank.textTranslation(`Apache reinicia el servicio en cada petición`, `Apache reinicia el servici en cada petició`),
              QuizBank.textTranslation(`Se habilita automáticamente mod_rewrite`, `S'habilita automàticament mod_rewrite`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`En un VirtualHost basado en nombre, ¿cómo decide Apache qué sitio servir?`, `En un VirtualHost basat en nom, com decidix Apache quin lloc web ha de servir?`), [
              QuizBank.textTranslation(`Compara la cabecera Host con ServerName o ServerAlias`, `Compara la capçalera Host amb ServerName o ServerAlias`),
              QuizBank.textTranslation(`Elige el sitio cuyo DocumentRoot sea más grande`, `Tria el lloc web amb el DocumentRoot més gran`),
              QuizBank.textTranslation(`Usa siempre la dirección IP del navegador`, `Usa sempre l'adreça IP del navegador`),
              QuizBank.textTranslation(`Elige al azar entre los sitios habilitados`, `Tria a l'atzar entre els llocs habilitats`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Si ningún VirtualHost coincide con la petición, ¿qué sitio sirve Apache para esa IP y puerto?`, `Si cap VirtualHost coincidix amb la petició, quin lloc web servix Apache per a eixa IP i port?`),
              [QuizBank.textTranslation(`El primer VirtualHost cargado`, `El primer VirtualHost carregat`),
                QuizBank.textTranslation(`El último habilitado`, `L'últim habilitat`),
                QuizBank.textTranslation(`El de mayor tráfico`, `El de més trànsit`),
                QuizBank.textTranslation(`Ninguno: siempre devuelve 404`, `Cap: sempre retorna 404`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué diferencia principal hay entre un certificado autofirmado y uno emitido por una CA de confianza?`, `Quina diferència principal hi ha entre un certificat autofirmat i un emés per una CA de confiança?`), [
              QuizBank.textTranslation(`El autofirmado puede cifrar, pero el navegador no puede verificar que una entidad de confianza avale la identidad`, `L'autofirmat pot xifrar, però el navegador no pot verificar que una entitat de confiança avale la identitat`),
              QuizBank.textTranslation(`El autofirmado no cifra el tráfico`, `L'autofirmat no xifra el trànsit`),
              QuizBank.textTranslation(`El de una CA solo sirve para HTTP sin cifrar`, `El d'una CA només servix per a HTTP sense xifrar`),
              QuizBank.textTranslation(`No hay ninguna diferencia en la verificación`, `No hi ha cap diferència en la verificació`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿En qué VirtualHost se configura normalmente la redirección de HTTP a HTTPS?`, `En quin VirtualHost es configura normalment la redirecció d'HTTP a HTTPS?`), [
              QuizBank.textTranslation(`En el de HTTP, en el puerto 80`, `En el d'HTTP, al port 80`),
              QuizBank.textTranslation(`En el de HTTPS, en el puerto 443`, `En el d'HTTPS, al port 443`),
              QuizBank.textTranslation(`En ambos VirtualHost`, `En els dos VirtualHost`),
              QuizBank.textTranslation(`En el fichero de contraseñas`, `Al fitxer de contrasenyes`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`En una aplicación con un front controller, ¿qué hace FallbackResource /index.php?`, `En una aplicació amb un front controller, què fa FallbackResource /index.php?`), [
              QuizBank.textTranslation(`Envía a index.php las rutas que no corresponden a un fichero existente`, `Envia a index.php les rutes que no corresponen a un fitxer existent`),
              QuizBank.textTranslation(`Redirige todas las peticiones a otro servidor por HTTPS`, `Redirigix totes les peticions a un altre servidor per HTTPS`),
              QuizBank.textTranslation(`Impide que Apache ejecute PHP`, `Impedix que Apache execute PHP`),
              QuizBank.textTranslation(`Crea automáticamente un fichero index.php`, `Crea automàticament un fitxer index.php`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué devuelven normalmente los clientes si la aplicación situada detrás de un proxy inverso está caída?`, `Què reben normalment els clients si l'aplicació situada darrere d'un proxy invers està aturada?`),
              [`502 Bad Gateway`, `401 Unauthorized`, `301 Moved Permanently`, `304 Not Modified`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Tras un error 500 después de modificar un .htaccess, ¿qué conviene revisar primero?`, `Després d'un error 500 en modificar un .htaccess, què convé revisar primer?`), [
              QuizBank.textTranslation(`La sintaxis y si AllowOverride permite esas directivas; el error.log suele indicar el detalle`, `La sintaxi i si AllowOverride permet eixes directives; error.log sol indicar-ne el detall`),
              QuizBank.textTranslation(`Si el cliente usa la misma zona horaria que el servidor`, `Si el client usa la mateixa zona horària que el servidor`),
              QuizBank.textTranslation(`El contenido del fichero hosts del servidor`, `El contingut del fitxer hosts del servidor`),
              QuizBank.textTranslation(`Si hace falta borrar los certificados TLS`, `Si cal esborrar els certificats TLS`)], [0])
          ]}
        ]
      },

      /* ══════════════ Ud5 · ACCESO REMOTO SSH ══════════════ */
      {
        id: 'ud5', name: QuizBank.textTranslation(`Ud5 · Acceso remoto SSH`, `Ud5 · Accés remot SSH`),
        topics: [
          { id: 't5_1', name: QuizBank.textTranslation(`5.1 El cliente SSH y ~/.ssh/config`, `5.1 El client SSH i ~/.ssh/config`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué diferencia hay entre sshd y ssh?`, `Quina diferència hi ha entre sshd i ssh?`), [
              QuizBank.textTranslation(`sshd es el servidor, que espera conexiones; ssh es el cliente desde el que te conectas`, `sshd és el servidor, que espera connexions; ssh és el client des del qual et connectes`),
              QuizBank.textTranslation(`ssh es el servidor y sshd es el cliente`, `ssh és el servidor i sshd és el client`),
              QuizBank.textTranslation(`Ambos son clientes que generan claves`, `Tots dos són clients que generen claus`),
              QuizBank.textTranslation(`sshd solo sirve para borrar huellas`, `sshd només servix per a esborrar huelles`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué consigues al definir un alias en ~/.ssh/config?`, `Què consigues en definir un àlies a ~/.ssh/config?`), [
              QuizBank.textTranslation(`Sustituir un comando larguísimo por algo como ssh web`, `Substituir una ordre llarguíssima per alguna cosa com ssh web`),
              QuizBank.textTranslation(`Reutilizar el mismo alias en scp, rsync, sftp, git o VS Code`, `Reutilitzar el mateix àlies a scp, rsync, sftp, git o VS Code`),
              QuizBank.textTranslation(`No tener que escribir usuario, puerto y clave en cada orden`, `No haver d'escriure usuari, port i clau en cada ordre`),
              QuizBank.textTranslation(`Cambiar automáticamente la clave pública del servidor`, `Canviar automàticament la clau pública del servidor`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué directiva indica el nombre o la IP real del servidor dentro de un bloque Host?`, `Quina directiva indica el nom o la IP real del servidor dins d'un bloc Host?`), [
              `Host`, `HostName`, `User`, `Port`], [1]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace ssh -G bastion?`, `Què fa ssh -G bastion?`), [
              QuizBank.textTranslation(`Muestra todas las opciones que SSH aplicaría al alias, sin conectarse`, `Mostra totes les opcions que SSH aplicaria a l'àlies, sense connectar-se`),
              QuizBank.textTranslation(`Abre una sesión interactiva en bastion`, `Obri una sessió interactiva a bastion`),
              QuizBank.textTranslation(`Borra la entrada antigua de known_hosts`, `Esborra l'entrada antiga de known_hosts`),
              QuizBank.textTranslation(`Comprueba la sintaxis de sshd_config`, `Comprova la sintaxi de sshd_config`)], [0],
              QuizBank.textTranslation(`Es la herramienta de diagnóstico más útil de la práctica: empieza siempre por aquí.`, `És l'eina de diagnòstic més útil de la pràctica: comença sempre per ací.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué afirmaciones sobre un bloque Host son correctas?`, `Quines afirmacions sobre un bloc Host són correctes?`), [
              QuizBank.textTranslation(`El bloque empieza en una línea Host y llega hasta el siguiente Host o Match`, `El bloc comença en una línia Host i arriba fins al següent Host o Match`),
              QuizBank.textTranslation(`La sangría solo sirve para leer mejor la configuración`, `La sangria només servix per a llegir millor la configuració`),
              QuizBank.textTranslation(`Los nombres de las directivas no distinguen mayúsculas, pero los valores sí`, `Els noms de les directives no distingueixen majúscules, però els valors sí`),
              QuizBank.textTranslation(`El valor de User debe escribirse siempre en mayúsculas`, `El valor de User s'ha d'escriure sempre en majúscules`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué SSH exige chmod 600 ~/.ssh/config?`, `Per què SSH exigix chmod 600 ~/.ssh/config?`), [
              QuizBank.textTranslation(`Porque se niega a leer un fichero que otros usuarios pueden modificar`, `Perquè es nega a llegir un fitxer que altres usuaris poden modificar`),
              QuizBank.textTranslation(`Porque así se cifra el contenido del fichero`, `Perquè així es xifra el contingut del fitxer`),
              QuizBank.textTranslation(`Porque aumenta la velocidad de conexión`, `Perquè augmenta la velocitat de connexió`),
              QuizBank.textTranslation(`Porque es necesario para poder usar ssh -G`, `Perquè és necessari per a poder usar ssh -G`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué ocurre al ejecutar ssh bastion hostname?`, `Què passa en executar ssh bastion hostname?`), [
              QuizBank.textTranslation(`SSH ejecuta hostname en el servidor, muestra la salida y cierra la conexión`, `SSH executa hostname al servidor, mostra l'eixida i tanca la connexió`),
              QuizBank.textTranslation(`SSH abre una shell interactiva y se queda esperando`, `SSH obri una shell interactiva i es queda esperant`),
              QuizBank.textTranslation(`SSH intenta resolver bastion en el DNS público`, `SSH intenta resoldre bastion al DNS públic`),
              QuizBank.textTranslation(`SSH solo imprime la configuración calculada`, `SSH només imprimeix la configuració calculada`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué directivas sustituyen a -p 2222, -i ~/.ssh/lab_bastion y alumno@?`, `Quines directives substituïxen -p 2222, -i ~/.ssh/lab_bastion i alumno@?`), [
              `Port`, `IdentityFile`, `User`, `LocalForward`], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando SSH sirve para comprobar la configuración calculada de un alias sin llegar a conectarse?`, `Quina ordre SSH servix per a comprovar la configuració calculada d'un àlies sense arribar a connectar-se?`), [
              `ssh -G`, `ssh -v`, `ssh -N`, `ssh -T`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`En el laboratorio, ¿qué servidor es el único visible desde fuera de la red interna?`, `Al laboratori, quin servidor és l'únic visible des de fora de la xarxa interna?`), [
              QuizBank.textTranslation(`El bastión, publicado en 127.0.0.1:2222`, `El bastió, publicat a 127.0.0.1:2222`),
              QuizBank.textTranslation(`web, publicado en 127.0.0.1:8080`, `web, publicat a 127.0.0.1:8080`),
              QuizBank.textTranslation(`bd, publicado en el puerto 22`, `bd, publicat al port 22`),
              QuizBank.textTranslation(`Los tres, cada uno en un puerto distinto`, `Els tres, cadascun en un port distint`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué es un bastión o jump host en una arquitectura SSH?`, `Què és un bastió o jump host en una arquitectura SSH?`), [
              QuizBank.textTranslation(`Una única puerta de entrada vigilada para llegar a servidores internos no expuestos`, `Una única porta d'entrada vigilada per a arribar a servidors interns no exposats`),
              QuizBank.textTranslation(`Un servidor de copias de seguridad`, `Un servidor de còpies de seguretat`),
              QuizBank.textTranslation(`Un túnel que elimina el cifrado`, `Un túnel que elimina el xifratge`),
              QuizBank.textTranslation(`Un alias que solo funciona con scp`, `Un àlies que només funciona amb scp`)], [0])
          ]},

          { id: 't5_2', name: QuizBank.textTranslation(`5.2 Claves por destino y orden de reglas`, `5.2 Claus per a cada destí i ordre de regles`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué ficheros crea ssh-keygen -f ~/.ssh/lab_bastion?`, `Quins fitxers crea ssh-keygen -f ~/.ssh/lab_bastion?`), [
              QuizBank.textTranslation(`La clave privada lab_bastion y la pública lab_bastion.pub`, `La clau privada lab_bastion i la pública lab_bastion.pub`),
              QuizBank.textTranslation(`Solo el fichero lab_bastion.pub`, `Només el fitxer lab_bastion.pub`),
              QuizBank.textTranslation(`Un fichero authorized_keys y otro config`, `Un fitxer authorized_keys i un altre config`),
              QuizBank.textTranslation(`Dos claves públicas, una para web y otra para bd`, `Dues claus públiques, una per a web i una altra per a bd`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué indican las opciones de ssh-keygen vistas en la práctica?`, `Què indiquen les opcions de ssh-keygen vistes a la pràctica?`), [
              QuizBank.textTranslation(`-t ed25519 elige el tipo de clave recomendado hoy`, `-t ed25519 tri el tipus de clau recomanat hui`),
              QuizBank.textTranslation(`-f fija el nombre de la clave privada y de la pública`, `-f fixa el nom de la clau privada i de la pública`),
              QuizBank.textTranslation(`-C añade un comentario que aparece en ssh-add -l`, `-C afig un comentari que apareix a ssh-add -l`),
              QuizBank.textTranslation(`-N "" añade una passphrase automática`, `-N "" afig una passphrase automàtica`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué reglas se aplican a las claves en el laboratorio?`, `Quines regles s'apliquen a les claus al laboratori?`), [
              QuizBank.textTranslation(`La clave privada nunca sale del equipo`, `La clau privada no ix mai de l'equip`),
              QuizBank.textTranslation(`Al servidor solo se le entrega la .pub, que va a authorized_keys`, `Al servidor només se li entrega la .pub, que va a authorized_keys`),
              QuizBank.textTranslation(`Conviene usar una clave distinta para cada destino`, `Convé usar una clau distinta per a cada destí`),
              QuizBank.textTranslation(`Hay que copiar la clave privada al bastión para llegar a web`, `Cal copiar la clau privada al bastió per a arribar a web`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Con Host * User nadie antes que Host bastion User alumno, ¿qué muestra ssh -G bastion | grep '^user '?`, `Amb Host * User nadie abans que Host bastion User alumno, què mostra ssh -G bastion | grep '^user '?`), [
              `user nadie`, `user alumno`, QuizBank.textTranslation(`Un error de sintaxis`, `Un error de sintaxi`), QuizBank.textTranslation(`No muestra nada`, `No mostra res`)], [0],
              QuizBank.textTranslation(`En SSH gana el primer valor: Host * fija el usuario antes de llegar al bloque concreto.`, `A SSH guanya el primer valor: Host * fixa l'usuari abans d'arribar al bloc concret.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cómo conviene ordenar ~/.ssh/config y por qué?`, `Com convé ordenar ~/.ssh/config i per què?`), [
              QuizBank.textTranslation(`Los bloques concretos primero y Host * al final`, `Els blocs concrets primer i Host * al final`),
              QuizBank.textTranslation(`Host * solo rellena las opciones que nadie ha fijado antes`, `Host * només emplena les opcions que ningú ha fixat abans`),
              QuizBank.textTranslation(`En SSH gana el primer valor que encuentra para cada opción`, `A SSH guanya el primer valor que troba per a cada opció`),
              QuizBank.textTranslation(`En SSH gana el último valor, como en la mayoría de programas`, `A SSH guanya l'últim valor, com a la majoria de programes`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué opciones conviene poner en Host * según los apuntes?`, `Quines opcions convé posar a Host * segons els apunts?`), [
              `IdentitiesOnly yes`, `AddKeysToAgent yes`, `ServerAliveInterval 30`, `ServerAliveCountMax 3`, `StrictHostKeyChecking no`], [0, 1, 2, 3],
              QuizBank.textTranslation(`StrictHostKeyChecking no desactiva la defensa contra servidores falsos; nunca debe ponerse.`, `StrictHostKeyChecking no desactiva la defensa contra servidors falsos; mai no s'ha de posar.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué problema evita IdentitiesOnly yes?`, `Quin problema evita IdentitiesOnly yes?`), [
              QuizBank.textTranslation(`Que el agente ofrezca muchas claves y salte Too many authentication failures`, `Que l'agente oferisca moltes claus i salte Too many authentication failures`),
              QuizBank.textTranslation(`Que el servidor cambie de huella al recrearse`, `Que el servidor canvie d'huella en recrear-se`),
              QuizBank.textTranslation(`Que se corte una sesión inactiva por el cortafuegos`, `Que es corte una sessió inactiva pel tallafocs`),
              QuizBank.textTranslation(`Que SSH no encuentre el alias del bastión`, `Que SSH no trobe l'àlies del bastió`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué describe correctamente el uso de ssh-agent con AddKeysToAgent yes?`, `Què descriu correctament l'ús de ssh-agent amb AddKeysToAgent yes?`), [
              QuizBank.textTranslation(`La primera conexión pide la passphrase y la clave descifrada queda en el agente`, `La primera connexió demana la passphrase i la clau descifrada queda a l'agente`),
              QuizBank.textTranslation(`La segunda conexión no pregunta nada porque el agente firma por ti`, `La segona connexió no pregunta res perquè l'agente firma per tu`),
              QuizBank.textTranslation(`La clave privada sigue cifrada en el disco`, `La clau privada continua xifrada al disc`),
              QuizBank.textTranslation(`ssh-add -l muestra la clave cargada y su comentario`, `ssh-add -l mostra la clau carregada i el seu comentari`),
              QuizBank.textTranslation(`El agente copia la clave privada al servidor`, `L'agente copia la clau privada al servidor`)], [0, 1, 2, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué directivas de Host * mantienen viva una sesión SSH inactiva?`, `Quines directives de Host * mantenen viva una sessió SSH inactiva?`), [
              `ServerAliveInterval 30`, `ServerAliveCountMax 3`, `AddKeysToAgent yes`, `IdentitiesOnly yes`], [0, 1],
              QuizBank.textTranslation(`ServerAliveInterval envía señales cada 30 s y ServerAliveCountMax da la conexión por perdida tras 3 sin respuesta.`, `ServerAliveInterval envia senyals cada 30 s i ServerAliveCountMax dona la connexió per perduda després de 3 sense resposta.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué regla sigue SSH al leer el fichero de configuración para cada directiva?`, `Quina regla seguix SSH en llegir el fitxer de configuració per a cada directiva?`), [
              QuizBank.textTranslation(`Se queda con el primer valor encontrado en un bloque que coincida`, `Es queda amb el primer valor trobat en un bloc que coincidisca`),
              QuizBank.textTranslation(`Se queda con el último valor encontrado`, `Es queda amb l'últim valor trobat`),
              QuizBank.textTranslation(`Combina todos los valores encontrados en una lista`, `Combina tots els valors trobats en una llista`),
              QuizBank.textTranslation(`Solo lee la directiva si está en Host *`, `Només llig la directiva si està en Host *`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace el servidor SSH con la clave pública que recibe en el laboratorio?`, `Què fa el servidor SSH amb la clau pública que rep al laboratori?`), [
              QuizBank.textTranslation(`La guarda en ~/.ssh/authorized_keys para autorizar conexiones con la clave privada correspondiente`, `La guarda a ~/.ssh/authorized_keys per a autoritzar connexions amb la clau privada corresponent`),
              QuizBank.textTranslation(`La copia al cliente para futuras conexiones`, `La copia al client per a futures connexions`),
              QuizBank.textTranslation(`La convierte en clave privada`, `La convertix en clau privada`),
              QuizBank.textTranslation(`La ignora si ya existe un authorized_keys`, `La ignora si ja existix un authorized_keys`)], [0])
          ]},

          { id: 't5_3', name: QuizBank.textTranslation(`5.3 ProxyJump y túneles locales`, `5.3 ProxyJump i túnels locals`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué falla el salto con ssh -J en el paso 1.2 de la práctica?`, `Per què falla el salt amb ssh -J al pas 1.2 de la pràctica?`), [
              QuizBank.textTranslation(`El ssh que hace el salto no recibe las opciones -i y -o, y el bastión lo rechaza`, `El ssh que fa el salt no rep les opcions -i i -o, i el bastió el rebutja`),
              QuizBank.textTranslation(`El servidor web está apagado`, `El servidor web està apagat`),
              QuizBank.textTranslation(`La clave lab_interno no sirve para web`, `La clau lab_interno no servix per a web`),
              QuizBank.textTranslation(`El puerto 2222 está cerrado en el bastión`, `El port 2222 està tancat al bastió`)], [0],
              QuizBank.textTranslation(`Las opciones -i y -o eran para web; el salto es otro proceso ssh.`, `Les opcions -i i -o eren per a web; el salt és un altre procés ssh.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace -W %h:%p dentro de ProxyCommand?`, `Què fa -W %h:%p dins de ProxyCommand?`), [
              QuizBank.textTranslation(`Pide al bastión que reenvíe el tráfico al servidor y puerto de destino`, `Demana al bastió que reenvie el trànsit al servidor i port de destinació`),
              QuizBank.textTranslation(`Cambia el puerto local del cliente`, `Canvia el port local del client`),
              QuizBank.textTranslation(`Borra la entrada de known_hosts`, `Esborra l'entrada de known_hosts`),
              QuizBank.textTranslation(`Genera una nueva clave para web`, `Genera una clau nova per a web`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Con ProxyJump, ¿qué afirmaciones son correctas?`, `Amb ProxyJump, quines afirmacions són correctes?`), [
              QuizBank.textTranslation(`Hay dos sesiones SSH, una dentro de otra`, `Hi ha dues sessions SSH, una dins de l'altra`),
              QuizBank.textTranslation(`El bastión resuelve el nombre web y abre la conexión TCP hacia web:22`, `El bastió resol el nom web i obri la connexió TCP cap a web:22`),
              QuizBank.textTranslation(`La conexión a web va cifrada de extremo a extremo: el bastión no puede leerla`, `La connexió a web va xifrada de extrem a extrem: el bastió no pot llegir-la`),
              QuizBank.textTranslation(`La clave lab_interno se copia al bastión para que la use`, `La clau lab_interno es copia al bastió perquè la use`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué permite el bloque Host web bd con ProxyJump bastion?`, `Què permet el bloc Host web bd amb ProxyJump bastion?`), [
              QuizBank.textTranslation(`Un mismo bloque sirve para varios alias a la vez`, `Un mateix bloc servix per a diversos àlies alhora`),
              QuizBank.textTranslation(`Si no se pone HostName, SSH usa el propio alias como nombre`, `Si no es posa HostName, SSH usa el mateix àlies com a nom`),
              QuizBank.textTranslation(`El salto lee el bloque bastion con su puerto, usuario y clave`, `El salt llig el bloc bastion amb el seu port, usuari i clau`),
              QuizBank.textTranslation(`web y bd deben publicar su puerto 22 en el equipo`, `web i bd han de publicar el seu port 22 a l'equip`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué riesgos se indican para llegar a un servidor interno?`, `Quins riscos s'indiquen per a arribar a un servidor intern?`), [
              QuizBank.textTranslation(`ForwardAgent yes permite al administrador del bastión usar tu agente`, `ForwardAgent yes permet a l'administrador del bastió usar el teu agent`),
              QuizBank.textTranslation(`Copiar la clave privada al bastión da acceso a todos a quien entre allí`, `Copiar la clau privada al bastió dona accés a tot a qui entre allí`),
              QuizBank.textTranslation(`ProxyJump permite que el bastión lea la conexión final`, `ProxyJump permet que el bastió llegue la connexió final`),
              QuizBank.textTranslation(`ProxyJump no añade riesgos extra: la clave no sale del equipo`, `ProxyJump no afig riscos extra: la clau no ix de l'equip`)], [0, 1, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`En LocalForward 8080 127.0.0.1:8000, ¿qué significa cada parte?`, `A LocalForward 8080 127.0.0.1:8000, què significa cada part?`), [
              QuizBank.textTranslation(`8080 es un puerto del equipo local`, `8080 és un port de l'equip local`),
              QuizBank.textTranslation(`127.0.0.1:8000 se interpreta en el servidor al que te conectas, web`, `127.0.0.1:8000 s'interpreta al servidor al qual et connectes, web`),
              QuizBank.textTranslation(`Ese 127.0.0.1 es el loopback del bastión`, `Eixe 127.0.0.1 és el loopback del bastió`),
              QuizBank.textTranslation(`El panel de web solo escucha en su propio loopback`, `El panell de web només escolta en el seu propi loopback`)], [0, 1, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Para qué sirven ssh -N web-panel y ssh -fN web-panel?`, `Per què serveixen ssh -N web-panel i ssh -fN web-panel?`), [
              QuizBank.textTranslation(`-N abre la conexión sin abrir shell: solo mantiene el túnel`, `-N obri la connexió sense obrir shell: només manté el túnel`),
              QuizBank.textTranslation(`-f además deja el proceso en segundo plano`, `-f a més deixa el procés en segon pla`),
              QuizBank.textTranslation(`-N cierra el túnel automáticamente al terminar el curl`, `-N tanca el túnel automàticament en acabar el curl`),
              QuizBank.textTranslation(`Para cerrar el túnel en segundo plano puedes usar pgrep -af y kill`, `Per a tancar el túnel en segon pla pots usar pgrep -af i kill`)], [0, 1, 3]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué falla ssh -N -L 9000:web:8000 web?`, `Per què falla ssh -N -L 9000:web:8000 web?`), [
              QuizBank.textTranslation(`Para web, «web» es la IP de su tarjeta, no su 127.0.0.1, y el panel solo escucha en loopback`, `Per a web, «web» és la IP de la seua targeta, no el seu 127.0.0.1, i el panell només escolta en loopback`),
              QuizBank.textTranslation(`El puerto 9000 está reservado por el sistema`, `El port 9000 està reservat pel sistema`),
              QuizBank.textTranslation(`ProxyJump no permite usar -L`, `ProxyJump no permet usar -L`),
              QuizBank.textTranslation(`web no tiene servidor SSH`, `web no té servidor SSH`)], [0],
              QuizBank.textTranslation(`El túnel se abre, pero al usarlo aparece connect failed: Connection refused.`, `El túnel s'obri, però en usar-lo apareix connect failed: Connection refused.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`Si quieres llamar panel9 al túnel del puerto 9000, ¿qué hay que cambiar?`, `Si vols dir panel9 al túnel del port 9000, què cal canviar?`), [
              QuizBank.textTranslation(`Añadir panel9 a la línea Host web bd web-panel para heredar usuario, clave y ProxyJump`, `Afegir panel9 a la línia Host web bd web-panel per a heretar usuari, clau i ProxyJump`),
              QuizBank.textTranslation(`Crear un bloque Host panel9 con HostName web y LocalForward 9000 127.0.0.1:8000`, `Crear un bloc Host panel9 amb HostName web i LocalForward 9000 127.0.0.1:8000`),
              QuizBank.textTranslation(`Quitar ProxyJump del bloque de servidores internos`, `Traure ProxyJump del bloc de servidors interns`),
              QuizBank.textTranslation(`Dejar el bloque web-panel exactamente como estaba`, `Deixar el bloc web-panel exactament com estava`)], [0, 1]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Con ProxyJump, ¿por qué el nombre «web» lo resuelve el bastión y no tu equipo?`, `Amb ProxyJump, per què el nom «web» el resol el bastió i no el teu equip?`), [
              QuizBank.textTranslation(`Porque es el bastión quien abre la conexión TCP hacia web:22`, `Perquè és el bastió qui obri la connexió TCP cap a web:22`),
              QuizBank.textTranslation(`Porque el cliente SSH no tiene fichero /etc/hosts`, `Perquè el client SSH no té fitxer /etc/hosts`),
              QuizBank.textTranslation(`Porque ProxyJump borra los nombres del DNS local`, `Perquè ProxyJump esborra els noms del DNS local`),
              QuizBank.textTranslation(`Porque el bastión descifra la conexión final`, `Perquè el bastió descifra la connexió final`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Dónde escucha el panel interno de web y por qué no se ve desde tu equipo?`, `On escolta el panell intern de web i per què no es veu des del teu equip?`), [
              QuizBank.textTranslation(`En su 127.0.0.1:8000; ni siquiera el bastión puede verlo y hace falta un túnel`, `En el seu 127.0.0.1:8000; ni tan sols el bastió pot veure'l i cal un túnel`),
              QuizBank.textTranslation(`En 0.0.0.0:8000, pero lo bloquea el cortafuegos`, `En 0.0.0.0:8000, però el bloqueja el tallafocs`),
              QuizBank.textTranslation(`En la IP pública del bastión`, `A la IP pública del bastió`),
              QuizBank.textTranslation(`En el puerto 22 de tu equipo`, `Al port 22 del teu equip`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué ocurre si olvidas cerrar un túnel lanzado con ssh -fN y vuelves a abrirlo?`, `Què passa si oblides tancar un túnel llançat amb ssh -fN i el tornes a obrir?`), [
              QuizBank.textTranslation(`Aparece Address already in use porque el puerto local sigue ocupado`, `Apareix Address already in use perquè el port local continua ocupat`),
              QuizBank.textTranslation(`SSH reutiliza el túnel automáticamente`, `SSH reutilitza el túnel automàticament`),
              QuizBank.textTranslation(`El segundo túnel sustituye al primero sin error`, `El segon túnel substitueix el primer sense error`),
              QuizBank.textTranslation(`Se cierra el servidor web`, `Es tanca el servidor web`)], [0],
              QuizBank.textTranslation(`Para localizarlo: pgrep -af web-panel y kill del PID.`, `Per a localitzar-lo: pgrep -af web-panel i kill del PID.`))
          ]},

          { id: 't5_4', name: QuizBank.textTranslation(`5.4 Include, herramientas y diagnóstico`, `5.4 Include, eines i diagnòstic`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Cómo queda ~/.ssh/config al terminar la práctica?`, `Com queda ~/.ssh/config en acabar la pràctica?`), [
              QuizBank.textTranslation(`Include config.d/*.conf en la primera línea del fichero principal`, `Include config.d/*.conf a la primera línia del fitxer principal`),
              QuizBank.textTranslation(`Los bloques del laboratorio en ~/.ssh/config.d/lab.conf`, `Els blocs del laboratori a ~/.ssh/config.d/lab.conf`),
              QuizBank.textTranslation(`Host * al final del fichero principal`, `Host * al final del fitxer principal`),
              QuizBank.textTranslation(`Todos los bloques concretos dentro de Host *`, `Tots els blocs concrets dins de Host *`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué efectos tiene Include config.d/*.conf?`, `Quins efectes té Include config.d/*.conf?`), [
              QuizBank.textTranslation(`Incluye todos los .conf de la carpeta como si estuvieran escritos en ese punto`, `Inclou tots els .conf de la carpeta com si estigueren escrits en eixe punt`),
              QuizBank.textTranslation(`La ruta es relativa a ~/.ssh`, `La ruta és relativa a ~/.ssh`),
              QuizBank.textTranslation(`Permite tener un fichero por proyecto y borrarlo entero al terminar`, `Permet tindre un fitxer per projecte i esborrar-lo sencer en acabar`),
              QuizBank.textTranslation(`Solo funciona si se escribe dentro de un bloque Host`, `Només funciona si s'escriu dins d'un bloc Host`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué falla un Include escrito dentro de Host otro?`, `Per què falla un Include escrit dins de Host otro?`), [
              QuizBank.textTranslation(`Solo se lee al conectar a otro; para los demás alias los bloques no existen y SSH intenta resolver bastion en la red`, `Només es llig en connectar a otro; per a la resta d'àlies els blocs no existixen i SSH intenta resoldre bastion a la xarxa`),
              QuizBank.textTranslation(`Include no admite comodines`, `Include no admet comodins`),
              QuizBank.textTranslation(`La carpeta debe llamarse config.d`, `La carpeta ha de dir-se config.d`),
              QuizBank.textTranslation(`SSH nunca lee ficheros Include`, `SSH no llig mai fitxers Include`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué permisos se recomiendan para organizar la configuración en varios ficheros?`, `Quins permisos es recomanen per a organitzar la configuració en diversos fitxers?`), [
              QuizBank.textTranslation(`700 para ~/.ssh/config.d y 600 para cada fichero .conf`, `700 per a ~/.ssh/config.d i 600 per a cada fitxer .conf`),
              QuizBank.textTranslation(`600 para la carpeta y 700 para los ficheros`, `600 per a la carpeta i 700 per als fitxers`),
              QuizBank.textTranslation(`777 para todos, para que Git pueda leerlos`, `777 per a tots, perquè Git puga llegir-los`),
              QuizBank.textTranslation(`No importan los permisos si se usa Include`, `No importen els permisos si s'usa Include`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué herramientas leen ~/.ssh/config y aprovechan el alias y el salto?`, `Quines eines lliguen ~/.ssh/config i aprofiten l'àlies i el salt?`), [
              `scp`, `rsync`, `sftp`, `git`, QuizBank.textTranslation(`VS Code con Remote - SSH`, `VS Code amb Remote - SSH`), `docker compose`], [0, 1, 2, 3, 4]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué hace scp -3 web:/etc/hostname bd:~?`, `Què fa scp -3 web:/etc/hostname bd:~?`), [
              QuizBank.textTranslation(`Copia entre servidores pasando por tu equipo y usando las claves del cliente`, `Copia entre servidors passant pel teu equip i usant les claus del client`),
              QuizBank.textTranslation(`Hace que web conecte directamente con bd con su propia clave`, `Fa que web connecte directament amb bd amb la seua clau`),
              QuizBank.textTranslation(`Borra el fichero de destino en bd`, `Esborra el fitxer de destinació a bd`),
              QuizBank.textTranslation(`Solo funciona si no hay ProxyJump`, `Només funciona si no hi ha ProxyJump`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿En qué orden conviene diagnosticar un fallo SSH según la práctica?`, `En quin ordre convé diagnosticar un fallo SSH segons la pràctica?`), [
              QuizBank.textTranslation(`Primero ssh -G, después ssh -v y por último el registro del servidor`, `Primer ssh -G, després ssh -v i per últim el registre del servidor`),
              QuizBank.textTranslation(`Primero borrar known_hosts, después reiniciar Docker`, `Primer esborrar known_hosts, després reiniciar Docker`),
              QuizBank.textTranslation(`Primero desactivar StrictHostKeyChecking`, `Primer desactivar StrictHostKeyChecking`),
              QuizBank.textTranslation(`Primero reinstalar el cliente SSH`, `Primer reinstal·lar el client SSH`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué información aporta ssh -v web exit con el grep de la práctica?`, `Quina informació aporta ssh -v web exit amb el grep de la pràctica?`), [
              QuizBank.textTranslation(`Qué bloques del config se aplican y en qué línea`, `Quins blocs del config s'apliquen i en quina línia`),
              QuizBank.textTranslation(`El ssh -W que lanza SSH para saltar por el bastión`, `El ssh -W que llança SSH per a saltar pel bastió`),
              QuizBank.textTranslation(`Con qué servidor y método se autentica: bastión y web`, `Amb quin servidor i mètode s'autentica: bastió i web`),
              QuizBank.textTranslation(`La contraseña del usuario remoto`, `La contrasenya de l'usuari remot`)], [0, 1, 2]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué significa Bad owner or permissions on ~/.ssh/config?`, `Què significa Bad owner or permissions on ~/.ssh/config?`), [
              QuizBank.textTranslation(`SSH no lee el fichero porque otros pueden modificarlo; chmod 600 lo arregla`, `SSH no llig el fitxer perquè altres poden modificar-lo; chmod 600 ho arregla`),
              QuizBank.textTranslation(`El servidor ha cambiado de huella`, `El servidor ha canviat d'huella`),
              QuizBank.textTranslation(`Falta la línea Include`, `Falta la línia Include`),
              QuizBank.textTranslation(`La clave privada está caducada`, `La clau privada està caducada`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué diferencia hay entre ssh -G y ssh -v?`, `Quina diferència hi ha entre ssh -G i ssh -v?`), [
              QuizBank.textTranslation(`-G muestra la configuración calculada sin conectar; -v muestra la traza de una conexión real`, `-G mostra la configuració calculada sense connectar; -v mostra la traça d'una connexió real`),
              QuizBank.textTranslation(`-G conecta y -v solo lee el fichero`, `-G connecta i -v només llig el fitxer`),
              QuizBank.textTranslation(`Ambos abren una shell remota`, `Tots dos obrin una shell remota`),
              QuizBank.textTranslation(`-v sirve para validar la sintaxis de sshd_config`, `-v servix per a validar la sintaxi de sshd_config`)], [0],
              QuizBank.textTranslation(`Primero -G para revisar la configuración y después -v para ver qué ocurre al conectar.`, `Primer -G per a revisar la configuració i després -v per a vore què passa en connectar.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué comando muestra la configuración efectiva que aplica el servidor sshd?`, `Quina ordre mostra la configuració efectiva que aplica el servidor sshd?`), [
              `sudo sshd -T`, `ssh -G`, `sshd -v`, `ssh-keygen -T`], [0],
              QuizBank.textTranslation(`sshd -t comprueba la sintaxis; sshd -T muestra la configuración efectiva.`, `sshd -t comprova la sintaxi; sshd -T mostra la configuració efectiva.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué los bloques Match de sshd_config se colocan al final?`, `Per què els blocs Match de sshd_config es col·loquen al final?`), [
              QuizBank.textTranslation(`Porque afectan a todo lo que viene detrás hasta el siguiente Match`, `Perquè afecten tot el que ve darrere fins al següent Match`),
              QuizBank.textTranslation(`Porque solo se leen si no hay ningún Host`, `Perquè només es lligen si no hi ha cap Host`),
              QuizBank.textTranslation(`Porque SSH los ignora siempre`, `Perquè SSH els ignora sempre`),
              QuizBank.textTranslation(`Porque deben ir antes que Include`, `Perquè han d'anar abans que Include`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`En el registro del servidor web, ¿qué dirección de origen aparece cuando entras con ProxyJump?`, `Al registre del servidor web, quina adreça d'origen apareix quan entres amb ProxyJump?`), [
              QuizBank.textTranslation(`La del bastión, porque es él quien abre la conexión TCP hacia web`, `La del bastió, perquè és ell qui obri la connexió TCP cap a web`),
              QuizBank.textTranslation(`Siempre la de tu equipo`, `Sempre la del teu equip`),
              QuizBank.textTranslation(`La del servidor de bases de datos`, `La del servidor de bases de dades`),
              QuizBank.textTranslation(`No aparece ninguna dirección`, `No apareix cap adreça`)], [0])
          ]},

          { id: 't5_5', name: QuizBank.textTranslation(`5.5 Huellas de host y seguridad`, `5.5 Huelles d'host i seguretat`), questions: [
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Dónde guarda SSH la huella de un servidor la primera vez que te conectas?`, `On guarda SSH la huella d'un servidor la primera vegada que et connectes?`), [
              `~/.ssh/known_hosts`, `~/.ssh/config`, `~/.ssh/authorized_keys`, `~/.ssh/id_ed25519`], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué puede significar WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!?`, `Què pot significar WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!?`), [
              QuizBank.textTranslation(`El servidor se ha reinstalado o recreado y tiene una clave de host nueva`, `El servidor s'ha reinstal·lat o recreat i té una clau d'host nova`),
              QuizBank.textTranslation(`Alguien podría hacerse pasar por el servidor (man-in-the-middle)`, `Algú podria fer-se passar pel servidor (man-in-the-middle)`),
              QuizBank.textTranslation(`La contraseña del usuario ha caducado`, `La contrasenya de l'usuari ha caducat`),
              QuizBank.textTranslation(`Hay demasiadas claves cargadas en el agente`, `Hi ha massa claus carregades a l'agente`)], [0, 1]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Has recreado el bastión con --force-recreate y aparece el aviso de huella. ¿Qué haces?`, `Has recreat el bastió amb --force-recreate i apareix l'avis d'huella. Què fas?`), [
              QuizBank.textTranslation(`Sabes por qué ha cambiado: borras la entrada con ssh-keygen -R '[localhost]:2222' y aceptas la huella nueva`, `Saps per què ha canviat: esborres l'entrada amb ssh-keygen -R '[localhost]:2222' i acceptes la huella nova`),
              QuizBank.textTranslation(`Añadir StrictHostKeyChecking no a Host *`, `Afegir StrictHostKeyChecking no a Host *`),
              QuizBank.textTranslation(`Borrar todas las claves privadas del equipo`, `Esborrar totes les claus privades de l'equip`),
              QuizBank.textTranslation(`Ignorar el aviso y conectar igual`, `Ignorar l'avis i connectar igual`)], [0],
              QuizBank.textTranslation(`Los corchetes y el puerto son necesarios porque no es el puerto 22.`, `Els corchets i el port són necessaris perquè no és el port 22.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`Estás en una wifi abierta y salta el aviso sin que nadie haya reinstalado el servidor. ¿Qué haces?`, `Estàs en una wifi oberta i salta l'avis sense que ningú haja reinstal·lat el servidor. Què fas?`), [
              QuizBank.textTranslation(`No borrar la entrada: desconectarte y confirmar la huella nueva por otro canal`, `No esborrar l'entrada: desconnectar-te i confirmar la huella nova per un altre canal`),
              QuizBank.textTranslation(`Borrar todo known_hosts y aceptar la huella nueva`, `Esborrar tot known_hosts i acceptar la huella nova`),
              QuizBank.textTranslation(`Cambiar PasswordAuthentication a yes`, `Canviar PasswordAuthentication a yes`),
              QuizBank.textTranslation(`Pulsar yes sin más, porque el aviso siempre es un fallo`, `Prémer yes sense més, perquè l'avis sempre és un fallo`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué no hay que poner StrictHostKeyChecking no en Host *?`, `Per què no s'ha de posar StrictHostKeyChecking no a Host *?`), [
              QuizBank.textTranslation(`Desactiva para todos los servidores la única defensa contra un ataque de intermediario`, `Desactiva per a tots els servidors l'única defensa contra un atac d'intermediari`),
              QuizBank.textTranslation(`Hace que SSH no lea ~/.ssh/config`, `Fa que SSH no lligga ~/.ssh/config`),
              QuizBank.textTranslation(`Evita Too many authentication failures`, `Evita Too many authentication failures`),
              QuizBank.textTranslation(`Es necesario para que funcione ProxyJump`, `És necessari perquè funcione ProxyJump`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`Tras docker compose down y up aparece el aviso en bastion, web y bd. ¿Por qué?`, `Després de docker compose down i up apareix l'avis a bastion, web i bd. Per què?`), [
              QuizBank.textTranslation(`Los contenedores se han recreado y generan claves de host nuevas al arrancar`, `Els contenidors s'han recreat i generen claus d'host noves en arrencar`),
              QuizBank.textTranslation(`Las claves privadas del alumno han cambiado`, `Les claus privades de l'alumne han canviat`),
              QuizBank.textTranslation(`known_hosts se ha borrado solo`, `known_hosts s'ha esborrat sol`),
              QuizBank.textTranslation(`Docker Compose ha desactivado el servidor SSH`, `Docker Compose ha desactivat el servidor SSH`)], [0]),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué identifica la clave de host de un servidor SSH?`, `Què identifica la clau d'host d'un servidor SSH?`), [
              QuizBank.textTranslation(`La identidad del propio servidor, para detectar suplantaciones`, `La identitat del propi servidor, per a detectar suplantacions`),
              QuizBank.textTranslation(`La identidad del usuario que se conecta`, `La identitat de l'usuari que es connecta`),
              QuizBank.textTranslation(`El puerto local del cliente`, `El port local del client`),
              QuizBank.textTranslation(`La contraseña del usuario remoto`, `La contrasenya de l'usuari remot`)], [0],
              QuizBank.textTranslation(`Es distinta de las claves de usuario: el servidor la usa para demostrar que es él.`, `És distinta de les claus d'usuari: el servidor la usa per a demostrar que és ell.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Por qué la entrada de known_hosts del bastión es [localhost]:2222 y no solo localhost?`, `Per què l'entrada de known_hosts del bastió és [localhost]:2222 i no només localhost?`), [
              QuizBank.textTranslation(`Porque incluye el puerto cuando no es el 22 por defecto`, `Perquè inclou el port quan no és el 22 per defecte`),
              QuizBank.textTranslation(`Porque localhost es una dirección IPv6`, `Perquè localhost és una adreça IPv6`),
              QuizBank.textTranslation(`Porque el alias del config sustituye al nombre real`, `Perquè l'àlies del config substitueix el nom real`),
              QuizBank.textTranslation(`Porque known_hosts guarda las claves privadas`, `Perquè known_hosts guarda les claus privades`)], [0],
              QuizBank.textTranslation(`Por eso ssh-keygen -R localhost no borraría esa entrada.`, `Per això ssh-keygen -R localhost no esborraria eixa entrada.`)),
            QuizBank.createQuestion(QuizBank.textTranslation(`¿Qué diferencia hay entre la clave de host y la clave de usuario en SSH?`, `Quina diferència hi ha entre la clau d'host i la clau d'usuari en SSH?`), [
              QuizBank.textTranslation(`La de host identifica al servidor; la de usuario autentica al cliente`, `La d'host identifica el servidor; la d'usuari autentica el client`),
              QuizBank.textTranslation(`Son la misma clave guardada en dos sitios`, `Són la mateixa clau guardada en dos llocs`),
              QuizBank.textTranslation(`La de host se guarda en authorized_keys`, `La d'host es guarda a authorized_keys`),
              QuizBank.textTranslation(`La de usuario se guarda en known_hosts`, `La d'usuari es guarda a known_hosts`)], [0])
          ]}
        ]
      }
    ]
  });
})();
