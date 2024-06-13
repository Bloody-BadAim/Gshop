# Procedures in geval van een datalek

*Naam: Amina Chakiri*

*Studentennummer: 500898129*

Opleiding: HBO-ICT

*Begeleiders: Rob Kiebert, Chrissy Ooteman*

*Datum: 13-06-2024*



## Samenvatting ##

Dit onderzoeksverslag richt zich op het omgaan met datalekken binnen webshops, die middels configuratiefouten tot stand zijn gekomen. Het biedt inzicht in de procedures en best practices die essentieel zijn voor detectie, rapportage, respons én preventie van dergelijke incidenten. Door middel van real-time monitoring, logmanagement en kwetsbaarheidsscans, kunnen webshops snel en adequaat reageren op dergelijke datalekken. 
Het naleven van wettelijke verplichtingen helpt eveneens bij het behouden van klantvertrouwen. 
Het is belangrijk om alle aspecten van cybersecurity te bekijken, zoals het controleren en verbeteren van de beveiligingsmaatregelen, en het nemen van preventieve stappen. Dit alles is cruciaal om ervoor te zorgen dat een webshop beter beschermd is tegen mogelijke datalekken in de toekomst.



## Inleiding ##

Met de voortdurende digitalisering van bedrijfsprocessen en de groeiende hoeveelheid gevoelige informatie die online wordt opgeslagen, is het risico op datalekken een steeds groter probleem geworden voor organisaties wereldwijd. Een datalek (oftewel een incident waarbij ongeautoriseerde toegang van vertrouwelijke informatie plaatsvindt) kan verstrekkende gevolgen hebben voor zowel de betrokken organisatie, als de individuen wiens gegevens zijn aangetast.
Het effectief omgaan met een datalek is cruciaal om de impact te beperken en het vertrouwen van de belanghebbenden te behouden. Dit vereist een doordachte set procedures en richtlijnen, die organisaties in staat stellen om snel en effectief te reageren op incidenten.
Dit onderzoeksverslag richt zich op de procedures en best practices voor; het omgaan met datalekken binnen webshops die uit configuratiefouten voortkomen. Hierbij wordt specifiek gekeken naar hoe webwinkels detectie, transparantie, respons en verbetering kunnen integreren in hun benadering van zulke lekken.
De onderzoeksvraag die in dit verslag wordt behandeld is: “Wat zijn de procedures voor het omgaan met datalekken die uit onjuist geconfigureerde systemen binnen webshop voortkomen”.
De bijbehorende deelvragen zijn als volgt:
1.	Wat zijn de huidige standaardprocedures voor het detecteren en rapporteren van datalekken veroorzaakt door onjuist geconfigureerde databases binnen webshops?
2.	Welke verplichtingen hebben webshops met betrekking tot het melden van datalekken die voortkomen uit onjuist geconfigureerde systemen aan hun gebruikers?
3.	Hoe kunnen organisaties effectief reageren op datalekken die door configuratiefouten ontstaan.
4.	Welke best practices worden aanbevolen door experts op het gebied van cybersecurity voor het voorkomen van datalekken door onjuist geconfigureerde systemen?

Door deze deelvragen te beantwoorden, biedt dit verslag een helder inzicht in hoe webshops kunnen omgaan met datalekken. Het doel is om de problemen rondom datalekken te analyseren en kennis op te doen over de beste aanpak.



## Wat zijn de huidige standaardprocedures voor het detecteren en rapporteren van datalekken veroorzaakt door onjuist geconfigureerde databases binnen webshops? ##

Wanneer een webshop wordt geconfronteerd met een datalek dat veroorzaakt is door onjuist geconfigureerde systemen, is het cruciaal om de juiste stappen te volgen om de schade te beperken en toekomstige incidenten te voorkomen. Deze procedure begint met het detecteren van het datalek en gaat vervolgens over naar het rapporteren ervan.

**Detectie van Datalekken**
Webshops gebruiken real-time monitoring tools om database-activiteiten continu in de gaten te houden. Software zoals Splunk, SolarWinds, en Datadog bieden de mogelijkheid om databaseverkeer te analyseren en ongebruikelijke patronen te detecteren. Deze tools kunnen bijvoorbeeld waarschuwingen genereren als er abnormaal veel gegevens worden geëxporteerd, wat kan wijzen op een datalek door een misconfiguratie.
Daarnaast speelt logmanagement een cruciale rol bij het opsporen van datalekken. Logmanagementsystemen zoals ELK Stack (Elasticsearch, Logstash, Kibana) worden ingezet om database-logs te verzamelen, te analyseren en te correleren. Deze logs bevatten gedetailleerde informatie over wie toegang heeft gehad tot de database en welke acties zijn uitgevoerd. Door regelmatig de logs te analyseren, kunnen webshops verdachte activiteiten ontdekken, die kunnen wijzen op een configuratiefout en een mogelijk datalek. (Perry, 2024 ; McGladrey, 2024)
Regelmatige kwetsbaarheidsscans met tools, zoals Nessus en OpenVAS, helpen webshops om misconfiguraties en andere zwakke punten in hun databasesystemen te identificeren. Deze scans kunnen configuratiefouten aan het licht brengen voordat ze worden uitgebuit, waardoor proactieve maatregelen kunnen worden genomen om datalekken te voorkomen. Intrusion Detection Systems (IDS) zoals Snort en OSSEC zijn eveneens essentieel voor het detecteren van verdachte activiteiten die kunnen wijzen op een datalek. Deze systemen monitoren het netwerkverkeer en kunnen configuratiefouten opsporen door afwijkingen in toegangs- en gebruikspatronen te signaleren. (Johan, 2024)


**Rapportage van Datalekken**
Zodra een datalek is gedetecteerd, wordt het incident onmiddellijk intern gerapporteerd volgens een vooraf gedefinieerd protocol. De IT-afdeling of de verantwoordelijke voor gegevensbeveiliging ontvangt een melding van de monitoring tools of IDS. Dit kan via geautomatiseerde waarschuwingen per e-mail of dashboardmeldingen. Vervolgens wordt een speciaal incident response team geactiveerd om het lek te onderzoeken. Dit team bestaat uit IT-specialisten, beveiligingsanalisten en juridische experts. Het incident response team voert een snelle beoordeling uit om de omvang en ernst van het lek te bepalen. Hierbij identificeren ze tevens de misconfiguratie die het lek heeft veroorzaakt en stellen ze vast welke gegevens mogelijk zijn blootgesteld. (Team, 2022 ; MacKay, 2023)
Tijdens het incidentresponseproces wordt alle relevante informatie gedocumenteerd. Dit omvat logboeken, gespreksnotities en analyses van de getroffen systemen. Transparante communicatie binnen het team is cruciaal om ervoor te zorgen dat iedereen op de hoogte is van de voortgang en bevindingen. Na de voorlopige analyse stelt het incident response team een gedetailleerd intern rapport op. Dit rapport bevat een beschrijving van de misconfiguratie en hoe deze is ontdekt, de aard en omvang van de blootgestelde gegevens, de genomen onmiddellijke maatregelen om verdere schade te voorkomen én aanbevelingen voor herstel en preventie. (Een Cybersecurity Incident Response Plan Als Onderdeel Van Jouw Bedrijfscontinuïteitplannen, n.d.)
Afhankelijk van de ernst van het datalek kan het incident worden geëscaleerd naar hoger management. Het managementteam beslist over verdere stappen, waaronder het informeren van externe partijen zoals toezichthoudende autoriteiten en de getroffen gebruikers. (MacKay, 2023)
 
## Welke verplichtingen hebben webshops met betrekking tot het melden van datalekken die voortkomen uit onjuist geconfigureerde systemen aan hun gebruikers? ##

Na het succesvol detecteren en rapporteren van de datalek, is het van essentieel belang om verdere acties te ondernemen. Dit wordt gedaan om de impact te minimaliseren en het vertrouwen van belanghebbenden te behouden. Deze volgende stap omvat het benaderen van gebruikers en de relevante toezichthoudende instanties, om hen op de hoogte te stellen van het incident.

**Wettelijke Verplichtingen**
Webshops zijn wettelijk verplicht om datalekken, veroorzaakt door onjuist geconfigureerde systemen, aan hun gebruikers te melden. Dit omvat onder andere de Algemene Verordening Gegevensbescherming (AVG) en lokale wetgeving, zoals de Wet Bescherming Persoonsgegevens (Wbp) in Nederland. (Johan, 2024) Onder dergelijke wetten moeten webshops datalekken zo snel mogelijk melden zodra ze op de hoogte zijn van het incident. Meldingen moeten binnen een bepaalde termijn, meestal binnen 72 uur na ontdekking van het lek, worden ingediend bij de relevante toezichthoudende autoriteit en de betrokken gebruikers. (Kelly, 2024) 


**Meldingsprocedures**
De meldingsprocedures omvatten verschillende stappen die webshops moeten volgen bij het informeren van hun gebruikers over het datalek. De melding aan gebruikers moet duidelijke, begrijpelijke informatie bevatten over:
•	De aard van het datalek.
•	De categorieën van persoonlijke gegevens die zijn aangetast.
•	De mogelijke gevolgen voor gebruikers.
•	De maatregelen die de webshop neemt om het incident aan te pakken en toekomstige inbreuken te voorkomen. (Datalek: Wel of Niet Melden, n.d.)

Daarnaast moeten webshops verschillende communicatiekanalen gebruiken, om gebruikers op de hoogte te stellen van het datalek. Dit kan via e-mails, persoonlijke berichten op de website, of telefonische oproepen. De vorm van benadering is afhankelijk van zijn effectiviteit en de aard van het lek. Door transparante communicatie en tijdige meldingen, kunnen webshops het vertrouwen van hun klanten behouden en voldoen aan de wet- en regelgeving met betrekking tot gegevensbescherming. (Data Breaches (General Data Protection Regulation), n.d.)





## Hoe kunnen webshops effectief reageren op datalekken die door configuratiefouten ontstaan. ##

Na het detecteren, rapporteren en melden van een datalek, is de laatste stap in de procedure het effectief reageren. Hiermee wordt verdere schade beperkt en worden toekomstige incidenten voorkomen.

**Versterking van Beveiligingsmaatregelen**
Na het plaatsvinden van een datalek dat veroorzaakt is door configuratiefouten, is het essentieel dat organisaties hun beveiligingsmaatregelen herzien en versterken. Dit omvat het implementeren van strengere toegangscontroles, om ongeoorloofde toegang tot gevoelige gegevens te voorkomen. Door de toegang te beperken tot personen die het strikt nodig hebben voor hun rol of functie, wordt het risico op verdere datalekken verminderd. (Johan, 2024)
Daarnaast is het belangrijk om regelmatig beoordelingen van systeemconfiguraties uit te voeren, om potentiële zwakke punten te identificeren en te verhelpen. Dit omvat het controleren en bijwerken van software en patches, om bekende kwetsbaarheden te dichten en de algehele beveiliging van het systeem te verbeteren. (Perry, 2024)


**Herstel en Preventie**
Om de schade van een datalek te herstellen, moeten organisaties snel en doeltreffend handelen. Dit omvat het identificeren en isoleren van de oorzaak van het lek (in dit geval een configuratiefout) en het nemen van corrigerende maatregelen om verdere blootstelling van gegevens te voorkomen. Dit kan bijvoorbeeld inhouden dat de desbetreffende database tijdelijk offline wordt gehaald, totdat de beveiligingsproblemen zijn verholpen. (McGladrey, 2024)
Om toekomstige datalekken te voorkomen, is het van cruciaal belang dat organisaties proactieve maatregelen nemen. Dit omvat het implementeren van aanbevolen beveiligingspraktijken, zoals het regelmatig uitvoeren van kwetsbaarheidsscans en het monitoren van systeemlogs voor verdachte activiteiten. Bovendien is het essentieel om het bewustzijn en de training van medewerkers te verbeteren, zodat zij zich bewust zijn van potentiële beveiligingsrisico's en hoe zij deze kunnen voorkomen. (Team, 2022)


 
## Welke best practices worden aanbevolen door experts op het gebied van cybersecurity voor het voorkomen van datalekken door onjuist geconfigureerde systemen. ##

Het voorkomen van dergelijke datalekken vereist een proactieve aanpak en het volgen van best practices die worden aanbevolen door experts op het gebied van cybersecurity. Enkele van deze best practices zijn:
1.	Implementatie van Beveiligingsrichtlijnen en Frameworks: Het implementeren van erkende beveiligingsrichtlijnen en frameworks, zoals de CIS Controls, NIST Cybersecurity Framework, of ISO 27001, kunnen organisaties helpen bij het ontwikkelen en implementeren van een robuuste beveiligingsstrategie om datalekken te voorkomen. (7 Cybersecurity Frameworks That Help Reduce Cyber Risk (List & Resources), n.d.)
2.	Regelmatige Configuratie-audits: Experts adviseren het regelmatig uitvoeren van audits op de configuraties van systemen. Hiermee kunnen mogelijke fouten of misconfiguraties tijdig geïdentificeerd en aangepakt worden, voordat ze kunnen leiden tot een datalek. Door het periodiek controleren en bijwerken van configuraties, kunnen webwinkels de veiligheid van hun systemen handhaven. (humanOne, 2023)
3.	Strikte Toegangscontrole: Het implementeren van strikte toegangscontrolemechanismen, kan helpen bij het beperken van de toegang tot systemen en gegevens voor alleen geautoriseerde gebruikers. Door het toepassen van het principe van 'least privilege' kunnen organisaties de kans op ongeautoriseerde toegang tot systemen verminderen. (Data Breach: Examples, Causes, and How to Prevent the Next Breach | HackerOne, n.d.)
4.	Continue Monitoring van Systeemactiviteiten: Het continue monitoren van systeemactiviteiten op verdachte of afwijkende patronen, kan helpen bij het snel identificeren van mogelijke configuratiefouten of potentiële aanvallen. Door het gebruik van geavanceerde monitoringtools, kunnen organisaties snel reageren op incidenten en de impact van datalekken minimaliseren. (What’s Security Monitoring in Cybersecurity? | Splunk, n.d.)
5.	Bewustwording en Training: Het vergroten van bewustwording en training van medewerkers over cybersecurity-risico's en best practices is essentieel. Door het verstrekken van regelmatige trainingen, kunnen medewerkers leren hoe ze mogelijke configuratiefouten kunnen herkennen en hoe ze moeten handelen om deze te voorkomen. (Perry, 2024)
Door deze best practices te implementeren en op te volgen, kunnen webshops hun weerbaarheid tegen datalekken, die uit configuratiefouten voortkomen, vergroten en effectief voorkomen dat dergelijke incidenten zich voordoen.

 
## Conclusie ##
Het onderzoek naar de procedures en best practices voor het omgaan met datalekken binnen webshops die voortkomen uit configuratiefouten, biedt inzicht in de complexiteit van dit probleem en de benodigde maatregelen voor een effectieve aanpak. Door de beantwoording van de deelvragen is er een duidelijk beeld ontstaan van hoe webshops kunnen omgaan met dergelijke datalekken.
De huidige standaardprocedures voor detectie, rapportage, respons en preventie van datalekken die voortkomen uit configuratiefouten zijn essentieel gebleken. Real-time monitoring, logmanagement, kwetsbaarheidsscans en een goed gedefinieerd incident response protocol, vormen de basis van deze procedures. Deze benadering stelt webshops in staat om snel en adequaat te reageren op datalekken en zo de schade te beperken.
Het voldoen aan wettelijke verplichtingen, zoals het tijdig melden van datalekken aan gebruikers, is niet alleen cruciaal vanuit juridisch oogpunt, maar draagt ook bij aan het behouden van vertrouwen en geloofwaardigheid bij klanten.
Een effectieve respons op datalekken vereist zowel herstelmaatregelen (bijvoorbeeld het herzien en versterken van beveiligingsmaatregelen) als preventieve maatregelen (zoals het implementeren van best practices aanbevolen door cybersecurity-experts). Deze maatregelen vergroten de weerbaarheid tegen toekomstige datalekken die voortkomen uit configuratiefouten.
In conclusie benadrukt dit onderzoek het belang van een alomvattende benadering van cybersecurity binnen webshops. Alleen door een geïntegreerde aanpak van detectie, rapportage, respons en preventie kunnen webshops effectief omgaan met datalekken die voortkomen uit configuratiefouten en zo het vertrouwen van hun klanten behouden.




## Literatuurlijst ##

7 Cybersecurity frameworks that help reduce cyber risk (List & Resources). (n.d.). Bitsight. https://www.bitsight.com/blog/7-cybersecurity-frameworks-to-reduce-cyber-risk
Binar, M. (2024, April 3). Security misconfiguration Vulnerabilities: Risks, impacts, and prevention. Kiteworks | Your Private Content Network. https://www.kiteworks.com/risk-compliance-glossary/security-misconfigurations/
Bosman, J. (2024, January 26). Cybersecurity: hoe je een datalek voorkomt. blog.ogd. https://blog.ogd.nl/cybersecurity-hoe-je-een-datalek-voorkomt
Data breach: Examples, causes, and how to prevent the next breach | HackerOne. (n.d.). https://www.hackerone.com/knowledge-center/data-breach-examples-causes-and-how-prevent-next-breach
Data breaches (General data protection regulation). (n.d.). Professionals - National  Data Protection Commission - Luxembourg. https://cnpd.public.lu/en/professionnels/obligations/violation-de-donnees/violation-donnees-rgpd.html
Datalek melden en voorkomen. (n.d.). Ondernemersplein. https://ondernemersplein.kvk.nl/datalek-melden-en-voorkomen/
Datalek: wel of niet melden. (n.d.). Autoriteit Persoonsgegevens. https://www.autoriteitpersoonsgegevens.nl/themas/beveiliging/datalekken/datalek-wel-of-niet-melden
Een cybersecurity incident response plan als onderdeel van jouw bedrijfscontinuïteitplannen. (n.d.). bechtle.com/nl. https://www.bechtle.com/nl/over-bechtle/nieuws/bechtle-talk/nis2/cybersecurity-incident-response-plan
humanOne. (2023, January 17). Configuration audit - Humanone. Humanone. https://www.humanone.ma/en/cyber-offensive/configuration-audit/
Johan. (2024, January 12). Wat is een datalek? Oorzaken, gevolgen en maatregelen. IT-Security. https://it-security.nl/kennisbank/datalek/
Kelly, M. (2024, April 24). How to create a cybersecurity incident Response Plan. Hyperproof. https://hyperproof.io/resource/cybersecurity-incident-response-plan/#:~:text=A%20Cybersecurity%20Incident%20Response%20Plan%20is%20a%20document%20that%20gives,or%20loss%20of%20sensitive%20information.
Landeweerd, M. (2024, April 22). Meldplicht datalekken voor webwinkels. WebwinkelKeur. https://www.webwinkelkeur.nl/meldplicht-datalekken-voor-webwinkels/
MacKay, J. (2023, May 26). The Key Steps to Effective data Breach Management | MetaCompliance. MetaCompliance. https://www.metacompliance.com/blog/data-breaches/the-key-steps-to-effective-data-breach-management
McGladrey, K. (2024, May 3). How to perform a successful IT risk Assessment. Hyperproof. https://hyperproof.io/resource/it-risk-assessment/
Perry, G. (2024, June 6). Misconfigurations matter: how to identify, fix, and prevent them. Configu - Rethinking Configuration Management. https://configu.com/blog/misconfigurations-matter-how-to-identify-fix-and-prevent-them/
Sematext. (2019, July 4). Log Management. Sematext. https://sematext.com/guides/log-management/
Team, H. (2022, May 5). Internal Controls and Data Security: How to develop controls that meet your IT security needs. Hyperproof. https://hyperproof.io/resource/internal-controls-and-data-security/
Van De Rotten, W. (2024, May 30). Het NIST-Framework; het Cybersecurity Framework om je IT te verbeteren. hands on ict. https://www.handsonict.nl/kennis-media/blogs/het-nist-framework-het-cybersecurity-framework-om-je-it-te-verbeteren
What’s security monitoring in cybersecurity? | Splunk. (n.d.). Splunk. https://www.splunk.com/en_us/blog/learn/security-monitoring.html

(In word zag dit er normaal uit en was het ook echt een lijst)
