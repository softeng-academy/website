/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  the teaching tenets of the SEA  */

import type { L10n } from "./i18n.ts"

/*  a single teaching tenet, in one language  */
export interface Tenet {
    id:         string  /*  fragment identifier                       */
    name:       string  /*  name of the tenet                         */
    claim:      string  /*  the tenet in a nutshell                   */
    motto:      string  /*  the popular catch phrase(s)               */
    statement:  string  /*  the tenet itself                          */
    rationale?: string  /*  why the tenet holds                       */
    example?:   string  /*  where the tenet can be observed           */
    see?:       string  /*  references to foreign material            */
}

/*  the tenets on Software Engineering, in German  */
const tenetsEngineeringDE: Tenet[] = [
    { id:        "disziplinen",
      name:      "Disziplinen-Orientierung",
      claim:     "Disziplinen, Ablauf, Prozeß, Handwerk",
      motto:     "„Meta-Model of Software Engineering“",
      statement: "Software Engineering wird von uns über ein Meta-Modell verstanden, welches sich primär auf " +
                 "Know-How-kapselnde Disziplinen (Disciplines) und einen Arbeitsschritt-basierten logischen " +
                 "Ablauf (Workflow) fokussiert und den konkreten Prozeß (Process) und das unterliegende Handwerk " +
                 "(Craftsmanship) nachrangig einbezieht.",
      rationale: "Software Engineering sollte nicht primär vom Prozeß und dem Handwerk her verstanden werden, denn " +
                 "beides ist starken Moden unterworfen und muß flexibel im Projektkontext gehandhabt werden. Das " +
                 "Verständnis von Disziplinen und dem logischen Ablauf hingegen ist immer gleich und dient somit als " +
                 "wichtiger methodischer Fixpunkt bei der Software-Entwicklung.",
      example:   "Die Prozesse schwanken seit Jahrzehnten sehr stark aufgrund konkreter Vorgehensmodelle (RUP, " +
                 "V-Modell/XT, Scrum, etc.). Das Handwerk unterliegt ebenfalls kontinuierlichen Veränderungen aufgrund " +
                 "immer wieder neuer konkreter Programmiermodelle (Programmiersprachen in Kombination mit APIs von " +
                 "Bibliotheken und Frameworks). Eine Disziplin wie Software Architecture und der zugehörige " +
                 "Arbeitsschritt Design haben sich hingegen über die Jahrzehnte nur sehr wenig verändert.",
      see:       "Rational Unified Process (RUP), msg.PROFI, Engelschall Software Engineering Metamodel (EF-02.1), " +
                 "Engelschall Software Engineering Workflow (EF-02.2), Engelschall Software Engineering Steps (EF-02.3)." },
    { id:        "bizdevops",
      name:      "BizDevOps",
      claim:     "Fachlichkeit, Entwicklung, Betrieb",
      motto:     "„BizDevOps Cycle“, „Doppel-Acht“",
      statement: "Den Ablauf im Software Engineering verstehen wir über logisch zusammenhängende Arbeitsschritte, die " +
                 "zwar Wasserfall-artig verstanden werden können, aber in der Praxis hoch iterativ durchlaufen werden." },
    { id:        "neigungen",
      name:      "Neigungen",
      claim:     "Fachlich, technisch, organisatorisch",
      motto:     "„Inclinations“",
      statement: "Im Software Engineering finden wir drei Arten von Personen, die von ihrer Grundstimmung, ihrer " +
                 "Motivation und ihrem Interesse jeweils grundsätzlich unterschiedlich sind. Eine primär fachliche " +
                 "Neigung führt zu Requirements Engineering, User Experience, Testing, Documentation oder Training. " +
                 "Eine primär technische Neigung führt zu Software Architecture, Software Development, Software " +
                 "Configuration Management, Software Deployment und Software Operations. Eine primär organisatorische " +
                 "Neigung führt zu Product Management, Project Management, Project Coaching und Process Methodology.",
      rationale: "Die drei primären Neigungen findet man in der IT an allen Stellen. Deswegen berücksichtigen wir im " +
                 "Software Engineering methodisch diese Neigungen, indem die Disziplinen nach diesen Neigungen " +
                 "gruppiert sind. Dadurch arbeiten Personen mit gleicher Neigung eng zusammen.",
      example:   "Fachliche Architektur (Fachkonzept, Anwendungssicht) und technische Architektur (IT-Konzept, " +
                 "Konstruktionssicht) sind zwar beides Architektur-Sichten, aber benötigen sehr unterschiedliche " +
                 "Motivation." }
]

/*  the tenets on Software Engineering, in English  */
const tenetsEngineeringEN: Tenet[] = [
    { id:        "disziplinen",
      name:      "Discipline Orientation",
      claim:     "Disciplines, Workflow, Process, Craftsmanship",
      motto:     "“Meta-Model of Software Engineering”",
      statement: "We understand Software Engineering through a meta-model, which primarily focuses on " +
                 "know-how-encapsulating disciplines and a logical workflow based on work steps, and which " +
                 "includes the concrete process and the underlying craftsmanship only with lower priority.",
      rationale: "Software Engineering should not primarily be understood from the process and the craftsmanship, " +
                 "because both are subject to strong fashions and have to be handled flexibly in the project " +
                 "context. The understanding of disciplines and the logical workflow, however, is always the same " +
                 "and thus serves as an important methodical fixed point in software development.",
      example:   "For decades, the processes have fluctuated very strongly because of concrete process models (RUP, " +
                 "V-Modell/XT, Scrum, etc.). The craftsmanship is also subject to continuous change because of " +
                 "ever new concrete programming models (programming languages in combination with the APIs of " +
                 "libraries and frameworks). A discipline like Software Architecture and the corresponding work " +
                 "step Design, however, have changed only very little over the decades.",
      see:       "Rational Unified Process (RUP), msg.PROFI, Engelschall Software Engineering Metamodel (EF-02.1), " +
                 "Engelschall Software Engineering Workflow (EF-02.2), Engelschall Software Engineering Steps (EF-02.3)." },
    { id:        "bizdevops",
      name:      "BizDevOps",
      claim:     "Business, Development, Operations",
      motto:     "“BizDevOps Cycle”, “Double Eight”",
      statement: "We understand the workflow in Software Engineering through logically connected work steps, which " +
                 "can be understood in a waterfall-like way, but which are passed through highly iteratively in practice." },
    { id:        "neigungen",
      name:      "Inclinations",
      claim:     "Domain-Oriented, Technical, Organizational",
      motto:     "“Inclinations”",
      statement: "In Software Engineering we find three kinds of persons, who each differ fundamentally in their " +
                 "basic mood, their motivation, and their interest. A primarily domain-oriented inclination leads to " +
                 "Requirements Engineering, User Experience, Testing, Documentation, or Training. A primarily " +
                 "technical inclination leads to Software Architecture, Software Development, Software " +
                 "Configuration Management, Software Deployment, and Software Operations. A primarily organizational " +
                 "inclination leads to Product Management, Project Management, Project Coaching, and Process Methodology.",
      rationale: "The three primary inclinations can be found everywhere in IT. That is why we methodically take " +
                 "these inclinations into account in Software Engineering, by grouping the disciplines according " +
                 "to these inclinations. As a result, persons with the same inclination work closely together.",
      example:   "Domain architecture (functional concept, Application View) and technical architecture (IT " +
                 "concept, Construction View) are both architecture views, but they require very different " +
                 "motivation." }
]

/*  the tenets on Software Engineering, per language  */
export const tenetsEngineering: L10n<Tenet[]> = { de: tenetsEngineeringDE, en: tenetsEngineeringEN }

/*  the tenets on Software Architecture, in German  */
const tenetsArchitectureDE: Tenet[] = [
    { id:        "dreiklang",
      name:      "Dreiklang",
      claim:     "Stabilität, Nützlichkeit, Erscheinungsbild",
      motto:     "„Vitruvian Statement on Architecture“",
      statement: "Architektur blickt auf eine sehr lange Tradition zurück. Bereits vor zwei Jahrtausenden hat Marcus " +
                 "Vitruvius Pollio kurz und knapp gesagt, auf was es dabei immer ankommt, um die übliche " +
                 "Erwartungshaltung zu treffen: „firmitas, utilitas et venustas“, also Stabilität, Nützlichkeit und " +
                 "Erscheinungsbild.",
      rationale: "Software Architecture ist eine Architektur-Disziplin, die sich zwar auf virtuelle Lösungen bezieht, " +
                 "dabei aber die gleichen Erwartungshaltungen von Menschen treffen muß, wie sie auch Bau-Architektur " +
                 "kennt. Software Architecture muß deshalb den gleichen Dreiklang berücksichtigen.",
      example:   "Eine Anwendung muß stabil sein, im Sinne von „nicht abstürzen“, „hohe Anfragelast beherrschen“ und " +
                 "„massiv viele Daten verarbeiten können“. Sie muß selbstverständlich die fachlichen Anforderungen " +
                 "erfüllen und somit insbesondere eine nützliche IT-Lösung sein. Außerdem muß sie in ihren " +
                 "Schnittstellen attraktiv sein, um auch über einen längeren Zeitraum bei der Benutzung eine hohe " +
                 "Akzeptanz zu besitzen." },
    { id:        "sichten",
      name:      "Sichten",
      claim:     "Sichten und Perspektiven",
      motto:     "„Anwendungssicht, Konstruktionssicht, Programmsicht“",
      statement: "Software-Architektur verstehen und dokumentieren wir über Sichten und Perspektiven. Bei einer Sicht " +
                 "wird eine bestimmte Sichtweise bzw. ein bestimmter Fokus eingenommen. Bei einer Perspektive wird " +
                 "ganzheitlich auf übergreifende Querschnittsaspekte eingegangen.",
      rationale: "Software-Architektur muß ein Komplexitätsproblem lösen. Dadurch müssen eine Vielzahl von Aspekten " +
                 "berücksichtigt werden. Dem üblichen Prinzip von „Teile & Herrsche“ folgend, versteht und " +
                 "dokumentiert man eine Architektur häppchenweise, um den Überblick zu wahren.",
      example:   "Bei den Sichten kann man eine Anwendungssicht, eine Konstruktionssicht und eine Programmsicht " +
                 "unterscheiden. Bei den Perspektiven kann man alle nicht-funktionalen Anforderungen sehen, aber " +
                 "insbesondere Security, Performance, Maintainability, etc.",
      see:       "Kruchten 4+1 Modell, Rozansky Viewpoints & Perspectives, Starke ARC42, etc." },
    { id:        "qualitaet",
      name:      "Qualität",
      claim:     "Gute Qualität ist alternativlos",
      motto:     "„If good quality is too expensive, try bad quality“",
      statement: "Qualität, egal nach welchem konkreten Meßkriterium, ist immer aufwendig und somit kostenintensiv. " +
                 "Es gibt kostentechnisch aber keine echte Alternative. Denn versucht man bei der initialen Erstellung " +
                 "von Software die Qualität und damit die Kosten zu reduzieren, führt dies später fast immer zu " +
                 "Problemen und insbesondere zu unerwünschten, aber absehbaren Folgekosten.",
      rationale: "Qualität ist kein „analoger Schieberegler“, welcher eine beliebige Einstellung erlaubt. Stattdessen " +
                 "müssen für eine qualitätsbasierte Kostenreduktion bei der Entwicklung immer wesentliche Aspekte als " +
                 "Ganzes weggelassen werden. Dies führt fast unweigerlich zu Folgekosten in der späteren Wartung. Es " +
                 "ist somit gesamtwirtschaftlich fast immer besser, gleich von Anfang an auf gute Qualität zu achten.",
      example:   "Man kann auf eine hohe automatisierte Testabdeckung verzichten. Es ist aber sehr schwierig, sinnvoll " +
                 "zu entscheiden, welche konkreten Tests man auslassen sollte. Also läßt man in der Praxis meist " +
                 "entweder irgendwelche Tests im nötigen Umfang weg oder verzichtet ganz auf zumindest automatisierte " +
                 "Tests. Bei jedem Refactoring, bei jeder Erweiterung und jeder Wartungsarbeit wird man später aber " +
                 "den Preis durch erheblich erhöhten Aufwand und/oder schlechte Stabilität der Anwendung bezahlen." },
    { id:        "studium",
      name:      "Studium",
      claim:     "Die Vergangenheit studieren",
      motto:     "„You cannot invent the future, if you don’t know the past“",
      statement: "Die IT-Welt erfindet sich seit Jahrzehnten kontinuierlich und mit sehr hoher Geschwindigkeit immer " +
                 "wieder selbst. Obwohl dies zu viel Innovation führt, gehen dadurch aber auch viele wertvolle Ideen " +
                 "und Konzepte regelmäßig unter, werden vergessen und kommen dann „from scratch“ unter einem neuen " +
                 "Namen wieder hervor. Es ist notwendig, daß wir in der IT verstärkt aus der eigenen Vergangenheit " +
                 "lernen, um die Zukunft bewußter und dadurch effizienter gestalten zu können.",
      rationale: "Man kann nichts Neues wirklich gezielt besser machen, wenn man den Status quo des Alten nicht zuvor " +
                 "genau studiert hat.",
      example:   "In einem Architektur-Studium werden Exkursionen gemacht, um bewußt von guten und schlechten Aspekten " +
                 "früherer Bauten zu lernen. Ein Informatik-Studium sollte ebenfalls dazu dienen, in der Industrie die " +
                 "guten und schlechten Aspekte eines konkreten betrieblichen Informationssystems (selbstverständlich " +
                 "unter einem NDA) unter Anleitung zu studieren." },
    { id:        "konzepte",
      name:      "Konzepte",
      claim:     "Entscheidender Ruhepol",
      motto:     "„Conceptualization is key“",
      statement: "Jeden Tag kommen in der IT neue Lösungen heraus: Libraries, Frameworks, Tools, Methods und vieles " +
                 "mehr. Um hier den Überblick nicht zu verlieren und sowohl effizient als auch effektiv zu agieren, " +
                 "ist eine hohe persönliche Konzeptstärke entscheidend. Diese sollte durch eine gezielt konzeptuelle " +
                 "Ausbildung und langjährige berufliche Erfahrung angeeignet werden.",
      rationale: "Grundlegende Konzepte haben eine deutlich höhere Halbwertszeit als konkrete Technologien oder " +
                 "Methoden. Außerdem erlauben sie einem, mit mehr Abstand und von einem Ruhepol aus die ständig sich " +
                 "umwälzende IT-Welt zu meistern.",
      example:   "Die unzähligen Netzwerkschnittstellen-Technologien wie RMI, SOAP, REST, Thrift, gRPC, Avro oder " +
                 "GraphQL können mit ihren Features und speziellen Terminologien sehr verwirrend sein. Wenn man " +
                 "versteht, daß konzeptuell seit Jahrzehnten immer nur zwei Arten der Kommunikation dabei umgesetzt " +
                 "werden (Fire-and-Forget Messaging und Request/Response), dann kann man mit viel mehr Ruhe den " +
                 "konkreten Technologien gegenübertreten, ohne einen Überraschungseffekt erwarten zu müssen." },
    { id:        "vernunft",
      name:      "Vernunft",
      claim:     "Nichts wird die IT grundlegend umwälzen",
      motto:     "„Down to earth“, „No Silver Bullet“",
      statement: "Die IT-Welt hofft seit Jahrzehnten auf das „nächste große Ding“ und springt ständig mit viel zu " +
                 "großer Begeisterung auf jede neue Technologie und jede neue Methode – immer in der Hoffnung, daß " +
                 "sich damit die Welt gleich grundlegend umwälzen wird. Deshalb sollte man immer mit Vernunft, einer " +
                 "gewissen Abgeklärtheit und einer gesunden Prise Skepsis jeder neuen Technologie und jeder neuen " +
                 "Methodik gegenübertreten.",
      rationale: "Vernunft, Abgeklärtheit und Skepsis helfen, um nicht kopflos und verwirrt durch die IT-Welt zu gehen " +
                 "und um nicht jeder kurzlebigen Modeerscheinung zu erliegen.",
      example:   "Man glaubt seit über zwei Jahrzehnten, daß man Software auch „malen“ kann und nicht mehr " +
                 "programmieren müßte. Auf den Fehlschlag Computer-Aided Software Engineering (CASE) folgte das zu " +
                 "akademische Model-Driven Development (MDD), nur um einige Jahre später unter dem Schlagwort Low-Code " +
                 "erneut in der Praxis zu enttäuschen." },
    { id:        "beharrlichkeit",
      name:      "Beharrlichkeit",
      claim:     "Bewertung und Standfestigkeit",
      motto:     "„Challenge Every Technology and Methodology“",
      statement: "Regelmäßig werden neue „Heilsbringer“ in der IT beschworen. Es ist absolut entscheidend, jeder " +
                 "dieser Technologien oder Methoden ketzerisch genug zu begegnen, um nicht der „nächsten Sau, die " +
                 "durchs Dorf getrieben wird“, blind hinterherzulaufen. Dazu ist eine objektive Bewertung, eine " +
                 "persönliche Meinungsbildung und ein standfestes Vertreten dieser gebildeten Meinung wünschenswert.",
      rationale: "Die IT unterliegt sehr vielen Moden und Hypes und dem seit Jahrzehnten andauernden Wunsch, die " +
                 "ultimative Lösung für die Probleme zu finden. Eine gesunde Skepsis und eine fast ketzerische " +
                 "Perspektive sind hier hilfreich, um das Richtige zu tun und nicht in blinden Aktionismus zu " +
                 "verfallen.",
      example:   "Agilität ist ein populäres Vorgehen in der Software-Entwicklung, welches dem gesellschaftlichen " +
                 "Zeitgeist von starker Autonomie, Eigenverantwortung und Teamarbeit entspricht. Dadurch wird in der " +
                 "Praxis oft gedacht, daß durch ein agiles Vorgehensmodell, wie beispielsweise das populäre Scrum, " +
                 "Software-Engineering-Projekte gemeistert werden können und daß traditionelle Rollen, wie die des " +
                 "Software-Architekten, nicht mehr notwendig sind. Dies ist aber ein Trugschluß. Denn einerseits kann " +
                 "der beste Prozeß fehlendes handwerkliches Können nicht heilen, andererseits benötigen gute " +
                 "Handwerker nicht wirklich einen stringenten, von außen vorgegebenen Prozeß. Außerdem muß man sich " +
                 "auch bei einem agilen Vorgehen um Software-Architektur kümmern und dabei muß auch eine Person (und " +
                 "kein Team) die Architektur-Entscheidungen verantworten und bei Fragestellungen herangezogen werden " +
                 "können." },
    { id:        "nachhaltigkeit",
      name:      "Nachhaltigkeit",
      claim:     "Wirtschaftlich, sozial und ökologisch vertretbar",
      motto:     "„Digital Sustainability“",
      statement: "Jede digitale Lösung sollte inhärent so konstruiert werden, daß sie nicht nur die Anforderungen " +
                 "bestmöglich erfüllt, sondern zusätzlich sowohl wirtschaftlich, sozial als auch ökologisch " +
                 "nachhaltig ist.",
      rationale: "Bereits aus der Natur ist bekannt, daß nur nachhaltiges Agieren in einem Ökosystem das Überleben " +
                 "langfristig sichert. Deshalb sollten auch IT-Lösungen nachhaltig sein, um nicht unnötige Kosten zu " +
                 "verursachen oder unnötigerweise wertvolle Ressourcen zu verschwenden.",
      example:   "Die Blockchain wurde durch Crypto-Currencies wie Bitcoin zu einer populären Lösung, so daß viele " +
                 "Jahre versucht wurde, weitere passende Probleme dafür zu finden. Abgesehen davon, daß diese Art des " +
                 "Vorgehens grundsätzlich unvernünftig ist, übersieht man gleichzeitig, daß der Einsatz einer " +
                 "Blockchain fast immer nicht nachhaltig ist. Denn die Blockchain bietet inhärent weder ein " +
                 "Datenschutz-gerechtes „Recht auf Vergessen“ von Informationen, noch, aufgrund des effektiv nicht zu " +
                 "ersetzenden Proof-of-Work-Ansatzes, ökologisch akzeptable Nebenwirkungen. Ein weiteres Beispiel ist " +
                 "der populäre Ansatz von Continuous Integration, also dem zentralen automatisierten Bauen und " +
                 "Integrieren von Software-Komponenten bei jeder beliebigen Source-Code-Änderung. Abgesehen davon, daß " +
                 "eine so oft stattfindende Integration für einen effizienten und effektiven " +
                 "Software-Entwicklungsprozeß gar nicht wirklich notwendig ist, wird hier, aufgrund von üblichen " +
                 "einfachen Laufzeiten von bis zu 1-2 Stunden, jede Menge vermeidbare Energie verschwendet." },
    { id:        "vollstaendigkeit",
      name:      "Vollständigkeit",
      claim:     "Form folgt Funktion",
      motto:     "„Bauhaus“",
      statement: "Die Darstellungsform von Architektur-relevanten Aspekten ist unwesentlich, die Ganzheitlichkeit der " +
                 "Betrachtung ist aber entscheidend.",
      rationale: "Egal wie die Darstellung ist, es ist entscheidend, daß am Ende an alles für die Architektur " +
                 "Wesentliche gedacht worden ist.",
      example:   "Die Notation der Spezifikation ist unwesentlich. Man kann mit textuellen DSLs, logischen " +
                 "Interaktionsdiagrammen oder ggf. auch mit visuellen Mockups die Dialoge beschreiben. Aber es ist " +
                 "wichtig, in jedem Fall die zentrale Dialogstruktur vollständig zu beschreiben." },
    { id:        "durchgaengigkeit",
      name:      "Durchgängigkeit",
      claim:     "Fachlichkeit zu Technik",
      motto:     "„Ubiquitous Language“",
      statement: "Die Architektur wird schrittweise von der Anwendungssicht über die Konstruktionssicht bis zur " +
                 "Programmsicht entwickelt und verfeinert und folgt einer stringenten Durchgängigkeit der fachlichen " +
                 "Konzepte und Nomenklatur.",
      rationale: "Die Fachlichkeit ist der Existenzgrund der Anwendung und die eingesetzte Technik ist immer nur " +
                 "zweitrangig.",
      example:   "Die Filesystem-Struktur des Quellcodes folgt auf den ersten Ebenen (Directory und File-Basename) " +
                 "stringent der fachlichen Struktur der Module und zeigt erst auf den weiteren Ebenen (File-Extension, " +
                 "Classes, Functions, etc.) technisch notwendige Aspekte." },
    { id:        "ganzheitlichkeit",
      name:      "Ganzheitlichkeit",
      claim:     "Breite vor Tiefe",
      motto:     "„Groß denken, klein handeln“",
      statement: "Die fachlichen und technischen Konzepte der Anwendung müssen ganzheitlich in der Breite durchdacht " +
                 "werden, auch wenn die (aktuelle) Implementierung davon nur einen gewissen Ausschnitt tiefgreifend " +
                 "umsetzt.",
      rationale: "Wenn man für eine kleine Implementierung auch nur eine kleine Konzeption ansetzt, verbaut man sich " +
                 "meist den Weg in die Zukunft oder benötigt später zumindest unverhältnismäßig hohe Änderungen.",
      example:   "Ein Minimum Viable Product (MVP) benötigt denselben ganzheitlichen technischen Durchstich wie das " +
                 "vollständige Produkt." },
    { id:        "wohlueberlegtheit",
      name:      "Wohlüberlegtheit",
      claim:     "Kenntnis vor Lösung",
      motto:     "„Anti-Agilität“",
      statement: "Die gute funktionale und nicht-funktionale Qualität der konkreten Lösung setzt die detaillierte " +
                 "Kenntnis des Problems und des verfügbaren Lösungsraums voraus.",
      rationale: "Man kann nur eine angemessene Lösung erschaffen, wenn man zuvor das Problem und die zur Verfügung " +
                 "stehenden Mittel ausreichend studiert, reflektiert und spezifiziert hat.",
      example:   "Ohne die erwartete Anzahl an parallel agierenden Clients vorab zu kennen oder zumindest anzunehmen, " +
                 "kann nicht entschieden werden, wie stark der Server skalieren können muß und was ein noch " +
                 "akzeptables Antwortverhalten ist." },
    { id:        "angemessenheit",
      name:      "Angemessenheit",
      claim:     "Lösung zu Problem",
      motto:     "„Over/Under-Engineering“",
      statement: "Für eine sinnvolle Lösung muß zuerst das Problem gut genug verstanden und argumentiert werden. " +
                 "Danach muß die Lösung dem Problem folgen und im sinnvollen und angemessenen Verhältnis dazu stehen.",
      rationale: "Es ist nicht sinnvoll, Probleme zu begeisternden Lösungen zu suchen oder die Lösung viel zu groß " +
                 "(Stichwort: Over-Engineering) oder viel zu klein (Stichwort: Minimalist Ethos bzw. „Less is More“) " +
                 "im Verhältnis zum Problem zu wählen.",
      example:   "Die Blockchain ist eine konkrete Lösung für nur ganz wenige spezielle Problemsituationen, auch wenn " +
                 "man sie aufgrund ihrer Allgemeinheit für alle möglichen Probleme verwenden kann. Sie ist somit an " +
                 "vielen Stellen zwar eine (technisch) mögliche Lösung, aber immer noch keine (dem konkreten Problem) " +
                 "angemessene Lösung." },
    { id:        "dialogisierung",
      name:      "Dialogisierung",
      claim:     "Logik folgt Dialogen",
      motto:     "„Dialog-getrieben“",
      statement: "Die Architektur-relevante Spezifikation der Anwendung basiert primär auf den Dialogen der " +
                 "Benutzeroberfläche, nur beschrieben durch die mit ihr verknüpften unterliegenden Daten und ihre " +
                 "logischen Interaktionen, statt konkreter optischer Darstellungen.",
      rationale: "Die Ablauflogik der Anwendung folgt primär den Dialogen.",
      example:   "Eine Shopping-Anwendung, welche u.a. die zwei Anwendungsfälle „Browse Product Catalog“ und " +
                 "„Checkout Shopping Cart“ umsetzt, wird inhärent mindestens zwei zugehörige Dialoge benötigen." },
    { id:        "dualitaet",
      name:      "Dualität",
      claim:     "Dialoge vs. Daten",
      motto:     "„Daten-getrieben“",
      statement: "Die Dialoge sind direkt mit dem Datenmodell verknüpft, d.h. jedes Eingabe- und Ausgabe-Feld in den " +
                 "Dialogen hat eine logische Verbindung zu den fachlichen Attributen von Entitäten im Datenmodell. Die " +
                 "Dialoge und die Entitäten stehen in einem fast direkten Zusammenhang.",
      rationale: "Fachliche Daten, die nie in der Benutzeroberfläche (oder einer anderen Schnittstelle) genutzt " +
                 "werden, wären unnötig und Felder der Benutzeroberfläche benötigen immer eine Datenquelle.",
      example:   "Eine Anwendung mit N Entitäten und M Relationships zwischen den Entitäten wird in etwa auch K x N " +
                 "Dialoge besitzen und L x M Dialog-Einbettungen oder Dialog-Absprünge." },
    { id:        "modularisierung",
      name:      "Modularisierung",
      claim:     "Kapselung folgt Zuständigkeit",
      motto:     "„Alles ist ein Modul“",
      statement: "Die Anwendung ist vollständig und ausschließlich in fachliche und technische Module aufgeteilt, " +
                 "welche jeweils wohldefinierte Zuständigkeiten kapseln.",
      rationale: "Eine gute Modularisierung ist die Voraussetzung für viele Aspekte der Architektur, einschließlich " +
                 "der zentralen Bewältigung von Komplexität und des guten Verständnisses.",
      example:   "Die Anwendung besitzt einen primären Modul-Schnitt, der den fachlichen Anwendungsfällen, Dialogen " +
                 "und Daten folgt, und nur sekundär einen Modul-Schnitt, der technischen Aspekten wie Libraries & " +
                 "Frameworks oder gruppierenden Layern & Slices folgt." },
    { id:        "operationenaufruf",
      name:      "Operationenaufruf",
      claim:     "Schnittstelle folgt Programmiermodell",
      motto:     "„RPC“",
      statement: "Die Schnittstellen zwischen Modulen folgen direkt dem Programmiermodell mit Modulen und ihren " +
                 "Operationen, d.h. die Module rufen sich über Operationen auf, unabhängig davon, ob es sich um einen " +
                 "lokalen (im Speicher) oder entfernten (über Netzwerk) Aufruf handelt.",
      rationale: "Die Module sind die primäre Einheit der Strukturierung, unabhängig davon, auf wie viele Programme " +
                 "(zwei im Falle von Client/Server oder viele im Falle von Microservices) sie verteilt sind. Das " +
                 "Programmiermodell sollte durch die Verteilung nicht gebrochen werden.",
      example:   "REST ist eine im World-Wide-Web populäre Schnittstellen-Technologie, für die Verbindung der Module " +
                 "im Client und Server eines betrieblichen Informationssystems dagegen ist sie ungeeignet. Denn REST " +
                 "ist Ressourcen- statt Operationen-fokussiert, die gelobte Leichtgewichtigkeit von REST ist " +
                 "eigentlich eine Unterspezifikation und REST erlaubt dem Client keine unterschiedlichen " +
                 "Zugriffsmuster im Kontext des Responsive Design." }
]

/*  the tenets on Software Architecture, in English  */
const tenetsArchitectureEN: Tenet[] = [
    { id:        "dreiklang",
      name:      "Triad",
      claim:     "Stability, Utility, Appearance",
      motto:     "“Vitruvian Statement on Architecture”",
      statement: "Architecture looks back on a very long tradition. Already two millennia ago, Marcus Vitruvius " +
                 "Pollio stated concisely what always matters in order to meet the usual expectations: " +
                 "“firmitas, utilitas et venustas”, that is, stability, utility, and appearance.",
      rationale: "Software Architecture is an architecture discipline which relates to virtual solutions, but which " +
                 "nevertheless has to meet the same expectations of people as building architecture does. " +
                 "Software Architecture therefore has to take the same triad into account.",
      example:   "An application has to be stable, in the sense of “not crashing”, “handling a high request load”, " +
                 "and “being able to process massive amounts of data”. It naturally has to fulfill the functional " +
                 "requirements and thus, in particular, be a useful IT solution. In addition, it has to be " +
                 "attractive in its interfaces, in order to enjoy a high acceptance in use even over a longer " +
                 "period of time." },
    { id:        "sichten",
      name:      "Views",
      claim:     "Views and Perspectives",
      motto:     "“Application View, Construction View, Program View”",
      statement: "We understand and document software architecture through views and perspectives. With a view, a " +
                 "certain point of view or a certain focus is taken. With a perspective, overarching cross-cutting " +
                 "aspects are addressed holistically.",
      rationale: "Software architecture has to solve a complexity problem. As a result, a multitude of aspects has " +
                 "to be taken into account. Following the usual principle of “Divide & Conquer”, one understands " +
                 "and documents an architecture bit by bit, in order to keep the overview.",
      example:   "Among the views, one can distinguish an Application View, a Construction View, and a Program View. " +
                 "Among the perspectives, one can see all non-functional requirements, but in particular " +
                 "Security, Performance, Maintainability, etc.",
      see:       "Kruchten 4+1 Model, Rozansky Viewpoints & Perspectives, Starke ARC42, etc." },
    { id:        "qualitaet",
      name:      "Quality",
      claim:     "There Is No Alternative to Good Quality",
      motto:     "“If good quality is too expensive, try bad quality”",
      statement: "Quality, no matter by which concrete measurement criterion, is always laborious and thus " +
                 "cost-intensive. In terms of costs, however, there is no real alternative. For if one tries to " +
                 "reduce the quality, and thus the costs, during the initial creation of software, this later " +
                 "almost always leads to problems and in particular to undesired, but foreseeable follow-up costs.",
      rationale: "Quality is not an “analog slider” which allows an arbitrary setting. Instead, for a quality-based " +
                 "cost reduction during development, essential aspects always have to be left out as a whole. This " +
                 "almost inevitably leads to follow-up costs in the later maintenance. In overall economic terms, " +
                 "it is thus almost always better to pay attention to good quality right from the start.",
      example:   "One can do without a high automated test coverage. But it is very difficult to decide reasonably " +
                 "which concrete tests one should leave out. So, in practice, one mostly either leaves out some " +
                 "arbitrary tests to the necessary extent or does without at least automated tests entirely. With " +
                 "every refactoring, with every extension, and with every maintenance task, however, one will " +
                 "later pay the price through considerably increased effort and/or poor stability of the application." },
    { id:        "studium",
      name:      "Study",
      claim:     "Studying the Past",
      motto:     "“You cannot invent the future, if you don’t know the past”",
      statement: "For decades, the IT world has been reinventing itself continuously and at a very high speed. " +
                 "Although this leads to a lot of innovation, many valuable ideas and concepts also regularly get " +
                 "lost this way, are forgotten, and then re-emerge “from scratch” under a new name. It is " +
                 "necessary that we in IT increasingly learn from our own past, in order to be able to shape the " +
                 "future more consciously and thereby more efficiently.",
      rationale: "One cannot really make something new better in a targeted way if one has not closely studied " +
                 "the status quo of the old beforehand.",
      example:   "In architecture studies, excursions are made in order to deliberately learn from good and bad " +
                 "aspects of earlier buildings. Computer science studies should likewise serve to study, under " +
                 "guidance, the good and bad aspects of a concrete business information system in industry " +
                 "(under an NDA, of course)." },
    { id:        "konzepte",
      name:      "Concepts",
      claim:     "Decisive Haven of Calm",
      motto:     "“Conceptualization is key”",
      statement: "Every day, new solutions are released in IT: libraries, frameworks, tools, methods, and much " +
                 "more. In order not to lose the overview here and to act both efficiently and effectively, a high " +
                 "personal conceptual strength is decisive. It should be acquired through a deliberately conceptual " +
                 "education and many years of professional experience.",
      rationale: "Fundamental concepts have a considerably longer half-life than concrete technologies or methods. " +
                 "In addition, they allow one to master the constantly churning IT world with more distance and " +
                 "from a haven of calm.",
      example:   "The countless network interface technologies like RMI, SOAP, REST, Thrift, gRPC, Avro, or GraphQL " +
                 "can be very confusing with their features and special terminologies. If one understands that, " +
                 "conceptually, only two kinds of communication have always been realized with them for decades " +
                 "(Fire-and-Forget Messaging and Request/Response), then one can face the concrete technologies " +
                 "much more calmly, without having to expect a surprise effect." },
    { id:        "vernunft",
      name:      "Reason",
      claim:     "Nothing Will Fundamentally Revolutionize IT",
      motto:     "“Down to earth”, “No Silver Bullet”",
      statement: "For decades, the IT world has been hoping for the “next big thing” and constantly jumps onto " +
                 "every new technology and every new method with far too much enthusiasm – always in the hope that " +
                 "it will fundamentally revolutionize the world right away. Therefore, one should always face every " +
                 "new technology and every new methodology with reason, a certain level-headedness, and a healthy " +
                 "pinch of skepticism.",
      rationale: "Reason, level-headedness, and skepticism help not to walk through the IT world headless and " +
                 "confused, and not to succumb to every short-lived fad.",
      example:   "For more than two decades, people have believed that software can also be “painted” and would " +
                 "no longer have to be programmed. The failure of Computer-Aided Software Engineering (CASE) was " +
                 "followed by the too academic Model-Driven Development (MDD), only to disappoint in practice once " +
                 "again a few years later under the buzzword Low-Code." },
    { id:        "beharrlichkeit",
      name:      "Persistence",
      claim:     "Assessment and Steadfastness",
      motto:     "“Challenge Every Technology and Methodology”",
      statement: "New “saviors” are regularly invoked in IT. It is absolutely decisive to meet each of these " +
                 "technologies or methods heretically enough, in order not to blindly run after the “next fad " +
                 "paraded through the village”. For this, an objective assessment, the forming of a personal " +
                 "opinion, and a steadfast advocacy of this formed opinion are desirable.",
      rationale: "IT is subject to very many fashions and hypes and to the desire, lasting for decades, to find " +
                 "the ultimate solution for the problems. A healthy skepticism and an almost heretical perspective " +
                 "are helpful here, in order to do the right thing and not to fall into blind actionism.",
      example:   "Agility is a popular approach in software development, which corresponds to the social zeitgeist " +
                 "of strong autonomy, personal responsibility, and teamwork. As a result, it is often thought in " +
                 "practice that Software Engineering projects can be mastered through an agile process model, like " +
                 "the popular Scrum, and that traditional roles, like that of the software architect, are no " +
                 "longer necessary. But this is a fallacy. For, on the one hand, the best process cannot cure " +
                 "missing craftsmanship; on the other hand, good craftsmen do not really need a stringent process " +
                 "imposed from the outside. In addition, one has to take care of software architecture even with " +
                 "an agile approach, and here, too, one person (and not a team) has to be responsible for the " +
                 "architecture decisions and has to be available for consultation on questions." },
    { id:        "nachhaltigkeit",
      name:      "Sustainability",
      claim:     "Economically, Socially, and Ecologically Justifiable",
      motto:     "“Digital Sustainability”",
      statement: "Every digital solution should inherently be constructed in such a way that it not only fulfills " +
                 "the requirements in the best possible way, but additionally is economically, socially, as well " +
                 "as ecologically sustainable.",
      rationale: "It is already known from nature that only sustainable action in an ecosystem secures survival in " +
                 "the long term. Therefore, IT solutions should also be sustainable, in order not to cause " +
                 "unnecessary costs or to unnecessarily waste valuable resources.",
      example:   "The blockchain became a popular solution through cryptocurrencies like Bitcoin, so that for many " +
                 "years people tried to find further fitting problems for it. Apart from the fact that this kind of " +
                 "approach is fundamentally unreasonable, one overlooks at the same time that the use of a " +
                 "blockchain is almost always not sustainable. For the blockchain inherently offers neither a " +
                 "privacy-compliant “right to be forgotten” for information nor, because of the effectively " +
                 "irreplaceable proof-of-work approach, ecologically acceptable side effects. A further example is " +
                 "the popular approach of Continuous Integration, that is, the central automated building and " +
                 "integrating of software components on every arbitrary source code change. Apart from the fact " +
                 "that an integration taking place this often is not really necessary at all for an efficient and " +
                 "effective software development process, a lot of avoidable energy is wasted here, because of " +
                 "usual simple run-times of up to 1-2 hours." },
    { id:        "vollstaendigkeit",
      name:      "Completeness",
      claim:     "Form Follows Function",
      motto:     "“Bauhaus”",
      statement: "The form of presentation of architecture-relevant aspects is insignificant, but the holisticity " +
                 "of the consideration is decisive.",
      rationale: "No matter what the presentation looks like, it is decisive that in the end everything essential " +
                 "for the architecture has been thought of.",
      example:   "The notation of the specification is insignificant. One can describe the dialogs with textual " +
                 "DSLs, logical interaction diagrams, or, if applicable, also with visual mockups. But it is " +
                 "important to completely describe the central dialog structure in any case." },
    { id:        "durchgaengigkeit",
      name:      "Continuity",
      claim:     "Domain to Technology",
      motto:     "“Ubiquitous Language”",
      statement: "The architecture is developed and refined step by step from the Application View, via the " +
                 "Construction View, to the Program View, and follows a stringent continuity of the domain " +
                 "concepts and nomenclature.",
      rationale: "The domain is the reason for the existence of the application, and the technology used is always " +
                 "only secondary.",
      example:   "On its first levels (directory and file basename), the filesystem structure of the source code " +
                 "stringently follows the domain structure of the modules, and shows technically necessary aspects " +
                 "only on the further levels (file extension, classes, functions, etc.)." },
    { id:        "ganzheitlichkeit",
      name:      "Holisticity",
      claim:     "Breadth Before Depth",
      motto:     "“Think big, act small”",
      statement: "The domain and technical concepts of the application have to be thought through holistically in " +
                 "their breadth, even if the (current) implementation realizes only a certain part of them in depth.",
      rationale: "If one applies only a small conception for a small implementation, one mostly blocks one’s way " +
                 "into the future or at least needs disproportionately large changes later.",
      example:   "A Minimum Viable Product (MVP) needs the same holistic technical end-to-end cut as the complete " +
                 "product." },
    { id:        "wohlueberlegtheit",
      name:      "Thoughtfulness",
      claim:     "Knowledge Before Solution",
      motto:     "“Anti-Agility”",
      statement: "The good functional and non-functional quality of the concrete solution presupposes the detailed " +
                 "knowledge of the problem and of the available solution space.",
      rationale: "One can only create an adequate solution if one has sufficiently studied, reflected on, and " +
                 "specified the problem and the available means beforehand.",
      example:   "Without knowing, or at least assuming, the expected number of clients acting in parallel " +
                 "beforehand, it cannot be decided how strongly the server has to be able to scale and what a " +
                 "still acceptable response behavior is." },
    { id:        "angemessenheit",
      name:      "Adequacy",
      claim:     "Solution to Problem",
      motto:     "“Over/Under-Engineering”",
      statement: "For a reasonable solution, the problem first has to be understood and argued well enough. " +
                 "After that, the solution has to follow the problem and be in a reasonable and adequate relation to it.",
      rationale: "It is not reasonable to search for problems for exciting solutions, or to choose the solution " +
                 "far too large (keyword: Over-Engineering) or far too small (keyword: Minimalist Ethos or “Less " +
                 "is More”) in relation to the problem.",
      example:   "The blockchain is a concrete solution for only very few special problem situations, even though, " +
                 "because of its generality, it can be used for all kinds of problems. In many places, it is thus " +
                 "a (technically) possible solution, but still not a solution adequate (to the concrete problem)." },
    { id:        "dialogisierung",
      name:      "Dialogization",
      claim:     "Logic Follows Dialogs",
      motto:     "“Dialog-driven”",
      statement: "The architecture-relevant specification of the application is primarily based on the dialogs of " +
                 "the user interface, described only by the underlying data linked to them and their logical " +
                 "interactions, instead of concrete visual presentations.",
      rationale: "The control flow logic of the application primarily follows the dialogs.",
      example:   "A shopping application which, among others, realizes the two use cases “Browse Product Catalog” " +
                 "and “Checkout Shopping Cart” will inherently need at least two corresponding dialogs." },
    { id:        "dualitaet",
      name:      "Duality",
      claim:     "Dialogs vs. Data",
      motto:     "“Data-driven”",
      statement: "The dialogs are directly linked to the data model, i.e., each input and output field in the " +
                 "dialogs has a logical connection to the domain attributes of entities in the data model. The " +
                 "dialogs and the entities are in an almost direct relationship.",
      rationale: "Domain data which is never used in the user interface (or another interface) would be " +
                 "unnecessary, and fields of the user interface always need a data source.",
      example:   "An application with N entities and M relationships between the entities will also have about " +
                 "K x N dialogs and L x M dialog embeddings or dialog jumps." },
    { id:        "modularisierung",
      name:      "Modularization",
      claim:     "Encapsulation Follows Responsibility",
      motto:     "“Everything is a module”",
      statement: "The application is completely and exclusively divided into domain and technical modules, each of " +
                 "which encapsulates well-defined responsibilities.",
      rationale: "A good modularization is the prerequisite for many aspects of the architecture, including the " +
                 "central mastering of complexity and the good understanding.",
      example:   "The application has a primary module cut, which follows the domain use cases, dialogs, and data, " +
                 "and only secondarily a module cut, which follows technical aspects like libraries & frameworks " +
                 "or grouping layers & slices." },
    { id:        "operationenaufruf",
      name:      "Operation Call",
      claim:     "Interface Follows Programming Model",
      motto:     "“RPC”",
      statement: "The interfaces between modules directly follow the programming model with modules and their " +
                 "operations, i.e., the modules call each other through operations, regardless of whether it is a " +
                 "local (in memory) or remote (over the network) call.",
      rationale: "The modules are the primary unit of structuring, regardless of how many programs (two in the " +
                 "case of Client/Server or many in the case of Microservices) they are distributed over. The " +
                 "programming model should not be broken by the distribution.",
      example:   "REST is an interface technology popular in the World Wide Web, but for connecting the modules in " +
                 "the client and the server of a business information system it is unsuitable. For REST is " +
                 "resource-focused instead of operation-focused, the praised lightweightness of REST is actually " +
                 "an underspecification, and REST does not allow the client different access patterns in the " +
                 "context of Responsive Design." }
]

/*  the tenets on Software Architecture, per language  */
export const tenetsArchitecture: L10n<Tenet[]> = { de: tenetsArchitectureDE, en: tenetsArchitectureEN }

