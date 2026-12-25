/*
**  Software Engineering Academy (SEA) Website
**  Copyright (c) 2025-2026 Dr. Ralf S. Engelschall <rse@engelschall.com>
**  Licensed under Apache 2.0 <https://spdx.org/licenses/Apache-2.0>
*/

/*  excerpts from the official TUM evaluations of the lecture SEIP, taken
    verbatim (including their spelling), and from the feedback on the
    trainings at msg, plus the overall ratings of the TUM evaluations.
    Omissions are marked with "[…]". Only real quotes belong here.  */

/*  a single voice: one quote together with its source  */
export interface Voice {
    quote:     string  /*  the quote itself, as plain text                      */
    term:      string  /*  the semester of the evaluation, or the training date */
    training?: string  /*  the training at msg, if not the lecture SEIP         */
    lang?:     "en"    /*  language, if not German                              */
}

/*  the short selection for the landing page  */
export const voicesHome: Voice[] = [
    { term: "WS 24/25", quote: "Bestes Multimedia-Konzept, das ich je an der TUM erlebt habe." },
    { term: "WS 22/23", quote: "Die Professionalität der Online-Vorlesung übersteigt alles was ich bisher in meiner " +
                               "Studentenlaufbahn erleben durfte." },
    { term: "2020-11-10", training: "Grundlagen der IT-Architektur",
      quote: "Die bisher beste Schulung die ich besuchen durfte." },
    { term: "WS 25/26", quote: "Das Format ist außergewöhnlich und wirkt sehr stimmig." },
    { term: "WS 20/21", quote: "War für mich eine der didaktisch besten LVs, die ich JEMALS besucht habe." },
    { term: "2020-05-11", training: "IT-Architekten-Ausbildungsprogramm, Modul 1",
      quote: "Ich habe noch nie eine so tolle virtuelle Schulung erlebt. Es war so gut, als wäre es vor Ort " +
             "(oder sogar besser). […] Ich würde die Schulung jedem Techie empfehlen." },
    { term: "WS 23/24", quote: "[…] schafft es aufgrund seiner vielseitigen Erfahrung auch sehr schwierige " +
                               "Zusammenhänge sehr einfach zu erklären […]" },
    { term: "WS 21/22", quote: "Die Medien und das Setup sind unfassbar gut!" },
    { term: "2020-06-15", training: "IT-Architekten-Ausbildungsprogramm, Modul 2",
      quote: "Inhaltlich wie didaktisch top!" },
    { term: "WS 24/25", quote: "This is the best lecture I have ever had.", lang: "en" },
    { term: "WS 22/23", quote: "Definitiv die beste Vorlesung, die ich je besucht habe!" },
    { term: "2020-11-10", training: "Grundlagen der IT-Architektur",
      quote: "[…] Durch interaktive Elemente, Beispiele aus der Praxis, Rants und die ansprechende Optik der " +
             "Unterlagen war es eine informative sowie kurzweilige Veranstaltung." },
    { term: "WS 25/26", quote: "Kommunikation perfekt. Lernplattform perfekt. Dozent perfekt." }
]

/*  the further selection for the lecture page  */
export const voicesLecture: Voice[] = [
    { term: "WS 25/26", quote: "Der Dozent hat eine sehr gute Lehrumgebung und ein sehr gutes Fachwissen. Er bringt " +
                               "die Inhalte sehr gut rüber." },
    { term: "WS 24/25", quote: "Andere Profs der Tum können sich hier wirklich ein Beispiel nehmen, so sieht digitale " +
                               "Lehre aus!" },
    { term: "WS 24/25", quote: "The way the lecturer presented the content was unique, informative, and " +
                               "technologically, incredible.", lang: "en" },
    { term: "WS 23/24", quote: "[…] eine sehr natürliche und angenehme Art, vorzutragen, sodass man auch Freitag Abend " +
                               "noch gut zuhören kann." },
    { term: "WS 22/23", quote: "Die Vorlesung ist bei Weitem die aufwändigste und beste, die ich je an der TUM […] " +
                               "gesehen habe." },
    { term: "WS 22/23", quote: "The best course offered at TUM!!!", lang: "en" },
    { term: "WS 22/23", quote: "Alles bis ins letzte Detail perfektioniert! Slides, Setup, Vortrag, " +
                               "Interaktion,... - wirklich!" },
    { term: "WS 21/22", quote: "Vielen Dank - eine der besten Lehrveranstaltungen, die ich in 19 " +
                               "Hochschulsemestern erlebt habe" },
    { term: "WS 21/22", quote: "Bitte zeigen sie anderen Profs wie man so schön präsentiert." },
    { term: "WS 20/21", quote: "[…] die Begeisterung schwappt sofort rüber, wenn Konzepte erläutert werden und man traut " +
                               "sich zu jederzeit seine Fragen zu stellen. Ich fand das Format super und ich habe " +
                               "seitdem ein großes Interesse an der Arbeit eines Software Architekten gezeigt." },
    { term: "WS 20/21", quote: "Ich würde mir wünschen, dass jede Informatikvorlesung von Herr Dr. Engelschall gehalten " +
                               "wird. […] er hat die Gabe, trockene Informatik einfach und mitreißend zu erklären. […]" },
    { term: "WS 20/21", quote: "Das Format und die Energie waren überragend." }
]

/*  the overall ratings of the last evaluations: mean of "Insgesamt finde ich
    die Veranstaltung..." (1 = sehr gut, 6 = ungenügend), and share of "ja" for
    "Die Veranstaltung kann ich weiterempfehlen"  */
export interface Rating {
    term:      string  /*  the semester of the evaluation         */
    grade:    number  /*  mean of the overall grades             */
    recommend: number  /*  share of recommendations in percent    */
    forms:     number  /*  number of the returned questionnaires  */
}

/*  the ratings themselves, the most recent semester first  */
export const ratings: Rating[] = [
    { term: "WS 25/26", grade: 1.5, recommend: 100,  forms: 12 },
    { term: "WS 24/25", grade: 1.4, recommend: 95.8, forms: 24 },
    { term: "WS 23/24", grade: 1.5, recommend: 92.9, forms: 16 }
]

