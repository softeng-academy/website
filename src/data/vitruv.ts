/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  the Vitruv Architecture Tenets of the book project Vitruv.
    The tenets and their aspects were coined in German and carry an English
    name, too: each language shows its own name and, as a gloss, the name
    in the other language.  */

import type { L10n } from "./i18n.ts"

/*  a single aspect of a Vitruv tenet, in one language  */
export interface VitruvAspect {
    name:       string          /*  name of the aspect                    */
    foreign:    string          /*  its name in the other language        */
    text:       string          /*  explanation of the aspect             */
}

/*  a single Vitruv tenet, in one language  */
export interface VitruvTenet {
    id:         string          /*  fragment identifier                   */
    name:       string          /*  name of the tenet                     */
    foreign:    string          /*  its name in the other language        */
    quote:      string          /*  the quote introducing the tenet       */
    author:     string          /*  the author of the quote               */
    lang:       "de" | "en"     /*  the language of the quote             */
    statement:  string          /*  the tenet itself                      */
    rationale:  string          /*  why the tenet matters                 */
    aspects:    VitruvAspect[]  /*  the three aspects of the tenet        */
}

/*  the first three tenets: the approach to follow, in German  */
const vitruvApproachDE: VitruvTenet[] = [
    { id:        "vitruv-wohlueberlegtheit",
      name:      "Wohlüberlegtheit",
      foreign:   "Thoughtfulness",
      quote:     "If you think it’s expensive to hire a professional, wait until you hire an amateur.",
      author:    "Red Adair",
      lang:      "en",
      statement: "Die Wohlüberlegtheit sollte man als Architekt grundsätzlich an den Tag legen, um effizient und " +
                 "effektiv zu agieren.",
      rationale: "Dies entspricht dem üblichen Handeln eines Ingenieurs. Dieser baut nicht einfach eine Brücke und " +
                 "schaut dann, ob sie stabil genug ist. Er macht vor dem Bau alle relevanten statischen Überlegungen, " +
                 "so daß bei der Realisierung bereits klar ist, daß sie stabil genug sein wird. Dies gilt analog auch " +
                 "für den Software-Architekten.",
      aspects: [
          { name:    "Lob der Spezifikation",
            foreign: "Praise of Specification",
            text:    "Eine Realisierung basiert immer auf einer klaren, präzisen und bindenden Spezifikation. Diese " +
                     "kann in Zeiten von Agilität gerne iterativ entwickelt werden. Software-Entwicklung sollte aber " +
                     "niemals dem überzeichneten Mantra „VHIT – Vom Hirn ins Terminal“ folgen. Stattdessen hat jeder " +
                     "Realisierungsschritt einen vorgeschalteten, wertvollen Spezifikationsschritt. Spezifikationen " +
                     "schaffen außerdem einen gemeinsamen Bezugspunkt mit meßbaren Kriterien, anhand dessen die " +
                     "spätere Lösung sinnvoll überprüft werden kann." },
          { name:    "Denken in Schnittstellen",
            foreign: "Thinking in Interfaces",
            text:    "Funktionalitäten werden immer über Schnittstellen angesprochen. „Shea’s Law“ aus „Akin’s Laws of " +
                     "Spacecraft Design“ sagt: „The ability to improve a design occurs primarily at the interfaces. " +
                     "This is also the prime location for screwing it up.“ Aus diesem Grund sollte größter Wert auf die " +
                     "Schnittstellen gelegt werden. Entscheidend ist dabei das Prinzip des „Information Hiding“, damit " +
                     "der Bereitsteller der Schnittstelle flexibel bleibt. Denn wären alle Informationen dahinter für " +
                     "die Nutzer transparent, würden diese davon abhängen und müßten jede Änderung mittragen." },
          { name:    "Form folgt Funktion",
            foreign: "Form follows Function",
            text:    "Getreu dem alten Bauhaus-Prinzip kann die Spezifikation in einer beliebigen Form erstellt werden. " +
                     "Ob sie als Prosa-lastiges Dokument oder als Hyperlink-basierte Wiki-Seiten geschrieben wird, ist " +
                     "nicht entscheidend. Wichtig ist, daß über eine Spezifikation vor der Realisierung an alles " +
                     "Wichtige und Relevante sinnvoll gedacht wurde." }
      ] },
    { id:        "vitruv-angemessenheit",
      name:      "Angemessenheit",
      foreign:   "Adequacy",
      quote:     "Es liegt in der menschlichen Natur, vernünftig zu denken und unlogisch zu handeln.",
      author:    "Anatole France",
      lang:      "de",
      statement: "Die Angemessenheit sollte man als Architekt im Hinterkopf behalten, um ebenfalls effizient und " +
                 "effektiv zu agieren.",
      rationale: "Die Angemessenheit ist eine der allerschwierigsten Tugenden für Software-Architekten. Denn die " +
                 "IT-Welt bietet so viele nützliche Teillösungen, daß so mancher Architekt sich wie in „Charlie und " +
                 "die Schokoladenfabrik“ vorkommt, ein „Allmachtserleben“ verspürt und somit immer Gefahr läuft, sehr " +
                 "schnell in der Lösungsfindung vollkommen zu übertreiben.",
      aspects: [
          { name:    "Lösung paßt zu Problem",
            foreign: "Solution fits Problem",
            text:    "Die konkrete Lösung muß sich immer am konkreten Problem orientieren. Ein „Man macht das " +
                     "heutzutage so!“ gibt es nicht. Nur weil man Software in Containern liefert, muß nicht jede " +
                     "Laufzeitumgebung auf der Welt Kubernetes-basiert sein. Nur weil viele 24x7-Shops einen " +
                     "DevOps-Ansatz fahren, muß nicht alles auf der Welt Continuous Integration / Continuous Deployment " +
                     "(CI/CD) nutzen. Und nur weil Bitcoin erfolgreich auf Blockchain basiert, muß man nicht glauben, " +
                     "daß die Blockchain wirklich die Zukunft der Datenspeicherung ist." },
          { name:    "Gebrauchseignung",
            foreign: "Fitness for Purpose",
            text:    "Die Gebrauchseignung umschreibt eine Qualität, die auch wirklich den Erwartungen der Stakeholder " +
                     "entspricht. Die Lösung erfüllt also ihren gedachten Zweck. Im Kontext von Software-Architektur " +
                     "bedeutet das insbesondere, daß die Lösung ihre funktionalen (Funktionalität, „Shall Do“) und " +
                     "nicht-funktionalen (Qualität, „Shall Be“) Anforderungen sinnvoll erfüllt." },
          { name:    "Paßgenauigkeit",
            foreign: "Accuracy of Fit",
            text:    "Die Lösung erfüllt nicht nur ihre Anforderungen, sondern adressiert diese auch in einer Weise, die " +
                     "perfekt auf die spezifischen Rahmenbedingungen abgestimmt ist. „Akin’s Laws of Spacecraft " +
                     "Design“ sagt: „Design is based on requirements. There’s no justification for designing something " +
                     "one bit ‚better‘ than the requirements dictate.“ Die Lösung sollte also niemals übertreiben und " +
                     "immer sehr spezifisch auf die konkreten Anforderungen eingehen." }
      ] },
    { id:        "vitruv-ganzheitlichkeit",
      name:      "Ganzheitlichkeit",
      foreign:   "Holisticity",
      quote:     "When teaching a rapidly changing technology, perspective is more important than content.",
      author:    "Richard E. Pattis",
      lang:      "en",
      statement: "Die Ganzheitlichkeit sollte man als Architekt beachten, um sowohl verständliche als auch vernünftige " +
                 "Lösungen zu entwickeln.",
      rationale: "Ganzheitlichkeit bedeutet, immer über drei Sichten zu agieren: von der Anwendungssicht " +
                 "(Fachlichkeit) über die Konstruktionssicht (Architektur) bis hin zur Programmsicht (Technologie). " +
                 "Außerdem sollte eine hohe Durchgängigkeit über diese drei Sichten gewährleistet werden, indem " +
                 "insbesondere auch die gleichen Begriffe und Bezeichner konsistent verwendet werden.",
      aspects: [
          { name:    "Anwendungssicht",
            foreign: "Application View",
            text:    "Diese erste Sicht betrifft die Anwendung bzw. deren Fachlichkeit. Sie ist üblicherweise das " +
                     "Ergebnis der Disziplinen Requirements Engineering und Domain Modeling. Vitruv fängt bewußt bei " +
                     "dieser Sicht an, und nicht erst bei der Konstruktionssicht, da alle Design-Überlegungen auf die " +
                     "konkrete Fachlichkeit bezogen sein sollten." },
          { name:    "Konstruktionssicht",
            foreign: "Construction View",
            text:    "Diese zweite Sicht betrifft die Konstruktion (im Englischen üblicherweise „Design“ genannt) bzw. " +
                     "deren Architektur. Sie ist üblicherweise das Ergebnis der Disziplinen Software Architecture und " +
                     "System Architecture. Hier findet man alle traditionellen Design-Überlegungen, insbesondere aber " +
                     "die Modularisierung." },
          { name:    "Programmsicht",
            foreign: "Program View",
            text:    "Diese dritte Sicht betrifft die Implementierung bzw. deren Codierung. Sie ist üblicherweise das " +
                     "Ergebnis der Disziplinen Software Development und Software Refactoring. Dem abgewandelten Spruch " +
                     "„In Code Veritas“ folgend, liegt hier am Ende immer die Wahrheit. Deshalb kennt Vitruv bewußt " +
                     "eine dedizierte Programmsicht, obwohl die meisten Lehrbücher zu Architektur dies nicht tun. Die " +
                     "Programmierung ist aber nichts anderes als Architektur, lediglich ausgedrückt durch viel mehr " +
                     "Details (Code) und auf einer niedrigeren Abstraktionsebene." }
      ] }
]

/*  the first three tenets: the approach to follow, in English  */
const vitruvApproachEN: VitruvTenet[] = [
    { id:        "vitruv-wohlueberlegtheit",
      name:      "Thoughtfulness",
      foreign:   "Wohlüberlegtheit",
      quote:     "If you think it’s expensive to hire a professional, wait until you hire an amateur.",
      author:    "Red Adair",
      lang:      "en",
      statement: "As an architect, one should always display thoughtfulness, in order to act efficiently and " +
                 "effectively.",
      rationale: "This corresponds to the usual way an engineer acts. He does not simply build a bridge and then " +
                 "check whether it is stable enough. Before the construction, he makes all relevant structural " +
                 "considerations, so that during the realization it is already clear that it will be stable " +
                 "enough. This analogously also holds for the software architect.",
      aspects: [
          { name:    "Praise of Specification",
            foreign: "Lob der Spezifikation",
            text:    "A realization is always based on a clear, precise, and binding specification. In times of " +
                     "agility, it may well be developed iteratively. But software development should never follow " +
                     "the exaggerated mantra “VHIT – Vom Hirn ins Terminal” (from the brain into the terminal). " +
                     "Instead, every realization step has an upstream, valuable specification step. Specifications " +
                     "additionally create a common point of reference with measurable criteria, against which the " +
                     "later solution can be reasonably checked." },
          { name:    "Thinking in Interfaces",
            foreign: "Denken in Schnittstellen",
            text:    "Functionalities are always addressed through interfaces. “Shea’s Law” from “Akin’s Laws of " +
                     "Spacecraft Design” says: “The ability to improve a design occurs primarily at the interfaces. " +
                     "This is also the prime location for screwing it up.” For this reason, the greatest importance " +
                     "should be attached to the interfaces. Decisive here is the principle of “Information Hiding”, " +
                     "so that the provider of the interface stays flexible. For if all information behind it were " +
                     "transparent to the users, they would depend on it and would have to go along with every change." },
          { name:    "Form follows Function",
            foreign: "Form folgt Funktion",
            text:    "True to the old Bauhaus principle, the specification can be created in an arbitrary form. " +
                     "Whether it is written as a prose-heavy document or as hyperlink-based wiki pages is " +
                     "not decisive. What matters is that, through a specification, everything important and " +
                     "relevant was reasonably thought of before the realization." }
      ] },
    { id:        "vitruv-angemessenheit",
      name:      "Adequacy",
      foreign:   "Angemessenheit",
      quote:     "Es liegt in der menschlichen Natur, vernünftig zu denken und unlogisch zu handeln.",
      author:    "Anatole France",
      lang:      "de",
      statement: "As an architect, one should keep adequacy in the back of one’s mind, in order to likewise act " +
                 "efficiently and effectively.",
      rationale: "Adequacy is one of the most difficult virtues of all for software architects. For the IT world " +
                 "offers so many useful partial solutions that many an architect feels like being in “Charlie and " +
                 "the Chocolate Factory”, senses an “experience of omnipotence”, and thus always runs the risk of " +
                 "very quickly overdoing it completely in finding the solution.",
      aspects: [
          { name:    "Solution fits Problem",
            foreign: "Lösung paßt zu Problem",
            text:    "The concrete solution always has to be oriented towards the concrete problem. There is no " +
                     "“This is how it is done nowadays!”. Just because one ships software in containers, not every " +
                     "run-time environment in the world has to be Kubernetes-based. Just because many 24x7 shops " +
                     "follow a DevOps approach, not everything in the world has to use Continuous Integration / " +
                     "Continuous Deployment (CI/CD). And just because Bitcoin is successfully based on blockchain, " +
                     "one does not have to believe that the blockchain really is the future of data storage." },
          { name:    "Fitness for Purpose",
            foreign: "Gebrauchseignung",
            text:    "Fitness for purpose describes a quality which really meets the expectations of the " +
                     "stakeholders. The solution thus fulfills its intended purpose. In the context of software " +
                     "architecture, this means in particular that the solution reasonably fulfills its functional " +
                     "(functionality, “Shall Do”) and non-functional (quality, “Shall Be”) requirements." },
          { name:    "Accuracy of Fit",
            foreign: "Paßgenauigkeit",
            text:    "The solution not only fulfills its requirements, but also addresses them in a way which is " +
                     "perfectly attuned to the specific constraints. “Akin’s Laws of Spacecraft Design” says: " +
                     "“Design is based on requirements. There’s no justification for designing something one bit " +
                     "‘better’ than the requirements dictate.” The solution should thus never overdo it and always " +
                     "respond very specifically to the concrete requirements." }
      ] },
    { id:        "vitruv-ganzheitlichkeit",
      name:      "Holisticity",
      foreign:   "Ganzheitlichkeit",
      quote:     "When teaching a rapidly changing technology, perspective is more important than content.",
      author:    "Richard E. Pattis",
      lang:      "en",
      statement: "As an architect, one should observe holisticity, in order to develop both comprehensible and " +
                 "reasonable solutions.",
      rationale: "Holisticity means always acting through three views: from the Application View (domain) via " +
                 "the Construction View (architecture) down to the Program View (technology). In addition, a " +
                 "high continuity across these three views should be ensured, in particular by also consistently " +
                 "using the same terms and identifiers.",
      aspects: [
          { name:    "Application View",
            foreign: "Anwendungssicht",
            text:    "This first view concerns the application, or rather its domain. It is usually the " +
                     "result of the disciplines Requirements Engineering and Domain Modeling. Vitruv deliberately " +
                     "starts with this view, instead of with the Construction View, as all design considerations " +
                     "should be related to the concrete domain." },
          { name:    "Construction View",
            foreign: "Konstruktionssicht",
            text:    "This second view concerns the construction (in English usually called “Design”), or rather its " +
                     "architecture. It is usually the result of the disciplines Software Architecture " +
                     "and System Architecture. Here one finds all traditional design considerations, but in " +
                     "particular the modularization." },
          { name:    "Program View",
            foreign: "Programmsicht",
            text:    "This third view concerns the implementation, or rather its coding. It is usually the " +
                     "result of the disciplines Software Development and Software Refactoring. Following the " +
                     "modified saying “In Code Veritas”, the truth always lies here in the end. That is why Vitruv " +
                     "deliberately knows a dedicated Program View, although most textbooks on architecture do not. " +
                     "But programming is nothing other than architecture, merely expressed through many more " +
                     "details (code) and on a lower level of abstraction." }
      ] }
]

/*  the first three tenets, per language  */
export const vitruvApproach: L10n<VitruvTenet[]> = { de: vitruvApproachDE, en: vitruvApproachEN }

/*  the last three tenets: the realization of a solution, in German  */
const vitruvRealizationDE: VitruvTenet[] = [
    { id:        "vitruv-abstraktion",
      name:      "Abstraktion",
      foreign:   "Abstraction",
      quote:     "Life is complicated… but we use simple abstractions to deal with it.",
      author:    "Adrian Cockcroft",
      lang:      "en",
      statement: "Die Abstraktion benötigt man bei jeder Art von Design-Überlegungen dringend, um diese verständlich " +
                 "und präzise werden zu lassen.",
      rationale: "Der bekannte Informatiker Edsger W. Dijkstra sagte bereits: „The purpose of abstraction is not to be " +
                 "vague, but to create a new semantic level in which one can be absolutely precise.“ Die Informatik " +
                 "selbst ist primär eine Wissenschaft der Modellierung und Abstraktion.",
      aspects: [
          { name:    "Modellierung",
            foreign: "Modeling",
            text:    "Dies bezeichnet den methodischen Prozeß, bei dem ein bestimmter Ausschnitt der Realität durch ein " +
                     "bewußt vereinfachtes, aber präzises Abbild, das sogenannte Modell, dargestellt wird. Dies dient " +
                     "dazu, komplexe Sachverhalte verständlich zu machen. In der Software-Architektur wird dies " +
                     "insbesondere über Modelle in den verschiedenen Sichten erzielt." },
          { name:    "Konzeption",
            foreign: "Conception",
            text:    "Dies ist ein systematischer Plan oder eine durchdachte Idee als Grundlage für die Realisierung " +
                     "einer Lösung. Sie beschreibt, wie ein bestimmtes Ziel erreicht werden soll, und definiert dabei " +
                     "die grundlegenden Rahmenbedingungen, Ansätze und Vorgehensweisen. In der Software-Architektur " +
                     "sind dies die traditionellen Design-Überlegungen wie beispielsweise Schichtenbildung." },
          { name:    "Namensgebung",
            foreign: "Naming",
            text:    "In der Software-Architektur gibt es zahlreiche Modelle, Konzepte, Muster und vieles mehr. Diese " +
                     "benötigen alle eine stringente Namensgebung, bei der auf Eindeutigkeit und Semantik Wert gelegt " +
                     "wird. Namen sind hier nicht einfach nur „Schall und Rauch“. Ganz im Gegenteil: Eine gute " +
                     "Namensgebung auf allen Ebenen ist absolut entscheidend." }
      ] },
    { id:        "vitruv-modularitaet",
      name:      "Modularität",
      foreign:   "Modularity",
      quote:     "If you can’t build a well-structured monolith, what makes you think Microservices are the answer?",
      author:    "Simon Brown",
      lang:      "en",
      statement: "Die Modularität kann in der Software-Architektur fast als Kernstück betrachtet werden, um " +
                 "Komplexitätsbewältigung und Skalierbarkeit zu erzielen.",
      rationale: "Alle Lösungen haben eine inhärente Komplexität, die man nicht einfach loswerden kann. Man kann sie " +
                 "aber bewältigen, indem man, dem Prinzip „Teile und Herrsche“ folgend, die Lösung konsequent in " +
                 "einzelne Module zerlegt, die jedes für sich gut beherrschbar sind. Dadurch skaliert man auch besser: " +
                 "Wächst die Lösung, wächst zwar die Gesamtkomplexität, aber nicht die Einzelkomplexität der Module.",
      aspects: [
          { name:    "Know-How-Kapselung",
            foreign: "Know-How Encapsulation",
            text:    "Jedes Modul kapselt ein ganz bestimmtes „Know-How“: Ein spezifisches Wissen oder eine bestimmte " +
                     "Funktionalität wird innerhalb eines Moduls isoliert, so daß dieses Wissen nicht nach außen " +
                     "sichtbar ist (Stichwort: „Information Hiding“) und nur über eine klar definierte Schnittstelle " +
                     "zugänglich gemacht wird." },
          { name:    "Einzelverantwortung",
            foreign: "Single Responsibility",
            text:    "Jedes Modul kapselt nur ein einziges dediziertes Know-How bzw. übernimmt nur eine einzige spezielle " +
                     "Verantwortung. Das bedeutet im Umkehrschluß, daß es auch nur einen Grund geben sollte, ein Modul " +
                     "zu ändern. Dies trägt dazu bei, daß Code einfacher, wartbarer und flexibler wird, daß Module " +
                     "weniger stark gekoppelt sind und daß ihre Wiederverwendbarkeit deutlich erhöht wird." },
          { name:    "Trennung der Anliegen",
            foreign: "Separation of Concerns",
            text:    "Die Lösung wird in unabhängige Module aufgeteilt, indem logische Verantwortlichkeiten sauber " +
                     "getrennt werden. Das Ziel ist es auch hierbei, die Komplexität der Lösung besser zu bewältigen. " +
                     "Die Trennung von Anliegen sorgt aber ebenfalls für deutlich bessere Verständlichkeit, " +
                     "Wiederverwendbarkeit und Wartbarkeit." }
      ] },
    { id:        "vitruv-einheitlichkeit",
      name:      "Einheitlichkeit",
      foreign:   "Uniformity",
      quote:     "It’s [programming] the only job I can think of where I get to be both an engineer and an artist.",
      author:    "Andy Hertzfeld",
      lang:      "en",
      statement: "Die Einheitlichkeit sorgt dafür, daß man spätestens in der Programmsicht gut skaliert und " +
                 "verständlicher Code geschrieben wird.",
      rationale: "Dank Einheitlichkeit muß man einen Aspekt nur ein Mal verstehen, auch wenn er beliebig oft vorkommt. " +
                 "Dies wiederum führt zu Skalierbarkeit in der Entwicklung, da man bestehendes Wissen vielfach " +
                 "anwenden kann.",
      aspects: [
          { name:    "Programmiermodell",
            foreign: "Programming Model",
            text:    "Von dem bekannten Informatiker Alan J. Perlis wissen wir: „A good programming language is a " +
                     "conceptual universe for thinking about programming.“ Das Programmiermodell geht über die " +
                     "Programmiersprache hinaus. Es besteht aus einer oder mehreren Programmiersprachen mit ihren " +
                     "Konzepten, Paradigmen und Syntax, den Application Programming Interfaces (API) der eingesetzten " +
                     "Libraries und Frameworks und den Programmiervorgaben aus Idiomen, Grundsätzen und Konventionen. " +
                     "Es sollte deshalb äußerst sorgfältig ausgewählt werden." },
          { name:    "Vereinheitlichter Funktionsaufruf",
            foreign: "Unified Function Calls",
            text:    "Lokale Unterprogrammaufrufe und Fernaufrufe (Remote Procedure Calls, RPC) müssen in einer " +
                     "Vitruv-Architektur syntaktisch exakt gleich aussehen. Dies wird erreicht, indem entfernte Module " +
                     "über Proxy-Schnittstellen mit exakt gleichen Funktionssignaturen und zugrundeliegenden " +
                     "RPC-Mechanismen lokal eingebunden werden. Dadurch ist selbst die Nutzung von Fernaufrufen " +
                     "zwischen Client und Server oder zwischen verschiedenen Microservices vollkommen einheitlich, und " +
                     "die Implementierung ist deutlich einfacher zu verstehen." },
          { name:    "Fehlerbehandlung",
            foreign: "Error Handling",
            text:    "In erkennbaren, außergewöhnlichen und korrigierbaren Situationen muß eine Anwendung in einem " +
                     "stabilen Betriebs- und Datenzustand verbleiben bzw. in diesen gelangen. In schwerwiegenden und " +
                     "nicht korrigierbaren Situationen sollte sie zumindest in einen Notfallbetriebszustand übergehen, " +
                     "um weitere Schäden zu vermeiden. Ausnahmen werden so nah wie möglich an der Quelle behandelt und " +
                     "sonst eskaliert. Der fachliche Anwendungscode wird dabei so wenig wie möglich und nur so viel wie " +
                     "nötig mit Fehlerbehandlungscode durchsetzt." }
      ] }
]

/*  the last three tenets: the realization of a solution, in English  */
const vitruvRealizationEN: VitruvTenet[] = [
    { id:        "vitruv-abstraktion",
      name:      "Abstraction",
      foreign:   "Abstraktion",
      quote:     "Life is complicated… but we use simple abstractions to deal with it.",
      author:    "Adrian Cockcroft",
      lang:      "en",
      statement: "Abstraction is urgently needed in every kind of design consideration, in order to make it " +
                 "comprehensible and precise.",
      rationale: "The well-known computer scientist Edsger W. Dijkstra already said: “The purpose of abstraction is " +
                 "not to be vague, but to create a new semantic level in which one can be absolutely precise.” " +
                 "Computer science itself is primarily a science of modeling and abstraction.",
      aspects: [
          { name:    "Modeling",
            foreign: "Modellierung",
            text:    "This denotes the methodical process in which a certain part of reality is represented by a " +
                     "deliberately simplified, but precise image, the so-called model. This serves to make complex " +
                     "matters comprehensible. In software architecture, this is achieved in particular through " +
                     "models in the various views." },
          { name:    "Conception",
            foreign: "Konzeption",
            text:    "This is a systematic plan or a well-thought-out idea as the basis for the realization of a " +
                     "solution. It describes how a certain goal is to be reached, and thereby defines the " +
                     "fundamental constraints, approaches, and procedures. In software architecture, these are the " +
                     "traditional design considerations like, for instance, layering." },
          { name:    "Naming",
            foreign: "Namensgebung",
            text:    "In software architecture, there are numerous models, concepts, patterns, and much more. All " +
                     "of these need stringent naming, which attaches importance to unambiguity and semantics. " +
                     "Names are not simply just “sound and smoke” here. Quite the contrary: Good naming on all " +
                     "levels is absolutely decisive." }
      ] },
    { id:        "vitruv-modularitaet",
      name:      "Modularity",
      foreign:   "Modularität",
      quote:     "If you can’t build a well-structured monolith, what makes you think Microservices are the answer?",
      author:    "Simon Brown",
      lang:      "en",
      statement: "Modularity can almost be regarded as the centerpiece of software architecture, in order to " +
                 "achieve the mastering of complexity and scalability.",
      rationale: "All solutions have an inherent complexity, which one cannot simply get rid of. But one can master " +
                 "it by consistently decomposing the solution, following the principle of “Divide and Conquer”, " +
                 "into individual modules, each of which is well manageable on its own. This way, one also scales " +
                 "better: If the solution grows, the overall complexity grows, but not the individual complexity " +
                 "of the modules.",
      aspects: [
          { name:    "Know-How Encapsulation",
            foreign: "Know-How-Kapselung",
            text:    "Each module encapsulates a very particular “know-how”: Specific knowledge or a certain " +
                     "functionality is isolated within a module, so that this knowledge is not visible to the " +
                     "outside (keyword: “Information Hiding”) and is made accessible only through a clearly " +
                     "defined interface." },
          { name:    "Single Responsibility",
            foreign: "Einzelverantwortung",
            text:    "Each module encapsulates only one single dedicated know-how or takes on only one single " +
                     "special responsibility. Conversely, this means that there should also be only one reason to " +
                     "change a module. This contributes to code becoming simpler, more maintainable, and more " +
                     "flexible, to modules being less strongly coupled, and to their reusability being " +
                     "considerably increased." },
          { name:    "Separation of Concerns",
            foreign: "Trennung der Anliegen",
            text:    "The solution is divided into independent modules by cleanly separating logical " +
                     "responsibilities. The goal here, too, is to better master the complexity of the solution. " +
                     "But the separation of concerns likewise provides for considerably better comprehensibility, " +
                     "reusability, and maintainability." }
      ] },
    { id:        "vitruv-einheitlichkeit",
      name:      "Uniformity",
      foreign:   "Einheitlichkeit",
      quote:     "It’s [programming] the only job I can think of where I get to be both an engineer and an artist.",
      author:    "Andy Hertzfeld",
      lang:      "en",
      statement: "Uniformity ensures that, in the Program View at the latest, one scales well and comprehensible " +
                 "code is written.",
      rationale: "Thanks to uniformity, one has to understand an aspect only once, even if it occurs arbitrarily " +
                 "often. This in turn leads to scalability in development, as one can apply existing knowledge " +
                 "many times.",
      aspects: [
          { name:    "Programming Model",
            foreign: "Programmiermodell",
            text:    "From the well-known computer scientist Alan J. Perlis we know: “A good programming language is " +
                     "a conceptual universe for thinking about programming.” The programming model goes beyond the " +
                     "programming language. It consists of one or more programming languages with their concepts, " +
                     "paradigms, and syntax, the Application Programming Interfaces (API) of the libraries and " +
                     "frameworks used, and the programming guidelines of idioms, principles, and conventions. It " +
                     "should therefore be selected extremely carefully." },
          { name:    "Unified Function Calls",
            foreign: "Vereinheitlichter Funktionsaufruf",
            text:    "In a Vitruv architecture, local subroutine calls and Remote Procedure Calls (RPC) have to " +
                     "look syntactically exactly the same. This is achieved by locally integrating remote modules " +
                     "through proxy interfaces with exactly the same function signatures and underlying RPC " +
                     "mechanisms. As a result, even the use of remote calls between client and server or between " +
                     "different microservices is completely uniform, and the implementation is considerably " +
                     "easier to understand." },
          { name:    "Error Handling",
            foreign: "Fehlerbehandlung",
            text:    "In detectable, exceptional, and correctable situations, an application has to remain in, or " +
                     "get into, a stable operating and data state. In severe and non-correctable situations, it " +
                     "should at least switch into an emergency operating state, in order to avoid further damage. " +
                     "Exceptions are handled as close to the source as possible and are escalated otherwise. " +
                     "The domain application code is thereby interspersed with error handling code as little as " +
                     "possible and only as much as necessary." }
      ] }
]

/*  the last three tenets, per language  */
export const vitruvRealization: L10n<VitruvTenet[]> = { de: vitruvRealizationDE, en: vitruvRealizationEN }

