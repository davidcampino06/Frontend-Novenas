import { gozos } from './novenaContent'

/**
 * Letras de villancicos tradicionales (de dominio público).
 * Las canciones modernas con derechos de autor no traen letra: se cantan con el video.
 * Cada estrofa es un bloque; `chorus: true` marca el coro para resaltarlo.
 */
export type Stanza = { text: string; chorus?: boolean }
export type Lyrics = { note?: string; stanzas: Stanza[] }

const coro = (text: string): Stanza => ({ text, chorus: true })
const verso = (text: string): Stanza => ({ text })

/** Estrofas de los gozos en versos cortos, como se cantan (mismo texto de la novena). */
const GOZOS_CANTADOS = [
  '¡Oh Sapiencia suma\ndel Dios soberano,\nque a infantil alcance\nte rebajas sacro!\n¡Oh Divino Niño,\nven para enseñarnos\nla prudencia que hace\nverdaderos sabios!',
  '¡Oh Adonai potente\nque a Moisés hablando,\nde Israel al pueblo\ndiste los mandatos!\n¡Ah! ven prontamente\npara rescatarnos,\ny que un Niño débil\nmuestre fuerte brazo!',
  '¡Oh raíz sagrada\nde Jesé, que en lo alto\npresentas al orbe\ntu fragante nardo!\n¡Dulcísimo Niño\nque has sido llamado\nlirio de los valles,\nbella flor del campo!',
  '¡Llave de David\nque abre al desterrado\nlas cerradas puertas\nde regio palacio!\n¡Sácanos, oh Niño,\ncon tu blanca mano,\nde la cárcel triste\nque labró el pecado!',
  '¡Oh lumbre de Oriente,\nsol de eternos rayos,\nque entre las tinieblas\ntu esplendor veamos!\n¡Niño tan precioso,\ndicha del cristiano,\nluzca la sonrisa\nde tus dulces labios!',
  '¡Espejo sin mancha,\nSanto de los santos,\nsin igual imagen\ndel Dios Soberano!\n¡Borra nuestras culpas,\nsalva al desterrado\ny, en forma de Niño,\nda al mísero amparo!',
  '¡Rey de las naciones,\nEmmanuel preclaro,\nde Israel anhelo,\nPastor del rebaño!\n¡Niño que apacientas\ncon suave cayado\nya la oveja arisca,\nya el cordero manso!',
  '¡Ábranse los cielos\ny llueva de lo alto\nbienhechor rocío,\ncomo riego santo!\n¡Ven, hermoso Niño,\nven, Dios humanado!\n¡Luce, hermosa estrella!\n¡Brota, flor del campo!',
  '¡Ven, que ya María\npreviene sus brazos,\ndo su Niño vean,\nen tiempo cercano!\n¡Ven, que ya José,\ncon anhelo sacro,\nse dispone a hacerse\nde tu amor sagrario!',
  '¡Del débil auxilio,\ndel doliente amparo,\nconsuelo del triste,\nluz del desterrado!\n¡Vida de mi vida,\nmi Dueño adorado,\nmi constante amigo,\nmi divino hermano!',
  '¡Véante mis ojos\nde Ti enamorados!\n¡Bese ya tus plantas!\n¡Bese ya tus manos!\n¡Prosternado en tierra,\nte tiendo los brazos,\ny aún más que mis frases\nte dice mi llanto!',
]

/** Dulce Jesús mío: el coro, y después de cada estrofa de los gozos, otra vez el coro. */
function dulceJesusMio(): Stanza[] {
  const chorus = gozos[0]!
  return [
    coro(chorus),
    ...GOZOS_CANTADOS.flatMap((text) => [verso(text), coro(chorus)]),
    verso('¡Ven, Salvador nuestro,\npor quien suspiramos,\nven a nuestras almas,\nven, no tardes tanto!'),
  ]
}

export const lyrics: Record<string, Lyrics> = {
  'Noche de paz': {
    stanzas: [
      verso('Noche de paz, noche de amor,\ntodo duerme en derredor.\nEntre los astros que esparcen su luz,\nbella anunciando al niñito Jesús,\nbrilla la estrella de paz,\nbrilla la estrella de paz.'),
      verso('Noche de paz, noche de amor,\ntodo duerme en derredor.\nSolo velan en la oscuridad\nlos pastores que en el campo están\ny la estrella de Belén,\ny la estrella de Belén.'),
      verso('Noche de paz, noche de amor,\ntodo duerme en derredor.\nSobre el santo niño Jesús\nuna estrella esparce su luz;\nbrilla sobre el Rey,\nbrilla sobre el Rey.'),
    ],
  },
  'A la nanita nana': {
    stanzas: [
      coro('A la nanita nana, nanita ea, nanita ea,\nmi Jesús tiene sueño, bendito sea, bendito sea.'),
      verso('Fuentecilla que corres clara y sonora,\nruiseñor que en la selva cantando lloras,\ncallad mientras la cuna se balancea,\na la nanita nana, nanita ea.'),
      coro('A la nanita nana, nanita ea, nanita ea,\nmi Jesús tiene sueño, bendito sea, bendito sea.'),
      verso('Manojito de rosas y de alelíes,\n¿qué es lo que estás soñando que te sonríes?\n¿Cuáles son tus sueños? Dilo, alma mía.\nMas, ¿qué es lo que murmuras? Eucaristía.'),
      coro('A la nanita nana, nanita ea, nanita ea,\nmi Jesús tiene sueño, bendito sea, bendito sea.'),
      verso('Pajaritos y fuentes, auras y brisas,\nrespetad ese sueño y esas sonrisas;\ncallad mientras la cuna se balancea,\nque el Niño está soñando, bendito sea.'),
    ],
  },
  Tutaina: {
    stanzas: [
      coro('Tutaina tuturumá,\ntutaina tuturumaina,\ntutaina tuturumá, turumá,\ntutaina tuturumaina.'),
      verso('Los pastores de Belén\nvienen a adorar al Niño;\nla Virgen y San José\nlos reciben con cariño.'),
      coro('Tutaina tuturumá,\ntutaina tuturumaina,\ntutaina tuturumá, turumá,\ntutaina tuturumaina.'),
      verso('Tres reyes vienen también\ncon incienso, mirra y oro\na ofrendar a Dios su bien\ncomo el más grande tesoro.'),
      coro('Tutaina tuturumá,\ntutaina tuturumaina,\ntutaina tuturumá, turumá,\ntutaina tuturumaina.'),
      verso('Vamos todos a cantar\ncon amor y alegría,\nporque acaba de llegar\nde los cielos el Mesías.'),
      coro('Tutaina tuturumá,\ntutaina tuturumaina,\ntutaina tuturumá, turumá,\ntutaina tuturumaina.'),
    ],
  },
  'Los peces en el río': {
    stanzas: [
      verso('La Virgen está lavando\ny tendiendo en el romero;\nlos pajaritos cantando\ny el romero floreciendo.'),
      coro('Pero mira cómo beben los peces en el río,\npero mira cómo beben por ver a Dios nacido.\nBeben y beben y vuelven a beber,\nlos peces en el río por ver a Dios nacer.'),
      verso('La Virgen se está peinando\nentre cortina y cortina;\nlos cabellos son de oro\ny el peine de plata fina.'),
      coro('Pero mira cómo beben los peces en el río,\npero mira cómo beben por ver a Dios nacido.\nBeben y beben y vuelven a beber,\nlos peces en el río por ver a Dios nacer.'),
      verso('La Virgen lava pañales\ny los tiende en el romero;\nlos pajarillos cantaban\ny el agua se iba riendo.'),
      coro('Pero mira cómo beben los peces en el río,\npero mira cómo beben por ver a Dios nacido.\nBeben y beben y vuelven a beber,\nlos peces en el río por ver a Dios nacer.'),
    ],
  },
  'Campana sobre campana': {
    stanzas: [
      verso('Campana sobre campana,\ny sobre campana una;\nasómate a la ventana,\nverás al Niño en la cuna.'),
      coro('Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nuevas me traéis?'),
      verso('Recogido tu rebaño,\n¿a dónde vas, pastorcillo?\nVoy a llevar al portal\nrequesón, manteca y vino.'),
      coro('Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nuevas me traéis?'),
      verso('Campana sobre campana,\ny sobre campana dos;\nasómate a esa ventana,\nporque está naciendo Dios.'),
      coro('Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nuevas me traéis?'),
      verso('Caminando a medianoche,\n¿dónde caminas, pastor?\nLe llevo al Niño que nace,\ncomo a Dios, mi corazón.'),
      coro('Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nuevas me traéis?'),
    ],
  },
  'Antón tiruliruliru': {
    stanzas: [
      coro('Antón tiruliruliru,\nAntón tirulirulá,\nJesús al pesebre\nvamos a adorar. (bis)'),
      verso('Duérmete, niño chiquito,\nque la noche viene ya;\ncierra pronto tus ojitos,\nque el viento te arrullará.'),
      coro('Antón tiruliruliru,\nAntón tirulirulá,\nJesús al pesebre\nvamos a adorar. (bis)'),
      verso('Duérmete, niño chiquito,\nque tu madre velará;\ncierra pronto tus ojitos,\nporque la entristecerás.'),
      coro('Antón tiruliruliru,\nAntón tirulirulá,\nJesús al pesebre\nvamos a adorar. (bis)'),
    ],
  },
  'Dulce Jesús mío': {
    note: 'Es el canto de los gozos de la novena: después de cada estrofa se repite el coro.',
    stanzas: dulceJesusMio(),
  },
}

export const lyricsFor = (title: string): Lyrics | undefined => lyrics[title]
