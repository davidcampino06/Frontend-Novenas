export type NovenaSection = 'opening' | 'initial' | 'day' | 'mary' | 'jose' | 'gozos' | 'child' | 'songs'

/** Oraciones básicas, por si alguien no se las sabe de memoria. */
export const basicPrayers = {
  padrenuestro: {
    title: 'Padrenuestro',
    text: `Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.`,
  },
  avemaria: {
    title: 'Avemaría',
    text: `Dios te salve, María, llena eres de gracia; el Señor está contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.`,
  },
  gloria: {
    title: 'Gloria al Padre',
    text: `Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.`,
  },
} as const

export type BasicPrayer = keyof typeof basicPrayers

export const commonPrayers: Record<'initial' | 'mary' | 'jose' | 'child', { title: string; text: string; note: string; extras: BasicPrayer[] }> = {
  initial: {
    title: 'Oración para todos los días',
    text: `Benignísimo Dios de infinita caridad, que tanto amasteis a los hombres, que les disteis en vuestro Hijo la mejor prenda de vuestro amor, para que hecho hombre en las entrañas de una Virgen, naciese en un pesebre para nuestra salud y remedio; yo, en nombre de todos los mortales, os doy infinitas gracias por tan soberano beneficio. En retorno de él os ofrezco la pobreza, humildad y demás virtudes de vuestro Hijo humanado, suplicándoos por sus divinos méritos, por las incomodidades con que nació y por las tiernas lágrimas que derramó en el pesebre, dispongáis nuestros corazones con humildad profunda, con amor encendido, con tal desprecio de todo lo terreno, que Jesús recién nacido tenga en ellos su cuna y more eternamente. Amén.`,
    note: 'Se reza tres veces el Gloria al Padre.',
    extras: ['gloria'],
  },
  mary: {
    title: 'Oración a la Santísima Virgen',
    text: `Soberana María, que por vuestras grandes virtudes y especialmente por vuestra humildad, merecisteis que todo un Dios os escogiese por madre suya: os suplico que Vos misma preparéis y dispongáis mi alma y la de todos los que en este tiempo hiciesen esta novena, para el nacimiento espiritual de vuestro adorado Hijo. ¡Oh dulcísima Madre! Comunicadme algo del profundo recogimiento y divina ternura con que le aguardasteis Vos, para que nos hagáis menos indignos de verle, amarle y adorarle por toda la eternidad. Amén.`,
    note: 'Se reza tres veces el Avemaría.',
    extras: ['avemaria'],
  },
  jose: {
    title: 'Oración a San José',
    text: `¡Oh Santísimo José esposo de María y padre adoptivo de Jesús! Infinitas gracias doy a Dios porque os escogió para tan soberanos misterios y os adornó con todos los dones proporcionados a tan excelente grandeza. Os ruego, por el amor que tuvisteis al Divino Niño, me abraséis en fervorosos deseos de verle y recibirle sacramentalmente, mientras en su divina Esencia le veo y le gozo en el cielo. Amén.`,
    note: 'Se reza un Padrenuestro, un Avemaría y un Gloria al Padre.',
    extras: ['padrenuestro', 'avemaria', 'gloria'],
  },
  child: {
    title: 'Oración al Niño Jesús',
    text: `Acordáos ¡oh dulcísimo Niño Jesús!, que dijisteis a la venerable Margarita del Santísimo Sacramento, y en persona suya a todos vuestros devotos estas palabras tan consoladoras para nuestra pobre humanidad agobiada y doliente: “Todo lo que quieras pedir, pídelo por los méritos de mi infancia y nada te será negado”. Llenos de confianza en Vos, oh Jesús, que sois la misma verdad, venimos a exponeros toda nuestra miseria. Ayudadnos a llevar una vida santa, para conseguir una eternidad bienaventurada. Concedednos por los méritos infinitos de vuestra encarnación y de vuestra infancia, la gracia de la cual necesitamos tanto. Nos entregamos a Vos, ¡oh Niño omnipotente! seguros de que no quedará frustrada nuestra esperanza y de que en virtud de vuestra divina promesa, acogeréis y despacharéis favorablemente nuestra súplica. Amén.`,
    note: 'Se reza tres veces el Gloria al Padre.',
    extras: ['gloria'],
  },
}

/** Inicio de la novena: señal de la cruz y acto de contrición. */
export const opening = {
  title: 'Señal de la cruz y acto de contrición',
  cross: `Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor, Dios nuestro. En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.`,
  contrition: `Señor mío Jesucristo, Dios y hombre verdadero, Creador, Padre y Redentor mío; por ser Vos quien sois, bondad infinita, y porque os amo sobre todas las cosas, me pesa de todo corazón haberos ofendido; también me pesa porque podéis castigarme con las penas del infierno. Ayudado de vuestra divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén.`,
}

export const gozos = [
  `Dulce Jesús mío\nmi Niño adorado,\n¡Ven a nuestras almas!\n¡Ven no tardes tanto!`,
  `¡Oh Sapiencia suma del Dios soberano, que a infantil alcance te rebajas sacro!\n¡Oh Divino Niño, ven para enseñarnos la prudencia que hace verdaderos sabios!`,
  `¡Oh Adonai potente que a Moisés hablando, de Israel al pueblo diste los mandatos!\n¡Ah! ven prontamente para rescatarnos, y que un Niño débil muestre fuerte brazo!`,
  `¡Oh raíz sagrada de Jesé, que en lo alto presentas al orbe tu fragante nardo!\n¡Dulcísimo Niño que has sido llamado lirio de los valles, bella flor del campo!`,
  `¡Llave de David que abre al desterrado las cerradas puertas de regio palacio!\n¡Sácanos, oh Niño con tu blanca mano, de la cárcel triste que labró el pecado!`,
  `¡Oh lumbre de Oriente, sol de eternos rayos, que entre las tinieblas tu esplendor veamos!\n¡Niño tan precioso, dicha del cristiano, luzca la sonrisa de tus dulces labios!`,
  `¡Espejo sin mancha, Santo de los santos, sin igual imagen del Dios Soberano!\n¡Borra nuestras culpas, salva al desterrado y, en forma de Niño, da al mísero amparo!`,
  `¡Rey de las naciones, Emmanuel preclaro, de Israel anhelo, Pastor del rebaño!\n¡Niño que apacientas con suave cayado ya la oveja arisca, ya el cordero manso!`,
  `¡Ábranse los cielos y llueva de lo alto bienhechor rocío, como riego santo!\n¡Ven hermoso Niño, ven Dios humanado! ¡Luce hermosa estrella, brota, flor del campo!`,
  `¡Ven, que ya María previene sus brazos, do su Niño vean, en tiempo cercano!\n¡Ven, que ya José, con anhelo sacro, se dispone a hacerse de tu amor sagrario!`,
  `¡Del débil auxilio, del doliente amparo, consuelo del triste, luz del desterrado!\n¡Vida de mi vida, mi Dueño adorado, mi constante amigo, mi divino hermano!`,
  `¡Véante mis ojos de Ti enamorados! ¡Bese ya tus plantas! ¡Bese ya tus manos!\n¡Prosternado en tierra, te tiendo los brazos, y aún más que mis frases te dice mi llanto!`,
  `¡Ven, Salvador nuestro, por quien suspiramos, ven a nuestras almas, ven no tardes tanto!`,
]

/** Consideraciones tradicionales de la Novena de Aguinaldos, texto completo. */
export const considerations = [
  {
    day: 1,
    title: 'Consideración del primer día',
    text: `En el principio de los tiempos el Verbo reposaba en el seno de su Padre, en lo más alto de los cielos; allí era la causa, a la par que el modelo de toda la creación. En esas profundidades de una incalculable eternidad permanecía el Niño de Belén antes de que se dignara bajar a la tierra y tomara visiblemente posesión de la gruta de Belén. Allí es donde debemos buscar sus principios, que jamás han comenzado; de allí debemos datar la genealogía del Eterno, que no tiene antepasados, y contemplar la vida de complacencia infinita que allí llevaba.

La vida del Verbo Eterno en el seno de su Padre era una vida maravillosa y, sin embargo, ¡misterio sublime!, busca otra morada, una mansión creada. No era porque en su mansión eterna faltase algo a su infinita felicidad, sino porque su misericordia infinita anhelaba la redención y la salvación del género humano, que sin Él no podría verificarse.

El pecado de Adán había ofendido a Dios, y esa ofensa infinita no podía ser condonada sino por los méritos del mismo Dios. La raza de Adán había desobedecido y merecido un castigo eterno; era, pues, necesario para salvarla y satisfacer su culpa, que Dios, sin dejar el cielo, tomase la forma del hombre sobre la tierra y, con la obediencia a los designios de su Padre, expiase aquella desobediencia, ingratitud y rebeldía.

Era necesario, en las miras de su amor, que tomase la forma, las debilidades e ignorancias sistemáticas del hombre; que creciese, para darle crecimiento espiritual; que sufriese, para enseñarle a morir a sus pasiones y a su orgullo. Y por eso el Verbo Eterno, ardiendo en deseos de salvar al hombre, resolvió hacerse hombre también y así redimir al culpable.`,
  },
  {
    day: 2,
    title: 'Consideración del segundo día',
    text: `El Verbo Eterno se halla a punto de tomar su naturaleza creada en la santa casa de Nazaret, en donde moraban María y José. Cuando la sombra del decreto divino vino a deslizarse sobre ella, María estaba sola y engolfada en la oración. Pasaba las silenciosas horas de la noche en la unión más estrecha con Dios; y mientras oraba, el Verbo tomó posesión de su morada creada. Sin embargo, no llegó inopinadamente: antes de presentarse envió un mensajero, que fue el Arcángel San Gabriel, para pedir a María de parte de Dios su consentimiento para la encarnación. El Creador no quiso efectuar este gran misterio sin la aquiescencia de su criatura.

Aquel momento fue muy solemne: era potestativo en María rehusar... ¡Con qué adorables delicias, con qué inefable complacencia aguardaría la Santísima Trinidad a que María abriese los labios y pronunciase el «sí», que debió ser suave melodía para sus oídos, y con el cual se conformaba su profunda humildad a la omnipotente voluntad divina! La Virgen Inmaculada ha dado su asentimiento. El Arcángel ha desaparecido. Dios se ha revestido de una naturaleza creada; la voluntad eterna está cumplida y la creación completa. En las regiones del mundo angélico estalla el júbilo inmenso, pero la Virgen María ni lo oía ni le hubiese prestado atención. Tenía inclinada la cabeza y su alma estaba sumida en un silencio que se asemejaba al de Dios.

El Verbo se había hecho carne y, aunque todavía invisible para el mundo, habitaba ya entre los hombres, a quienes su inmenso amor había venido a rescatar. No era ya solo el Verbo Eterno: era el Niño Jesús revestido de la apariencia humana, y justificando ya el elogio que de Él han hecho todas las generaciones al llamarle el más hermoso de los hijos de los hombres.`,
  },
  {
    day: 3,
    title: 'Consideración del tercer día',
    text: `Así había comenzado su vida encarnada el Niño Jesús. Consideremos el alma gloriosa y el santo cuerpo que había tomado, adorándolos profundamente. Admirando en primer lugar el alma de ese Divino Niño, consideremos en ella la plenitud de su gracia santificadora; la de su ciencia beatífica, por la cual desde el primer momento de su vida vio la divina Esencia más claramente que todos los ángeles, y leyó lo pasado y lo porvenir con todos sus arcanos conocimientos. No supo por adquisición nada que no supiese por infusión desde el primer momento de su ser; pero Él adoptó todas las enfermedades de nuestra naturaleza a que dignamente podía someterse, aun cuando no fuese necesario para la grande obra que debía cumplir.

Pidámosle que sus divinas facultades suplan la debilidad de las nuestras y les den nueva energía; que su memoria nos enseñe a recordar sus beneficios, su entendimiento a pensar en Él, su voluntad a no hacer sino lo que Él quiere y en servicio suyo.

Del alma del Niño Jesús pasemos ahora a su cuerpo, que era un mundo de maravillas, una obra maestra de la mano de Dios. No era, como el nuestro, una traba para el alma; era, por el contrario, un nuevo elemento de santidad. Quiso que fuese pequeño y débil como el de los niños, y sujeto a todas las incomodidades de la infancia, para asemejarse más a nosotros y participar de nuestras humillaciones. El Espíritu Santo formó ese cuerpecito divino con tal delicadeza y tal capacidad de sentir, que pudiese sufrir con exceso para cumplir la grande obra de nuestra redención.

La belleza de ese cuerpo divino fue superior a cuanto se ha imaginado jamás; la divina sangre que por sus venas empezó a circular desde el momento de la encarnación es la que lava todas las manchas del mundo culpable. Pidámosle que lave las nuestras en el sacramento de la penitencia, para que el día de su Navidad nos encuentre purificados, perdonados y dispuestos a recibirle con amor y provecho espiritual.`,
  },
  {
    day: 4,
    title: 'Consideración del cuarto día',
    text: `Desde el seno de su Madre comenzó el Niño Jesús a poner en práctica su entera sumisión a Dios, que continuó sin la menor interrupción durante toda su vida. Adoraba a su Eterno Padre, le amaba, se sometía a su voluntad; aceptaba con resignación el estado en que se hallaba, conociendo toda su debilidad, toda su humillación, todas sus incomodidades. ¿Quién de nosotros quisiera retroceder a un estado semejante con el pleno goce de la razón y de la reflexión? ¿Quién pudiera sostener a sabiendas un martirio tan prolongado, tan penoso de todas maneras? Por ahí entró el Divino Niño en su dolorosa y humilde carrera; así empezó a anonadarse delante de su Padre, a enseñarnos lo que Dios merece por parte de su criatura, a expiar nuestro orgullo, origen de todos nuestros pecados, y a hacernos sentir toda la criminalidad y desórdenes del orgullo.

Si deseamos hacer una verdadera oración, empecemos por formarnos de ella una exacta idea contemplando al Niño en el seno de su Madre. El Divino Niño ora, y ora del modo más excelente. No habla, no medita ni se deshace en tiernos afectos. Su mismo estado, aceptado con la intención de honrar a Dios, es su oración, y ese estado expresa altamente todo lo que Dios merece y de qué modo quiere ser adorado por nosotros.

Unámonos a las oraciones del Niño Dios en el seno de María; unámonos a su profundo abatimiento, y sea este el primer afecto de nuestro sacrificio a Dios. Démonos a Dios, no para ser algo, como lo pretende continuamente nuestra vanidad, sino para ser nada, para quedar eternamente consumidos y anonadados, para renunciar a la estimación de nosotros mismos, a todo cuidado de nuestra grandeza, aunque sea espiritual, a todo movimiento de vanagloria. Desaparezcamos a nuestros propios ojos, y que Dios solo sea todo para nosotros.`,
  },
  {
    day: 5,
    title: 'Consideración del quinto día',
    text: `Ya hemos visto la vida que llevaba el Niño Jesús en el seno de su purísima Madre; veamos hoy la vida que llevaba también María durante el mismo espacio de tiempo. Necesidad hay de que nos detengamos en ella si queremos comprender, en cuanto es posible a nuestra limitada capacidad, los sublimes misterios de la Encarnación y el modo como hemos de corresponder a ellos.

María no cesaba de suspirar por el momento en que gozaría de esa visión beatífica terrestre: la faz de Dios encarnado. Estaba a punto de ver aquella faz humana que debía iluminar el cielo durante toda la eternidad. Iba a leer el amor filial en aquellos mismos ojos cuyos rayos deberían esparcir para siempre la felicidad en millones de elegidos. Iba a ver aquel rostro todos los días, a todas horas, a cada instante, durante muchos años. Iba a verle en la ignorancia aparente de la infancia, en los encantos particulares de la juventud y en la serenidad reflexiva de la edad madura... Haría todo lo que quisiese de aquella faz divina; podría estrecharla contra la suya con toda la libertad del amor materno; cubrir de besos los labios que deberían pronunciar la sentencia de todos los hombres; contemplarla a su gusto, dormida o despierta, hasta que la hubiese aprendido de memoria... ¡Cuán ardientemente deseaba ese día!

Tal era la expectativa de María... Era inaudita en sí misma, mas no por eso dejaba de ser el tipo magnífico de toda la vida cristiana. No nos contentemos con admirar a Jesús residiendo en María, sino pensemos que en nosotros también reside por esencia, potencia y presencia.

Sí, Jesús nace continuamente en nosotros y de nosotros, por las buenas obras que nos hace capaces de cumplir y por nuestra cooperación a la gracia; de manera que el alma del que se halla en gracia es un seno perpetuo de María, un Belén interior sin fin. Después de la comunión, Jesús habita en nosotros durante algunos instantes, real y sustancialmente, como Dios y como hombre, porque el mismo Niño que estaba en María está también en el Santísimo Sacramento. ¿Qué es todo esto sino una participación de la vida de María durante esos maravillosos meses, y una expectativa llena de delicias como la suya?`,
  },
  {
    day: 6,
    title: 'Consideración del sexto día',
    text: `Jesús había sido concebido en Nazaret, domicilio de José y María, y allí era de creerse que había de nacer, según todas las probabilidades. Mas Dios lo tenía dispuesto de otra manera, y los profetas habían anunciado que el Mesías nacería en Belén de Judá, ciudad de David. Para que se cumpliese esta predicción, Dios se sirvió de un medio que no parecía tener ninguna relación con este objeto, a saber: la orden dada por el emperador Augusto de que todos los súbditos del Imperio romano se empadronasen en el lugar de donde eran originarios. María y José, como descendientes que eran de David, no estaban dispensados de ir a Belén. Ni la situación de la Virgen Santísima, ni la necesidad en que estaba José del trabajo diario que les aseguraba la subsistencia, pudo eximirles de este largo y penoso viaje, en la estación más rigurosa e incómoda del año.

No ignora Jesús en qué lugar debe nacer, e inspira a sus padres que se entreguen a la Providencia, y que de esta manera concurran inconscientemente a la ejecución de sus designios. Almas interiores, observad este manejo del Divino Niño, porque es el más importante de la vida espiritual: aprended que quien se ha entregado a Dios ya no ha de pertenecerse a sí mismo, ni ha de querer a cada instante sino lo que Dios quiera para él, siguiéndole ciegamente aun en las cosas exteriores, tales como el cambio de lugar, dondequiera que le plazca conducirle.

Ocasión tendréis de observar esta dependencia y fidelidad inviolable en toda la vida de Jesucristo, y este es el punto en el cual se han esmerado en imitarle los santos y las almas verdaderamente interiores, renunciando absolutamente a su propia voluntad.`,
  },
  {
    day: 7,
    title: 'Consideración del séptimo día',
    text: `Representémonos el viaje de María y José hacia Belén, llevando consigo, aún no nacido, al Creador del universo hecho hombre. Contemplemos la humildad y la obediencia de ese Divino Niño que, aunque de raza judía y habiendo amado durante siglos a su pueblo con una predilección inexplicable, obedece así a un príncipe extranjero que forma el censo de población de su provincia, como si hubiese para Él en esa circunstancia algo que le halagase, y quisiese apresurarse a aprovechar la ocasión de hacerse empadronar oficial y auténticamente como súbdito en el momento en que venía al mundo. ¿No es extraño que la humillación, que causa tan invencible repugnancia a la criatura, parezca ser la única cosa creada que tenga atractivos para el Creador? ¿No nos enseñará la humildad de Jesús a amar esa hermosa virtud?

¡Ah! Que llegue el momento en que aparezca el Deseado de las naciones, porque todo clama por este feliz acontecimiento. El mundo, sumido en la oscuridad y el malestar, buscando y no encontrando el alivio de sus males, suspira por su Libertador. El anhelo de José y la expectativa de María son cosas que no puede expresar el lenguaje humano. El Padre Eterno se halla, si es lícito emplear esta expresión, adorablemente impaciente por dar a su Hijo único al mundo y verle ocupar su puesto entre las criaturas visibles.

El Espíritu Santo arde en deseos de presentar a la luz del día esa santa humanidad, tan bella, que Él mismo ha formado con tan especial y divino esmero. En cuanto al Divino Niño, objeto de tantos anhelos, recordemos que hacia nosotros avanza lo mismo que hacia Belén. Apresuremos con nuestro deseo el momento de su llegada; purifiquemos nuestras almas para que sean su mística morada, y nuestros corazones para que sean su mansión terrenal; que nuestros actos de mortificación y desprendimiento «preparen los caminos del Señor y hagan rectos sus senderos».`,
  },
  {
    day: 8,
    title: 'Consideración del octavo día',
    text: `Llegan a Belén José y María buscando hospedaje en los mesones; pero no lo encuentran, ya por hallarse todos ocupados, ya porque se les desechase a causa de su pobreza. Empero, nada puede turbar la paz interior de los que están fijos en Dios. Si José experimentaba tristeza cuando era rechazado de casa en casa, porque pensaba en María y en el Niño, sonreíase también con santa tranquilidad cuando fijaba sus miradas en su casta esposa. El Niño, aún no nacido, regocijábase de aquellas negativas, que eran el preludio de sus humillaciones venideras. Cada voz áspera, el ruido de cada puerta que se cerraba ante ellos, era lo que había venido a buscar. El deseo de esas humillaciones era lo que le había hecho tomar la forma humana.

¡Oh Divino Niño de Belén! Este día que tantos han pasado en fiestas y diversiones, o descansando muellemente en cómodas y ricas mansiones, ha sido para vuestros padres un día de fatiga y vejaciones de toda clase. ¡Ay! El espíritu de Belén es el de un mundo que ha olvidado a Dios. ¡Cuántas veces no ha sido también el nuestro! ¿No cerramos continuamente con ruda ingratitud la puerta a los llamamientos de Dios, que nos solicita a convertirnos, o a santificarnos, o a conformarnos con su voluntad? ¿No hacemos mal uso de nuestras penas, desconociendo el carácter celestial que cada una a su modo lleva grabado en sí? Dios viene a nosotros muchas veces en la vida, pero no conocemos su faz, o no le reconocemos hasta que nos vuelve la espalda y se aleja después de nuestra negativa.

Pónese el sol del 24 de diciembre detrás de los tejados de Belén, y sus últimos rayos doran las cimas de las rocas escarpadas que lo rodean. Hombres groseros codean rudamente al Señor en las calles de aquella aldea oriental y cierran sus puertas al ver a su Madre. La bóveda de los cielos aparece purpurina por encima de aquellas colinas frecuentadas por los pastores. Las estrellas van apareciendo una tras otra. Algunas horas más y aparecerá el Verbo Eterno.`,
  },
  {
    day: 9,
    title: 'Consideración del noveno día',
    text: `La noche ha cerrado del todo en las campiñas de Belén. Desechados por los hombres y viéndose sin abrigo, María y José han salido de la inhospitalaria población y se han refugiado en una gruta que se encontraba al pie de la colina. Seguía a la Reina de los Ángeles el jumento que le había servido de humilde cabalgadura durante el viaje, y en aquella cueva hallaron un manso buey, dejado allí probablemente por alguno de los caminantes que habían ido a buscar hospedaje en la ciudad.

El Divino Niño, desconocido por sus criaturas racionales, va a tener que acudir a las irracionales para que calienten con su tibio aliento la atmósfera helada de esa noche de invierno, y le manifiesten con su humilde actitud el respeto y la adoración que le había negado Belén. La rojiza linterna que José tiene en la mano ilumina tenuemente ese pobrísimo recinto, ese pesebre lleno de paja, que es figura profética de las maravillas del altar y de la íntima y prodigiosa unión eucarística que Jesús ha de contraer con los hombres. María está en oración en medio de la gruta, y así van pasando silenciosamente las horas de esa noche llena de misterio.

Pero ha llegado la medianoche, y de repente vemos dentro de ese pesebre, poco antes vacío, al Divino Niño esperado, vaticinado, deseado durante cuatro mil años con inefable anhelo. A sus pies se postra su Santísima Madre, en los transportes de una adoración de la cual nada puede dar idea. José también se le acerca y le rinde el homenaje con que inaugura su misterioso e imponderable oficio de padre adoptivo del Redentor de los hombres. La multitud de ángeles que desciende de los cielos a contemplar esa maravilla sin par deja estallar su alegría y hace vibrar en los aires las armonías de ese Gloria in excelsis, que es el eco de la adoración que se produce en torno al trono del Altísimo, hecha perceptible por un instante a los oídos de la pobre tierra.

Convocados por ellos, vienen en tropel los pastores de la comarca a adorar al recién nacido y presentarle sus humildes ofrendas. Ya brilla en Oriente la misteriosa estrella de Jacob, y ya se pone en marcha hacia Belén la caravana espléndida de los Reyes Magos, que dentro de pocos días vendrán a depositar a los pies del Divino Niño el oro, el incienso y la mirra, que son símbolos de la caridad, de la adoración y de la mortificación.

¡Oh adorado Niño! Nosotros también, los que hemos hecho esta novena para prepararnos al día de vuestra Navidad, queremos ofreceros nuestra pobre adoración. ¡No la rechacéis! Venid a nuestras almas, venid a nuestros corazones llenos de amor. Encended en ellos la devoción a vuestra santa infancia, no intermitente y solo circunscrita al tiempo de vuestra Navidad, sino siempre y en todos los tiempos; devoción que, fielmente practicada y celosamente propagada, nos conduzca a la vida eterna, librándonos del pecado y sembrando en nosotros todas las virtudes cristianas.`,
  },
]
