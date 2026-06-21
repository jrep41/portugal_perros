/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Beach, ItineraryDay, WeatherData, PackingItem } from './types';

export const WEATHER_DATA: WeatherData = {
  tempMax: 25,
  tempMin: 16,
  humidity: '65% - 75%',
  windSpeed: '12 - 18 km/h (Brisa Atlántica)',
  tips: [
    'Lleva siempre agua fresca para tu perro y un bebedero portátil en tus caminatas.',
    'Evita la exposición directa al sol y paseos exigentes durante las horas centrales (12:00 a 16:00).',
    'El viento atlántico refresca el aire, pero la radiación solar sigue siendo intensa para las almohadillas de tu mascota.',
    'Protege las zonas sensibles de su piel con protector solar específico para perros si es necesario.'
  ]
};

export const BEACH_LIST: Beach[] = [
  {
    id: 'coral',
    name: 'Praia do Coral',
    city: 'Viana do Castelo',
    drivingTime: 15,
    type: 'dog_friendly',
    description: 'Playa oficialmente dog-friendly, resguardada por espigones de piedra que calman el oleaje. Las aguas son tranquilas, transparentes e ideales para que los cachorros y perros miedosos jueguen con total seguridad.',
    coordinates: { x: 38, y: 78 },
    dogSafetyRating: 5,
    highlights: ['Oficial Dog-Friendly', 'Sin oleaje', 'Arena fina', 'Comunidad perruna']
  },
  {
    id: 'canto-marinho',
    name: 'Praia de Canto Marinho',
    city: 'Carreço',
    drivingTime: 20,
    type: 'dog_friendly',
    description: 'Un paraje salvaje tallado por el atlántico con formaciones rocosas únicas. Fuera de las concesiones de baño, es un paraíso para explorar charcos de marea someros y ver cangrejos con tu perro sin aglomeraciones de bañistas.',
    coordinates: { x: 32, y: 64 },
    dogSafetyRating: 4,
    highlights: ['Paraje natural', 'Pozas de marea', 'Baja afluencia', 'Paseo libre']
  },
  {
    id: 'moledo',
    name: 'Praia de Moledo',
    city: 'Caminha',
    drivingTime: 25,
    type: 'dog_friendly',
    description: 'Extensa playa vigilada de renombre por su belleza salvaje y el fuerte viento. En sus amplios márgenes norte y sur, alejados de las zonas de sombrillas principales, el paseo con perros es tolerado y hay mucho espacio para correr.',
    coordinates: { x: 26, y: 22 },
    dogSafetyRating: 4,
    highlights: ['Vistas al Monte Tecla', 'Paseo muy amplio', 'Doble acceso', 'Naturaleza viva']
  },
  {
    id: 'foz-minho',
    name: 'Praia da Foz do Minho',
    city: 'Caminha',
    drivingTime: 30,
    type: 'dog_friendly',
    description: 'Ubicada en la desembocadura del río Miño, flanqueada por la preciosa Mata de Camarido. Ofrece bancos de arena kilométricos cuando la marea está baja y aguas fluviales serenas que evitan el fuerte oleaje del océano abierto.',
    coordinates: { x: 24, y: 12 },
    dogSafetyRating: 5,
    highlights: ['Agua fluvial calma', 'Sombra de pinos cercana', 'Bancos de arena', 'Atardecer único']
  },
  {
    id: 'ancora-norte',
    name: 'Praia de Vila Praia de Âncora (Zona Norte)',
    city: 'Vila Praia de Âncora',
    drivingTime: 20,
    type: 'dog_friendly',
    description: 'La zona que colinda con la desembocadura del río Âncora. Al ser un sector más dinámico y alejado del bullicio central, resulta perfecto para caminatas enérgicas sobre arena mojada y juegos controlados en la ría.',
    coordinates: { x: 29, y: 36 },
    dogSafetyRating: 4,
    highlights: ['Ría tranquila', 'Paseo pavimentado', 'Amplia arena húmeda']
  },
  {
    id: 'carreco',
    name: 'Praia de Carreço',
    city: 'Carreço',
    drivingTime: 15,
    type: 'restricted',
    description: 'Una ensenada natural de gran riqueza ecológica resguardada de los vientos más fuertes. Al estar regulada en temporada alta, se recomienda exclusivamente para caminatas en horarios de baja luz (antes de las 09:00 o después de las 19:30).',
    recommendedHours: 'Antes de 09:00 / Después de 19:30',
    coordinates: { x: 35, y: 60 },
    dogSafetyRating: 3,
    highlights: ['Pasarela de madera', 'Atardeceres sublimes', 'Resguardada del viento']
  },
  {
    id: 'afife',
    name: 'Praia de Afife',
    city: 'Afife',
    drivingTime: 18,
    type: 'restricted',
    description: 'Famosa por su fuerte oleaje atlántico ideal para surfistas y un sistema de dunas vírgenes protegidas por pasarelas de madera. Excelente e idílica para pasear con correa por las sendas elevadas y respirar la brisa salada rejuvenecedora.',
    recommendedHours: 'Antes de 09:00 / Después de 19:30',
    coordinates: { x: 31, y: 48 },
    dogSafetyRating: 2,
    highlights: ['Dunas protegidas', 'Pasarelas kilométricas', 'Fuerte marea', 'Vistas salvajes']
  },
  {
    id: 'cabedelo',
    name: 'Praia do Cabedelo',
    city: 'Viana do Castelo',
    drivingTime: 18,
    type: 'restricted',
    description: 'Playa en forma de media luna rodeada de un pinar umbrío perfecto para pasear al resguardo del sol. El sector detrás del espigón sur es pacífico y, aunque restringida para perros libres de día, el paseo por el bosque de pinos y pasarelas no tiene restricciones.',
    recommendedHours: 'Antes de 09:00 / Después de 19:30',
    coordinates: { x: 36, y: 84 },
    dogSafetyRating: 3,
    highlights: ['Pinar adyacente', 'Senderos de dunas', 'Fácil aparcamiento']
  },
  {
    id: 'cepaes',
    name: 'Praia de Cepaes',
    city: 'Esposende',
    drivingTime: 35,
    type: 'restricted',
    description: 'Una playa pintoresca con impresionantes formaciones de dunas blancas y pasarelas elevadas que permiten conectar con la naturaleza. Un rincón pacífico para paseos matutinos sintiendo la espuma marina fresca.',
    recommendedHours: 'Antes de 09:00 / Después de 19:30',
    coordinates: { x: 42, y: 94 },
    dogSafetyRating: 3,
    highlights: ['Dunas extensas', 'Muy tranquila', 'Atmósfera rústica']
  }
];

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 1,
    title: 'Llegada a Perre e Inicio Rural',
    focus: 'Aclimatación y Senderos del Valle',
    description: 'Establece tu campamento base en el apacible pueblo rural de Perre. Disfruta de un primer contacto con el aire norteño portugués paseando entre granjas de piedra y viñedos, evitando el estrés del viaje.',
    activities: [
      'Llegada al alojamiento pet-friendly y acondicionamiento del espacio para tu perro.',
      'Caminata suave por los antiguos caminos de Perre, guiados por los riachuelos locales.',
      'Ascenso de baja dificultad a una colina de Perre para ver las primeras vistas panorámicas del valle de Lima.',
      'Cena relajada al aire libre planificando la semana costera.'
    ],
    tag: 'interior'
  },
  {
    day: 2,
    title: 'Viana do Castelo y la Playa de Coral',
    focus: 'Cultura Marinera y Aguas Claras',
    description: 'Pasea por el precioso casco histórico adoquinado de Viana do Castelo. Por la tarde, tu perro disfrutará de Praia do Coral, la playa perruna por excelencia con aguas cálidas y tranquilas protegidas.',
    activities: [
      'Visita matutina al paseo marítimo del Río Lima y las plazas medievales del centro histórico de Viana do Castelo.',
      'Tarde de juegos y chapuzones en Praia do Coral sin preocuparte por el oleaje.',
      'Encuentro con otros propietarios locales en el área canina habilitada.',
      'Helado o café en las terrazas de la Praça de la República, habitualmente amigables con las mascotas.'
    ],
    recommendedBeachId: 'coral',
    tag: 'coastal'
  },
  {
    day: 3,
    title: 'Rocas, Pozas y Brisa en Carreço',
    focus: 'Exploración de la Biodiversidad Atlántica',
    description: 'Descubre el encanto rústico y escarpado de Carreço. Es un día para el asombro visual donde tu mascota podrá olisquear las rocas, jugar entre pozas naturales y caminar sobre senderos costeros naturales.',
    activities: [
      'Senderismo costero libre en la senda que conecta Carreço con la Praia do Canto Marinho.',
      'Búsqueda de conchas y exploración de los charcos de marea creados por el granito atlántico en marea baja.',
      'Pikinic sándwich junto a los antiguos molinos de viento de Carreço.',
      'Paseo nocturno por la pasarela de Praia de Carreço saboreando la fresca brisa marina.'
    ],
    recommendedBeachId: 'canto-marinho',
    tag: 'nature'
  },
  {
    day: 4,
    title: 'Rincones Verdes de la Serra de Arga',
    focus: 'Descanso de la Sal y Sombras de Montaña',
    description: 'La Serra de Arga ofrece el contraste de monte perfecto. Sus cañones de piedra esconden saltos de agua cristalina y robledales frondosos ideales para resguardarse del sol veraniego en un entorno fresco.',
    activities: [
      'Excursión al interior montañoso de la Serra de Arga (~20 min en coche desde Perre).',
      'Ruta moderada por debajo de la bóveda de árboles a lo largo del Río Estorãos con paso por su puente medieval.',
      'Chapuzón refrescante para tu perro en los riachuelos de montaña de aguas puras.',
      'Regreso a Perre para descansar bajo un porche de piedra luso.'
    ],
    tag: 'interior'
  },
  {
    day: 5,
    title: 'Pasarelas y Río en Vila Praia de Âncora',
    focus: 'Caminatas Integradas y Desembocadura',
    description: 'El estuario del río Âncora regala un terreno dual único de río y mar. Disfrutaremos de una larga caminata por las pasarelas que sobrevuelan las dunas y un baño controlado en la ría.',
    activities: [
      'Paseo enérgico matinal sobre la pasarela elevada de Afife a Vila Praia de Âncora (con correa, respetando dunas).',
      'Juegos suaves en el margen norte del río Âncora, donde el agua está libre de corrientes violentas.',
      'Almuerzo en los restaurantes pescadores de la zona con terraza exterior pet-friendly.',
      'Paseo por el puerto pesquero observando los barcos de colores.'
    ],
    recommendedBeachId: 'ancora-norte',
    tag: 'coastal'
  },
  {
    day: 6,
    title: 'El Espectacular Bosque en Moledo y Camarido',
    focus: 'Océano Infinito y Bosque con Pinos',
    description: 'Moledo es el punto donde la costa portuguesa se vuelve majestuosa. Con vistas inolvidables del Monte Santa Tecla (Galicia) y del fuerte de Insua insular, pasearemos por la duna y el frondoso pinar costero.',
    activities: [
      'Mañana activa en los amplios sectores de la Praia de Moledo.',
      'Paseo reconfortante e idílico bajo la sombra de los pinos centenarios de la Mata de Camarido.',
      'Descubrimiento del fuerte marino de Ínsua desde la orilla.',
      'Tarde de descanso mirando el horizonte de las olas rompiendo.'
    ],
    recommendedBeachId: 'moledo',
    tag: 'nature'
  },
  {
    day: 7,
    title: 'Día Fluvial en la Desembocadura del Miño',
    focus: 'Frontera de Aguas Serenas',
    description: 'En el punto más septentrional, la Foz do Miño crea un lago de arena fina donde los perros disfrutan de un baño libre de olas. La villa histórica de Caminha invita a perderse con correa en sus calles señoriales.',
    activities: [
      'Caminata por la Playa de la Foz do Minho sobre sus extensos bancos de arena fluviales.',
      'Paseo urbano matutino descubriendo el chafariz renacentista de Caminha y sus murallas.',
      'Picnic junto al río bajo los árboles del parque municipal perruno.',
      'Regreso panorámico por la carretera nacional bordeando el Atlántico.'
    ],
    recommendedBeachId: 'foz-minho',
    tag: 'cultural'
  },
  {
    day: 8,
    title: 'Ponte de Lima - La Villa más Antigua',
    focus: 'Jardines, Historia y el Ecovia Fluvial',
    description: 'Ponte de Lima cautiva por sus puentes romanos y sus infinitos senderos fluviales planos llamados "Ecovias". Un paseo histórico soberbio rodeado de vegetación que mantendrá a tu can entusiasmado.',
    activities: [
      'Viaje hacia el interior siguiendo el trazado del río Lima (~20 min desde Perre).',
      'Cruce del puente medieval/romano con tu can contemplando el reflejo del agua.',
      'Senderismo por el Ecovia de Ponte de Lima, un sendero libre de tráfico rodado, arbolado y llano.',
      'Degustación del Vinho Verde de la región en un espacio abierto pet-friendly.'
    ],
    tag: 'cultural'
  },
  {
    day: 9,
    title: 'Atardecer de Ensueño en Afife y Despedida',
    focus: 'Atardecer Dorado y Cierre del Viaje',
    description: 'Termina esta fabulosa aventura con el broche de oro atlántico. Disfrutaremos de una caminata fresca sobre pasarelas al caer el sol de Afife, recogiendo momentos mágicos junto a tu leal compañero.',
    activities: [
      'Paseo matinal libre por las dehesas verdes interiores que rodean Perre.',
      'Preparación de las pertenencias de viaje garantizando el descanso del peludo antes del regreso.',
      'Paseo tardío de despedida (a partir de las 19:30) por la Praia de Afife sintiendo la marea baja.',
      'Última cena en una taberna rústica de Perre celebrando los días de libertad compartida.'
    ],
    recommendedBeachId: 'afife',
    tag: 'nature'
  }
];

export const PACKING_CHECKLIST: PackingItem[] = [
  {
    id: 'h2o',
    name: 'Bebedero portátil y agua en abundancia',
    category: 'essentials',
    description: 'El agua salada provoca deshidratación severa si la ingieren. Lleva siempre agua fresca para diluir su sed.'
  },
  {
    id: 'bags',
    name: 'Bolsas biodegradables para excrementos',
    category: 'essentials',
    description: 'Mantener las playas y senderos impolutos es clave para que sigan permitiendo el acceso con mascotas.'
  },
  {
    id: 'umbrella',
    name: 'Sombrilla ligera o carpa para perros',
    category: 'beach',
    description: 'En playas salvajes caninas no hay sombras naturales. Tu perro necesita un espacio fresco de descanso térmico.'
  },
  {
    id: 'sunscreen',
    name: 'Protector solar perruno (especialmente hocicos rosados)',
    category: 'safety',
    description: 'Las trufas depigmentadas o perros de pelo corto sufren quemaduras solares dolorosas al igual que nosotros.'
  },
  {
    id: 'towels',
    name: 'Toalla absorbente de secado rápido',
    category: 'beach',
    description: 'Secar bien las orejas y el cuerpo evita la proliferación de hongos o resfriados debido al viento atlántico fresco.'
  },
  {
    id: 'firstaid',
    name: 'Botiquín para almohadillas',
    category: 'safety',
    description: 'Cera protectora, gasas y antiséptico por si se produce un corte accidental con conchas, granito o rocas afiladas.'
  }
];
