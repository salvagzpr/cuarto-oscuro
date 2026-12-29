# Funcionamiento

- **Hoy:** cada proceso tiene un periodo en meses. La siguiente fecha es la última vez más el periodo; si nunca se ha hecho, la «primera fecha». La copia pierde contraste según se acerca. «Anotar como hecho» crea una línea en el cuaderno, y de ahí sale la última fecha.
- **Fotos por comparar:** cada llegada queda en la cubeta hasta marcarla como comparada.
- **Tareas:** agrupadas por carrete, con pasos opcionales separados por `|`. La casilla marca el siguiente paso; en la ficha se marca cualquiera. Al completarla se anota en el cuaderno.
- **Cuaderno:** notas propias y lo hecho. Una nota se puede convertir en tarea.
- **Google Calendar:** abre un evento ya relleno; lo guarda el usuario.
- **Guardado:** primero en el dispositivo y después en la hoja. Sin cobertura queda en cola. Si dos dispositivos cambian la misma ficha, gana el último en enviar.

## Hoja

Pestañas «Procesos», «Tareas», «Fotos nuevas» y «Cuaderno». Las columnas se pueden mover, no renombrar.

## Seguridad

El script solo alcanza su hoja (`spreadsheets.currentonly`). Quien tenga el enlace personal puede ver y cambiar los datos. Para anularlo: borrar la propiedad CLAVE, ejecutar `preparar` y después `verEnlace`.
