import React from 'react';

import { ChangelogLink, HomeLink, PostscriptOn, SupportEmail, WrittenOn } from '../LetterParts';

// Spanish, translated from the Korean original (ko.tsx). The features have the extension's own names.
export default function Body() {
  return (
    <>
      <p>Hola, soy Jerry, el creador de Firexport.</p>

      <p>
        Publiqué Firexport por primera vez en julio de 2024. No empezó como nada grandioso. Usando Firebase console me
        topé con algo que me resultaba incómodo, se me ocurrió una idea y, con ayuda de la IA, la convertí en Firexport
        casi de un día para otro. Fue más un impulso que un plan.
      </p>

      <p>
        Pero al publicarlo descubrí que no era el único al que le molestaba. Al ver a la gente instalarlo, pagar por él
        y escribirme, entendí que Firexport había resuelto un problema muy concreto que la gente de verdad quería ver
        resuelto.
      </p>

      <p>
        Siendo sincero, después las cosas fueron un poco distintas. Crearlo al principio fue muy divertido, pero con el
        tiempo las ganas de cambiar algo fueron disminuyendo y el esfuerzo de cambiarlo fue creciendo. No estaba seguro
        de poder implementar lo que tenía en mente, ni de que fuera a funcionar bien si lo hacía, y a medida que mi
        trabajo se volvía más exigente, cada vez me quedaba menos tiempo para Firexport. Así, durante uno o dos años,
        Firexport se quedó en el estado de «funciona, así que mejor no tocarlo».
      </p>

      <p>
        Lo que cambió las cosas fue la IA. A medida que la IA avanzaba rápidamente, el esfuerzo de crear y corregir
        cosas se redujo notablemente, y gracias a eso volví a disfrutar desarrollando Firexport. Y llegó otro cambio
        positivo que no esperaba: con menos energía puesta en la implementación, tuve espacio para pensar en qué
        construir. Pude dar un paso atrás y mirar con más perspectiva, razonar de forma más objetiva sobre lo que la
        gente realmente quiere y hacer pequeños experimentos.
      </p>

      <p>
        Esta carta es el resultado de esa reflexión. Antes de publicar más funciones, quería contar primero por escrito
        hacia dónde voy.
      </p>

      <p>
        <strong>
          Firexport pasará de ser «una extensión que exporta» a ser «una extensión que llena los huecos que deja
          Firebase console».
        </strong>
      </p>

      <p>
        De hecho, el cambio ya ha empezado. En las últimas semanas he añadido discretamente funciones como el Medidor
        de lecturas, que cuenta las lecturas que hace la consola mientras exploras Firestore; Consultas rápidas, que
        ejecuta en uno o dos clics un orden o un filtro que usas a menudo; y un compilador de consultas para las bases
        de datos Enterprise, que solo tienen un editor de código. Todas son cosas que, usando la consola, me hicieron
        pensar «¿por qué no existe esto?». Y queda mucho más que todavía no he publicado. Lo que viene te va a gustar.
      </p>

      <p>
        Lo que imagino como destino de Firexport es «The missing toolkit for Firebase console». Antes había
        aplicaciones de escritorio que sustituían la consola por completo para suplir lo que le faltaba. Puede que
        Firexport acabe ocupando un lugar parecido. La diferencia es que no hace falta salir de la consola: está dentro
        de la consola que ya usas, en forma de extensión de Chrome.
      </p>

      <p>
        Si quieres saber qué hay de nuevo, por ahora consulta primero las <ChangelogLink>novedades</ChangelogLink>.
        Todavía no pienso incluirlo en la página de inicio. Creo que es mejor que puedas probar las cosas tú mismo,
        aunque sea poco a poco, que planificarlo todo a la perfección y lanzarlo de una vez. Seguiré avanzando en la
        dirección que me he marcado y, cuando tome forma, lo lanzaré como versión oficial y renovaré también la página
        de inicio.
      </p>

      <p>
        Los precios también van a cambiar. Probablemente pasen del pago único actual a un modelo de suscripción. Lo
        anunciaré en las novedades en cuanto esté decidido. Hay algo que puedo prometer ya:{' '}
        <strong>
          si ya compraste la licencia De por vida, podrás seguir usando Firexport de por vida después del cambio de
          precios, con todas las funciones que se añadan a partir de ahora.
        </strong>
      </p>

      <p>
        Últimamente vuelvo a disfrutar creando Firexport como al principio. Ojalá esa alegría también te llegue a ti.
        Si algo te resulta incómodo al usarlo, o te descubres pensando «ojalá la consola tuviera esto», escríbeme
        cuando quieras a <SupportEmail />. Cada uno de esos correos es la mejor pista que tengo para decidir hacia dónde
        va Firexport.
      </p>

      <p>Gracias.</p>

      <p>
        Jerry
        <br />
        <WrittenOn />
      </p>

      <hr />

      <p>
        <strong>
          P. D. (<PostscriptOn />)
        </strong>{' '}
        Todo lo que cuento en esta carta se cumplió. Firexport se convirtió en las herramientas que le faltaban a la
        consola y, como prometí, renové la <HomeLink>página de inicio</HomeLink>. Los precios quedaron en una licencia
        De por vida para uso personal y un plan mensual para equipos (próximamente), y quienes compraron la licencia De
        por vida siguen teniendo todas las funciones. Dejo esta carta aquí como registro de dónde empezó todo.
      </p>
    </>
  );
}
