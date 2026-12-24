import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        El 23 de diciembre de 2026, el código de Firexport se publicó en GitHub. La extensión funciona igual que
        antes, y Free y Pro no cambian. Hay dos novedades: cualquiera puede leer el código, y los errores, las ideas y
        las preguntas tienen un lugar público.
      </p>

      <RepositoryButton />

      <h2 id="public">Qué es público</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>: la extensión. El código de todas las funciones,
          incluido Pro, está bajo la <Ext href={SRC.license}>GPL-3.0</Ext> o posterior.
        </li>
        <li>
          <Ext href={SRC.landing}>firexport/landing</Ext>: el sitio web que estás leyendo. El código está bajo la GPL;
          los textos y las imágenes, no.
        </li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext>: la función de servidor que recibe un aviso cuando la
          consola de Firebase cambia y Firexport ya no puede leer alguna parte.
        </li>
      </ul>

      <h2 id="check">Qué puedes comprobar por tu cuenta</h2>

      <p>
        Firexport funciona dentro de la consola de Firebase, justo al lado de tus datos. Ahora puedes comprobar en el
        código qué hace allí.
      </p>

      <ul>
        <li><Ext href={SRC.analytics}>Qué envía</Ext>: todos los datos de uso, con el código que los envía.</li>
        <li><Ext href={SRC.architecture}>Cómo funciona</Ext>: qué hace cada parte y qué se pasan entre ellas.</li>
        <li>
          <Ext href={SRC.security}>¿Encontraste una vulnerabilidad?</Ext> Avisa en privado, no en un issue público.
        </li>
      </ul>

      <h2 id="plans">Free y Pro siguen igual</h2>

      <p>
        Los dos planes tienen las mismas funciones. Free funciona en un proyecto activo, y Pro, con un pago único, en
        todos. El código que comprueba Pro también está en el repositorio. Comprar Pro es lo que paga el trabajo en
        Firexport.
      </p>

      <p>
        También puedes <Ext href={SRC.build}>compilarla tú mismo</Ext>. Tu propia versión se llama “Firexport
        (unofficial build)”, no envía datos de uso y no se conecta a los servidores de Firexport. Tampoco tiene inicio
        de sesión con Google, así que las funciones que lo necesitan, como las importaciones y el historial de
        documentos, solo funcionan si creas tu propio cliente de OAuth.
      </p>

      <h2 id="feedback">Los comentarios ahora van a GitHub Issues</h2>

      <p>
        GitHub Issues sustituye al formulario de comentarios. Todos pueden ver qué pasó con cada aviso, y quien tenga
        el mismo problema puede sumarse. Puedes escribir en español.
      </p>

      <ul>
        <li><Ext href={SRC.bug}>Informar de un error</Ext></li>
        <li><Ext href={SRC.idea}>Sugerir una idea</Ext></li>
        <li><Ext href={SRC.question}>Hacer una pregunta</Ext></li>
      </ul>

      <p>Si <Ext href={SRC.issues}>alguien ya lo publicó</Ext>, dale un 👍.</p>

      <p>Los issues son públicos. Para una compra o una clave de licencia, escribe a <SupportEmail />.</p>

      <h2 id="contribute">Participa</h2>

      <p>
        Los pull requests son bienvenidos, aunque solo corrijan una traducción que suena rara. En{' '}
        <Ext href={SRC.contributing}>CONTRIBUTING.md</Ext> se explica cómo empezar. Una estrella en el repositorio
        ayuda a que otros desarrolladores de Firebase encuentren Firexport.
      </p>
    </>
  );
}
