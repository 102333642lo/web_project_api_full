 Proyecto 19 — Around the U.S.
Cada usuario puede editar su perfil, añadir tarjetas, eliminar sus propias tarjetas y dar o quitar likes

Enlaces del proyecto:

Página web: https://www.euutripelten.chickenkiller.com

API: https://api.euutripelten.chickenkiller.com

Estructura del proyecto
.git
backend/  servidor Express, API, modelos, controladores, rutas y  middlewares.
frontend/ aplicación React.

En este proyecto también tuvimos que hacer que nuestra página funcionara en Internet y no solo en nuestro ordenador.
Primero creamos un servidor y pusimos allí el backend. También configuramos un dominio para que se pudiera entrar a nuestra página desde Internet
Después conectamos el frontend con el backend, configuramos Nginx y HTTPS y usamos PM2 para que el servidor siguiera funcionando y se reiniciara si daba algún problema.

Cuando ya estaba todo listo, subimos la página y comprobamos que funcionara bien: el registro, el inicio de sesión, los cambios en el perfil, la creación de tarjetas y los likes.

Proyecto 18

Los usuarios pueden registrarse, iniciar sesión y acceder a su perfil personal. También pueden ver alertas de error si ocurre algún problema al registrarse o una alerta de confirmación cuando el registro se realiza correctamente.

Funcionalidades

Registro de nuevos usuarios e inicio de sesión.

Autenticación mediante tokens JWT.

Visualización del correo electrónico con el que el usuario inició sesión.

Menú de navegación para dispositivos móviles con el correo del usruario y el Botón para cerrar sesión.


