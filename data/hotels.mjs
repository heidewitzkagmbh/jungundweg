export const hotels = {
  caribe: {
    name: 'Hotel Caribe',
    lines: ['Hotel', 'Caribe'],
    intro: 'Morgens aufs Dach, barfuß zum Strand, abends ins Tropics. Im Caribe wohnst du mitten in der Altstadt von Lloret.',
    beach: '2 Minuten', stars: 3,
    headline: 'Über den Dächern der Altstadt',
    description: 'Der ruhigste Platz im Caribe liegt ganz oben. Von der Dachterrasse schaust du über die Häuser bis zum Meer. Unten am Pool legt der ruf-DJ auf. Zum Strand sind es etwa zwei Minuten zu Fuß, zu den Clubs rund fünf.',
    roomText: 'Zwei bis fünf Personen teilen sich ein klimatisiertes Zimmer mit eigenem Bad, WLAN und Fernseher. Die erfassten Preise beziehen sich auf ein Bett im Dreibettzimmer.',
    highlights: [
      ['Am Pool', 'Einmal pro Woche wird der Hotelpool zur Schaumparty. An den anderen Tagen kannst du zum DJ-Set vorbeischauen oder bei einem Workshop mitmachen.'],
      ['Nach Sonnenuntergang', 'Beim Warm-up lernst du die anderen Reisenden kennen. Der Eintritt ins Tropics ist jeden Abend dabei.']
    ],
    food: 'Wer ausschläft, startet mit Brunch. Später gibt es Obst, Snacks und ein Abendbuffet. Wasser und Softdrinks bekommst du rund um die Uhr.',
    gallery: ['coast', 'dusk', 'tropics'],
    hotelPhotos: 'https://www.ruf.de/jugendreise/spanien/lloret-de-mar/partyclub-caribe',
    galleryLabel: 'Hotelbilder bei ruf',
    card: 'Dachterrasse in der Altstadt, eigener Pool und rund zwei Minuten bis zum Strand.'
  },
  'villa-garbi': {
    name: 'Hotel Villa Garbi',
    lines: ['Villa', 'Garbi'],
    intro: 'Vom Pool an den Strand sind es drei Minuten. Zurück im Partyvillage triffst du deine Leute an der Bühne, bevor es abends auf die Discostraße geht.',
    beach: '3 Minuten', stars: 3,
    headline: 'Zwischen Poolbühne und Discostraße',
    description: 'Die Villa Garbi teilt sich mit dem Nachbarhotel das ruf Partyvillage. Rund um den Pool gibt es Bali-Betten, Platz für Sport und eine Bühne. Für eine Runde durchs Zentrum oder einen Sprung ins Meer kannst du zu Fuß losziehen.',
    roomText: 'Die klimatisierten Zwei-, Drei- und Vierbettzimmer haben ein eigenes Bad und einen Fernseher. In der Terminliste siehst du, welcher Zimmertyp dem jeweiligen Preis zugrunde liegt.',
    highlights: [
      ['Im Sommer', 'Nach dem Warm-up geht es ins Tropics. Der Eintritt ist jeden Abend inklusive. Wer tagsüber lieber im Hotel bleibt, findet am Pool Musik und Workshops.'],
      ['In den Osterferien', 'Sechs Nächte in Lloret, ein Tag in Barcelona und je ein Eintritt ins Privé und ins Tropics. Dazu kommen Karaoke und ein Sportturnier.']
    ],
    food: 'Brunch, Nachmittagssnacks und Abendbuffet gehören dazu. Wasser und Softdrinks gibt es auch nachts. Zu Ostern isst du im Garbi Park direkt nebenan.',
    gallery: ['dusk', 'coast', 'tropics'],
    hotelPhotos: 'https://www.hotelesgarbi.com/en/hotel-villa-garbi/photo-gallery',
    galleryLabel: 'Zimmer & Pool beim Hotel',
    card: 'Poolbühne und Bali-Betten im Partyvillage, die Discostraße gleich vor der Tür.'
  },
  'garbi-park': {
    name: 'Hotel Garbi Park',
    lines: ['Garbi', 'Park'],
    intro: 'Ein eigener Balkon zum Durchatmen und das Partyvillage direkt vor der Tür. Im Garbi Park liegt beides nah beieinander.',
    beach: '5 Minuten', stars: 4,
    headline: 'Ein Balkon mitten im Partyvillage',
    description: 'Das Garbi Park ist das Vier-Sterne-Haus im Partyvillage. Am Pool und vor der Bühne triffst du auch die Gäste der Villa Garbi. Zum Hauptstrand läufst du etwa fünf Minuten, die Discostraße beginnt gleich beim Hotel.',
    roomText: 'Zum Zwei-, Drei- oder Vierbettzimmer gehören Balkon, Klimaanlage, eigenes Bad, WLAN und Fernseher. Die erfassten Einzel- und Gruppenpreise gelten hier für das Dreibettzimmer.',
    highlights: [
      ['Tagsüber', 'Vom Frühstück im Hotel kannst du direkt zum Pool oder an den Strand. Auch das Verpflegungsangebot der benachbarten Villa Garbi steht dir offen.'],
      ['Mit dem Jahrgang', 'Für Abigruppen ab zehn Personen gibt es eigene Termine und Preise. Vor Ort sind die ruf-Partyguides eure Ansprechpersonen.']
    ],
    food: 'Langschläferbrunch, Snacks am Nachmittag und ein Buffet am Abend sind inklusive. Für Wasser und Softdrinks musst du dich an keine Essenszeiten halten.',
    gallery: ['panorama', 'tropics', 'dusk'],
    hotelPhotos: 'https://www.hotelesgarbi.com/en/hotel-garbi-park/photo-gallery',
    galleryLabel: 'Zimmer & Pool beim Hotel',
    card: 'Vier Sterne, Zimmer mit Balkon und Zugang zum benachbarten Partyvillage.'
  }
};

const panorama = 'Lloret_de_Mar_-_Carrer_Josep_de_Tarandellas_-_Panorama_View_on_Lloret_de_Mar_Beach%2C_Pine_Trees_%26_Costa_Brava_Mediterranean_Sea_Coast_02.jpg';
export const photos = {
  coast: {file:'Castell_platja_de_Lloret.JPG', hash:'0/0f', title:'Am Castell d’en Plaja', alt:'Das Castell d’en Plaja über der kleinen Strandbucht von Lloret', author:'DagafeSQV', license:'3.0'},
  dusk: {file:'Dusk-Lloret_de_Mar.jpg', hash:'0/0e', title:'Abendlicht an der Küste', alt:'Die Küste von Lloret de Mar in der Abenddämmerung', author:'Yair Haklai', license:'3.0'},
  tropics: {file:'Disco_Tropics.jpg', hash:'3/3e', title:'Die Discostraße in Lloret', alt:'Das Tropics an der Ausgehmeile von Lloret de Mar', author:'Carmasal', license:'4.0'},
  panorama: {file:panorama, hash:'0/08', title:'Blick auf den Hauptstrand', alt:'Blick über die Bucht und den Hauptstrand von Lloret de Mar', author:'Txllxt TxllxT', license:'4.0'}
};
