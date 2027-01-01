// The site in other languages. Words are matched on the English original, so anything
// without an entry here simply stays in English. The admin is always in English.
export const languages = [['en', 'English'], ['sw', 'Kiswahili'], ['it', 'Italiano'], ['de', 'Deutsch'], ['fr', 'Français']] as const;
export type Language = typeof languages[number][0];

const STORE = 'adventra-language';
const read = (): Language => {
  try {
    const chosen = localStorage.getItem(STORE) ?? navigator.language.slice(0, 2);
    return languages.some(([code]) => code === chosen) ? chosen as Language : 'en';
  } catch {
    return 'en';
  }
};
export const language: Language = typeof window === 'undefined' ? 'en' : read();
export const setLanguage = (code: string) => { localStorage.setItem(STORE, code); window.location.reload(); };
export const locale = () => ({ en: 'en-GB', sw: 'sw-KE', it: 'it-IT', de: 'de-DE', fr: 'fr-FR' })[language];

// English | Kiswahili | Italiano | Deutsch | Français
const rows = `
Local Services|Huduma za mtaani|Servizi locali|Lokale Dienste|Services locaux
Show more|Onyesha zaidi|Mostra altro|Mehr anzeigen|Voir plus
Show less|Onyesha kidogo|Mostra meno|Weniger anzeigen|Voir moins
Check in|Kuingia|Arrivo|Anreise|Arrivée
Check out|Kuondoka|Partenza|Abreise|Départ
Book this house|Weka nyumba hii|Prenota questa casa|Dieses Haus buchen|Réserver cette maison
View this house|Tembelea nyumba hii|Visita questa casa|Dieses Haus besichtigen|Visiter cette maison
Check dates & availability|Angalia tarehe na nafasi|Controlla date e disponibilità|Termine und Verfügbarkeit prüfen|Vérifier les dates et disponibilités
Held 24 hrs, no payment|Inashikiliwa saa 24, bila malipo|Bloccata 24 ore, senza pagamento|24 Std. reserviert, ohne Zahlung|Réservé 24 h, sans paiement
Dates are held for 24 hrs pending confirmation.|Tarehe zinashikiliwa kwa saa 24 zikisubiri uthibitisho.|Le date sono bloccate per 24 ore in attesa di conferma.|Die Termine werden 24 Stunden bis zur Bestätigung reserviert.|Les dates sont réservées 24 h en attente de confirmation.
Number of guests|Idadi ya wageni|Numero di ospiti|Anzahl der Gäste|Nombre de voyageurs
Home|Nyumbani|Home|Start|Accueil
Property & Stay|Nyumba na Malazi|Immobili e soggiorni|Immobilien & Unterkunft|Immobilier et séjours
Property|Nyumba|Immobili|Immobilien|Immobilier
Safari & Blue|Safari na Bahari|Safari e mare|Safari & Meer|Safari et mer
Safari|Safari|Safari|Safari|Safari
Vibe|Burudani|Vita notturna|Nachtleben|Ambiance
Tasty|Vyakula|Sapori|Essen|Saveurs
Shop Local|Nunua Nyumbani|Negozi locali|Lokal einkaufen|Achetez local
Heart|Utamaduni|Cuore|Herz|Cœur
Heart & Culture|Moyo na Utamaduni|Cuore e cultura|Herz & Kultur|Cœur et culture
Directory|Orodha|Guida|Verzeichnis|Annuaire
Blog|Blogu|Blog|Blog|Blog
About us|Kutuhusu|Chi siamo|Über uns|À propos
More|Zaidi|Altro|Mehr|Plus
Profile|Wasifu|Profilo|Profil|Profil
Search|Tafuta|Cerca|Suchen|Rechercher
Explore|Gundua|Esplora|Entdecken|Explorer
Open|Fungua|Apri|Öffnen|Ouvrir
See all|Tazama zote|Vedi tutto|Alle ansehen|Tout voir
Read more|Soma zaidi|Leggi di più|Mehr lesen|Lire la suite
Save|Hifadhi|Salva|Merken|Enregistrer
Saved|Imehifadhiwa|Salvato|Gemerkt|Enregistré
All|Zote|Tutti|Alle|Tous
All homes|Nyumba zote|Tutte le case|Alle Häuser|Toutes les maisons
Homes|Nyumba|Case|Häuser|Maisons
To rent|Kukodisha|In affitto|Zur Miete|À louer
For sale|Inauzwa|In vendita|Zum Verkauf|À vendre
Any budget|Bajeti yoyote|Qualsiasi budget|Jedes Budget|Tout budget
Budget|Nafuu|Economico|Günstig|Économique
Mid-range|Wastani|Fascia media|Mittelklasse|Milieu de gamme
High|Juu|Alta fascia|Gehoben|Haut de gamme
Any type|Aina yoyote|Qualsiasi tipo|Jeder Typ|Tous types
Any bedrooms|Vyumba vyovyote|Qualsiasi camere|Beliebige Zimmer|Toutes chambres
Villa|Vila|Villa|Villa|Villa
Apartment|Fleti|Appartamento|Wohnung|Appartement
Studio|Studio|Monolocale|Studio|Studio
Pool|Bwawa|Piscina|Pool|Piscine
Sea view|Mwonekano wa bahari|Vista mare|Meerblick|Vue mer
On offer|Ofa|In offerta|Im Angebot|En promotion
Open for booking|Inapokea nafasi|Prenotabile|Buchbar|Réservable
Booked|Imeshikwa|Prenotato|Gebucht|Réservé
Sold|Imeuzwa|Venduto|Verkauft|Vendu
Available|Inapatikana|Disponibile|Verfügbar|Disponible
What it offers|Inachotoa|Cosa offre|Ausstattung|Équipements
Price on request|Uliza bei|Prezzo su richiesta|Preis auf Anfrage|Prix sur demande
Up to|Hadi|Fino a|Bis zu|Jusqu’à
guests|wageni|ospiti|Gäste|personnes
bedroom|chumba cha kulala|camera|Schlafzimmer|chambre
bedrooms|vyumba vya kulala|camere|Schlafzimmer|chambres
Private pool|Bwawa la binafsi|Piscina privata|Privatpool|Piscine privée
Air conditioning|Kiyoyozi|Aria condizionata|Klimaanlage|Climatisation
Ceiling fans|Feni za dari|Ventilatori|Deckenventilatoren|Ventilateurs
Parking|Maegesho|Parcheggio|Parkplatz|Parking
Garden|Bustani|Giardino|Garten|Jardin
Near the beach|Karibu na ufuo|Vicino alla spiaggia|Strandnah|Près de la plage
Kitchen|Jiko|Cucina|Küche|Cuisine
Washing machine|Mashine ya kufua|Lavatrice|Waschmaschine|Lave-linge
Hot water|Maji moto|Acqua calda|Warmwasser|Eau chaude
Backup power|Umeme wa akiba|Generatore|Notstrom|Groupe électrogène
Security|Ulinzi|Sicurezza|Sicherheit|Sécurité
Private chef|Mpishi binafsi|Cuoco privato|Privatkoch|Chef privé
Housekeeping|Usafi|Pulizie|Reinigung|Ménage
Terrace|Baraza|Terrazza|Terrasse|Terrasse
Outdoor dining|Meza za nje|Pranzo all’aperto|Essplatz im Freien|Repas en plein air
Barbecue|Nyama choma|Barbecue|Grill|Barbecue
Family friendly|Inafaa familia|Adatto alle famiglie|Familienfreundlich|Adapté aux familles
Pet friendly|Wanyama wanaruhusiwa|Animali ammessi|Haustiere erlaubt|Animaux acceptés
Your name|Jina lako|Il tuo nome|Dein Name|Votre nom
Phone number|Nambari ya simu|Numero di telefono|Telefonnummer|Numéro de téléphone
Contact me|Nipigie|Contattatemi|Kontaktiert mich|Contactez-moi
Contact us|Wasiliana nasi|Contattaci|Kontakt|Nous contacter
Previous month|Mwezi uliopita|Mese precedente|Voriger Monat|Mois précédent
Ask about other dates.|Uliza tarehe nyingine.|Chiedi altre date.|Frag nach anderen Terminen.|Demandez d’autres dates.
Booked at the moment. Ask about other dates.|Imeshikwa kwa sasa. Uliza tarehe nyingine.|Al momento prenotato. Chiedi altre date.|Zurzeit gebucht. Frag nach anderen Terminen.|Réservé pour le moment. Demandez d’autres dates.
This home has been sold.|Nyumba hii imeuzwa.|Questa casa è stata venduta.|Dieses Haus ist verkauft.|Cette maison est vendue.
These are example photos. Ask for current pictures before you book.|Hizi ni picha za mfano. Omba picha halisi kabla ya kuweka nafasi.|Foto di esempio. Chiedi immagini aggiornate prima di prenotare.|Beispielfotos. Frag vor der Buchung nach aktuellen Bildern.|Photos d’exemple. Demandez des images récentes avant de réserver.
Own the view. Live the coast.|Miliki mandhari. Ishi pwani.|Tua la vista. Vivi la costa.|Dein Ausblick. Leben an der Küste.|La vue à vous. La côte à vivre.
Villas, apartments and studios in Watamu, to stay, rent or buy.|Vila, fleti na studio Watamu, za kulala, kukodi au kununua.|Ville, appartamenti e monolocali a Watamu, per soggiorni, affitto o acquisto.|Villen, Wohnungen und Studios in Watamu: übernachten, mieten oder kaufen.|Villas, appartements et studios à Watamu : séjourner, louer ou acheter.
No home matches all of that yet.|Hakuna nyumba inayolingana.|Nessuna casa corrisponde.|Kein passendes Haus.|Aucune maison ne correspond.
Show everything|Onyesha zote|Mostra tutto|Alles zeigen|Tout afficher
Where to in Watamu?|Unaenda wapi Watamu?|Dove andare a Watamu?|Wohin in Watamu?|Où aller à Watamu ?
Explore by interest|Gundua kwa mapendeleo|Esplora per interesse|Nach Interesse entdecken|Explorer par envie
Find your Watamu|Pata Watamu yako|Trova la tua Watamu|Finde dein Watamu|Trouvez votre Watamu
Start exploring|Anza kugundua|Inizia a esplorare|Jetzt entdecken|Commencer
Places to stay|Mahali pa kulala|Dove alloggiare|Unterkünfte|Où loger
Eat and drink|Kula na kunywa|Mangiare e bere|Essen und trinken|Manger et boire
Safari and ocean|Safari na bahari|Safari e oceano|Safari und Ozean|Safari et océan
Where to go tonight|Pa kwenda usiku huu|Dove andare stasera|Wohin heute Abend|Où sortir ce soir
Nights on the coast|Usiku wa pwani|Le notti sulla costa|Nächte an der Küste|Les nuits de la côte
The coast after dark|Pwani usiku|La costa di notte|Die Küste bei Nacht|La côte la nuit
Terms & Conditions|Vigezo na Masharti|Termini e condizioni|AGB|Conditions générales
Terms|Masharti|Termini|AGB|Conditions
Privacy Policy|Sera ya Faragha|Informativa sulla privacy|Datenschutz|Politique de confidentialité
Privacy|Faragha|Privacy|Datenschutz|Confidentialité
Cookies|Vidakuzi|Cookie|Cookies|Cookies
Send message|Tuma ujumbe|Invia messaggio|Nachricht senden|Envoyer
Send request|Tuma ombi|Invia richiesta|Anfrage senden|Envoyer la demande
I want to|Nataka|Voglio|Ich möchte|Je souhaite
Reply to me by|Nijibu kwa|Rispondetemi via|Antwort per|Répondez-moi par
Write a review|Andika maoni|Scrivi una recensione|Bewertung schreiben|Écrire un avis
Language|Lugha|Lingua|Sprache|Langue
OK|Sawa|OK|OK|OK
`;

const column = languages.findIndex(([code]) => code === language);
const dictionary = new Map(rows.trim().split('\n').map((row) => { const cells = row.split('|'); return [cells[0], cells[column]] as const; }));

export const translate = (text: string): string => {
  if (language === 'en') return text;
  const found = dictionary.get(text);
  if (found) return found;
  if (text.includes(' · ')) return text.split(' · ').map(translate).join(' · ');
  const counted = text.match(/^(\d+) (bedrooms?)$/);
  return counted ? `${counted[1]} ${translate(counted[2])}` : text;
};
