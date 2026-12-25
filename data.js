/* ============================================================================
   data.js — TODO LO EDITABLE DE LA WEB Y DEL CV ESTÁ AQUÍ
   ----------------------------------------------------------------------------
   - Los textos en dos idiomas se escriben así:  { es: "Hola", en: "Hello" }
     Si un texto es igual en ambos idiomas, basta con:  "Python"
   - Para AGREGAR algo (experiencia, estudio, proyecto, habilidad): copia un
     bloque { ... } completo, pégalo debajo, pon una coma entre bloques y edítalo.
   - Para agregar FOTOS o VIDEOS a un proyecto: copia el archivo a media/<proyecto>/
     y agrega una línea en la lista "media" de ese proyecto. Puedes poner varias.
   - El CV (PDF) se regenera solo con estos datos cuando subes los cambios.
   ========================================================================== */

window.SITE = {

  /* ---------- Ajustes ---------- */
  config: {
    defaultLang: "auto",   // "auto" = según el navegador del visitante, o "es" / "en"
    cv: {
      es: "cv/CV-Patrick-Melo-Ramos.pdf",
      en: "cv/CV-Patrick-Melo-Ramos-EN.pdf"
    }
  },

  /* ---------- Presentación ---------- */
  profile: {
    name: "Patrick Jusephy Melo Ramos",
    eyebrow: {
      es: "Lima, Perú · Estudiante de Ingeniería Informática en la UPCH",
      en: "Lima, Peru · Computer Engineering student at UPCH"
    },
    // Lo que va entre *asteriscos* sale resaltado en rojo
    headline: {
      es: "Convierto trabajo manual en herramientas que *funcionan solas.*",
      en: "I turn manual work into tools that *run on their own.*"
    },
    lead: {
      es: "Desarrollo automatizaciones y software con Python, JavaScript, SQL y Cloudflare, y los compruebo con pruebas automáticas. En mi trabajo soy el único responsable del desarrollo y la automatización.",
      en: "I build automation and software with Python, JavaScript, SQL and Cloudflare, and I check it with automated tests. At work I am the only person in charge of development and automation."
    },
    aboutTitle: {
      es: "Ingeniero en formación, constructor por costumbre.",
      en: "Engineer in training, builder by habit."
    },
    about: [
      {
        es: "Estudio Ingeniería Informática en la Universidad Peruana Cayetano Heredia mientras construyo automatizaciones para equipos reales en el trabajo.",
        en: "I study Computer Engineering at Universidad Peruana Cayetano Heredia while building automation for real teams at work."
      },
      {
        es: "Trabajo con Python, JavaScript, SQL y Cloudflare, y uso agentes de IA como parte de mi forma de desarrollar. Me gusta el trabajo en el que un proceso de horas manuales pasa a ser algo que simplemente funciona.",
        en: "I work with Python, JavaScript, SQL and Cloudflare, and I use AI agents as part of how I build software. I like work where a process that took hours of manual effort becomes something that simply runs."
      }
    ],
    // Solo para el CV
    cvTitle: {
      es: "Desarrollo de software y automatización",
      en: "Software development and automation"
    },
    cvSummary: {
      es: "Estudiante de Ingeniería Informática que convierte procesos manuales y repetitivos en herramientas que funcionan solas y se comprueban con pruebas automáticas. Único responsable del desarrollo y la automatización en mi cargo actual.",
      en: "Computer Engineering student who turns manual, repetitive processes into tools that run on their own and are verified by automated tests. Sole person responsible for development and automation in my current role."
    }
  },

  /* ---------- Contacto ---------- */
  contacts: {
    title: { es: "¿Tienes algo que automatizar?", en: "Have something to automate?" },
    location: { es: "Lima, Perú", en: "Lima, Peru" },
    email: "patrickmelorr@gmail.com",
    linkedin: "https://www.linkedin.com/in/patrick-jusephy-melo-ramos-a3b86640a/",
    github: "https://github.com/patrickmelorr-lang"
  },

  /* ---------- Diagrama de la portada (4 cajas) ---------- */
  flow: [
    { title: { es: "ORIGEN",  en: "SOURCE"  }, sub: { es: "archivos · correo", en: "files · data · mail" } },
    { title: { es: "EXTRAE",  en: "EXTRACT" }, sub: "Python · OCR" },
    { title: { es: "GUARDA",  en: "STORE"   }, sub: "SQLite · D1 · KV · R2" },
    { title: { es: "AVISA",   en: "NOTIFY"  }, sub: { es: "bot de Telegram", en: "Telegram bot" } }
  ],

  /* ---------- Cifras destacadas ---------- */
  stats: {
    source: { es: "FUENTE: RADAR DE LICITACIONES PÚBLICAS, GRUPO ZARAGOZA", en: "SOURCE: PUBLIC TENDER RADAR, GRUPO ZARAGOZA" },
    items: [
      { value: "499",  label: { es: "procesos de contratación pública analizados y conectados con una base de empresas", en: "public procurement procedures analyzed and linked to a company database" } },
      { value: "−79%", label: { es: "en el tiempo de OCR: de 253 s a 54 s", en: "OCR time, from 253 s to 54 s" } },
      { value: "−82%", label: { es: "en una consulta de datos abiertos: de 10,8 s a 1,9 s", en: "open-data query time, from 10.8 s to 1.9 s" } },
      { value: "811",  label: { es: "pruebas automáticas aprobadas", en: "automated tests passing" } }
    ]
  },

  /* ---------- Experiencia ---------- */
  experience: [
    {
      when: { es: "Set. 2026 – Actualidad", en: "Sep 2026 – Present" },
      title: { es: "Asistente de Tecnología e Innovación", en: "Technology and Innovation Assistant" },
      org: "Grupo Zaragoza",
      orgNote: { es: "Único responsable del área de desarrollo de software y automatización", en: "Sole person responsible for software development and automation" },
      bullets: [
        {
          lead: { es: "Radar de licitaciones públicas.", en: "Public tender radar." },
          text: {
            es: "Analicé 499 procesos y los conecté con una base de 13 empresas y 469 documentos. Reduje el OCR de 253 s a 54 s (−79 %) y una consulta de datos abiertos de 10,8 s a 1,9 s (−82 %). Lo respaldan 811 pruebas automáticas aprobadas.",
            en: "Analyzed 499 procedures and linked them to a database of 13 companies and 469 documents. Cut OCR time from 253 s to 54 s (−79%) and an open-data query from 10.8 s to 1.9 s (−82%). Backed by 811 passing automated tests."
          }
        },
        {
          lead: { es: "Monitor de notificaciones de SUNAT.", en: "SUNAT notification monitor." },
          text: {
            es: "Revisa 11 buzones electrónicos y avisa por Telegram. Sustituye la revisión manual y entró en piloto operativo el 23/11/2026.",
            en: "Checks 11 electronic mailboxes and alerts via Telegram. It replaces manual review and entered an operational pilot on 23 Nov 2026."
          }
        },
        {
          lead: { es: "Bots de Telegram y paneles de obra.", en: "Telegram bots and site dashboards." },
          text: {
            es: "Cloudflare Workers con D1, KV y R2; un caché de vouchers acelera la entrada de datos. Panel con SQLite publicado mediante un túnel de Cloudflare.",
            en: "Cloudflare Workers with D1, KV and R2; a voucher cache speeds up data entry. A SQLite-backed dashboard is published through a Cloudflare tunnel."
          }
        },
        {
          lead: { es: "Otros.", en: "Other work." },
          text: {
            es: "Sistema de asistencia para personal de obra (app web con Google Apps Script), sitios web institucionales y un generador de análisis de trabajo seguro.",
            en: "Attendance system for site staff (web app on Google Apps Script), institutional websites and a safe-work analysis generator."
          }
        }
      ],
      // Línea que solo sale en el CV
      cvExtra: { es: "Más de 100 commits y más de 43 000 líneas de Python en estos proyectos.", en: "More than 100 commits and more than 43,000 lines of Python across these projects." }
    }
  ],

  /* ---------- Educación y logros ---------- */
  education: [
    {
      when: { es: "2026 – Actualidad", en: "2026 – Present" },
      title: { es: "Ingeniería Informática", en: "Computer Engineering" },
      org: "Universidad Peruana Cayetano Heredia, Lima",
      logo: "img/upch.png",
      cv: { es: "Ingeniería Informática — Universidad Peruana Cayetano Heredia", en: "Computer Engineering — Universidad Peruana Cayetano Heredia" }
    },
    {
      when: "Nov. 2026",
      title: "Python Essentials 1",
      org: "Cisco Networking Academy",
      logo: "img/cisco.png",
      link: {
        url: "https://www.netacad.com/recognitions/verify/4d14b5ad-139a-4159-bf1d-d3f24df84662",
        text: { es: "Verificar este certificado en Cisco Networking Academy", en: "Verify this certificate on Cisco Networking Academy" }
      },
      cv: "Python Essentials 1 — Cisco Networking Academy"
    },
    {
      when: { es: "Oct. 2026", en: "Oct 2026" },
      title: { es: "2.º puesto, Hackatón «Nuevas Fronteras» 2026", en: "2nd place, “Nuevas Fronteras” Hackathon 2026" },
      org: { es: "Universidad Peruana Cayetano Heredia · Equipo Bits y Bios", en: "Universidad Peruana Cayetano Heredia · Team Bits y Bios" },
      note: {
        es: "Más de 50 estudiantes de primer año trabajaron dos días en cómo mejorar la experiencia de aprendizaje en el aula. Patroclito Class se propuso en esta hackatón.",
        en: "More than 50 first-year students spent two days on the challenge of improving the classroom learning experience. Patroclito Class was proposed at this hackathon."
      },
      link: {
        url: "https://www.instagram.com/p/DfCtF83iIei/",
        text: { es: "Publicación oficial de Bioincuba UPCH", en: "Official announcement by Bioincuba UPCH (in Spanish)" }
      },
      cv: { es: "2.º puesto, Hackatón «Nuevas Fronteras» 2026 (UPCH) — Equipo Bits y Bios", en: "2nd place, “Nuevas Fronteras” Hackathon 2026 (UPCH) — Team Bits y Bios" }
    }
  ],

  /* ---------- Proyectos principales ----------
     media: fotos y videos del proyecto. Puedes poner todos los que quieras.
       Foto:  { type: "image", src: "media/x/foto.png", caption: {es:"", en:""} }
       Video: { type: "video", src: "media/x/video.mp4", poster: "media/x/portada.jpg", caption: {es:"", en:""} }
     (small: true muestra la foto en tamaño pequeño, útil para íconos)
     cv: línea que sale en el CV (bórrala si no quieres que aparezca en el CV)
  */
  projects: [
    {
      id: "lichess",
      name: { es: "Automatización de torneos de Lichess", en: "Lichess Tournament Automation" },
      badge: { es: "En funcionamiento desde agosto de 2026", en: "Running since Aug 2026" },
      summary: {
        es: "Para el Club de Ajedrez Lucyana, un club escolar con un torneo cada día de semana y cuatro más el fin de semana. Un flujo programado en GitHub Actions los crea con la API de Lichess, comprueba que cada uno exista, los numera según la fecha y envía el anuncio a Telegram, listo para pegar en WhatsApp.",
        en: "Built for Club de Ajedrez Lucyana, a school chess club with a tournament every weekday and four more at the weekend. A scheduled GitHub Actions workflow creates them through the Lichess API, checks each one exists, numbers them from the date and sends the announcement to Telegram, ready to paste into WhatsApp."
      },
      why: {
        es: "Son nueve torneos que crear y anunciar cada semana. Automatizarlo quita una tarea repetitiva y el riesgo de olvidar o escribir mal alguno.",
        en: "That is nine tournaments to create and announce every week. Automating it removes a repetitive chore and the risk of forgetting or mistyping one."
      },
      compare: {
        head: ["", { es: "A mano", en: "By hand" }, { es: "Automatizado", en: "Automated" }],
        rows: [
          [{ es: "Por semana", en: "Per week" }, "20–29 min", "6–10 s"],
          [{ es: "Por año", en: "Per year" }, "17–25 h", "5–9 min"]
        ],
        note: { es: "Estimación mía: 2–3 min por formulario de torneo más cerca de 1 min por anuncio.", en: "My estimate: 2–3 min per tournament form plus about 1 min per announcement." }
      },
      tags: ["Python", "GitHub Actions", "Lichess API", "Telegram"],
      links: [
        { url: "https://github.com/patrickmelorr-lang/API-LICHESS", text: { es: "Código y README", en: "Source code and README" } }
      ],
      media: [
        { type: "video", src: "media/lichess/demo.mp4", poster: "media/lichess/demo-poster.jpg",
          caption: { es: "Los torneos del fin de semana aparecen en la página del equipo (video sin audio).", en: "The weekend tournaments appear on the team page (video has no sound)." } },
        { type: "image", src: "media/lichess/tournaments.jpg",
          caption: { es: "La página del equipo en Lichess, llenada por el script.", en: "The club's Lichess team page, filled by the script." } },
        { type: "image", src: "media/lichess/workflow-run.png",
          caption: { es: "Ejecución en GitHub Actions: cuatro torneos creados y verificados.", en: "A GitHub Actions run: four tournaments created and verified." } },
        { type: "image", src: "media/lichess/manual-form.png",
          caption: { es: "Antes: el formulario que había que llenar por cada torneo.", en: "Before: the form that had to be filled in for every tournament." } }
      ],
      cv: {
        es: "Crea los nueve torneos semanales de un club de ajedrez escolar mediante la API de Lichess y envía el anuncio por Telegram. Ahorra unas 17–25 horas al año (estimado). Python, GitHub Actions.",
        en: "Creates a school chess club's nine weekly tournaments through the Lichess API and sends the announcement to Telegram. Saves an estimated 17–25 hours a year. Python, GitHub Actions."
      }
    },

    {
      id: "patroclito",
      name: "Patroclito Class",
      badge: { es: "Código abierto · licencia MIT", en: "Open source · MIT license" },
      summary: {
        es: "Convierte en texto, en vivo, lo que se dice en una clase o una llamada usando los Subtítulos en vivo que ya trae Windows 11, y lo guarda en un archivo con fecha y hora.",
        en: "Turns what is said in a class or call into text, live, using the Live Captions already built into Windows 11, and saves it to a timestamped file."
      },
      why: {
        es: "En clase se pierde lo que no alcanzas a anotar. La otra vía es descargar la grabación y pasarla por un modelo como Whisper. Aquí el texto queda escrito mientras la clase ocurre.",
        en: "In class you lose whatever you cannot write down in time. The alternative is downloading the recording and running it through a model such as Whisper. Here the text is written while the class happens."
      },
      compare: {
        head: ["", { es: "Grabar y transcribir después", en: "Record, then transcribe" }, "Patroclito Class"],
        rows: [
          [{ es: "Descargar el video", en: "Download the video" }, { es: "Sí", en: "Yes" }, "No"],
          [{ es: "Modelo extra (p. ej. Whisper)", en: "Extra model (e.g. Whisper)" }, { es: "Sí", en: "Yes" }, { es: "No, usa Windows", en: "No, uses Windows" }],
          [{ es: "Cuándo tienes el texto", en: "When you get the text" }, { es: "Después de procesar", en: "After processing" }, { es: "Mientras se habla", en: "As people speak" }]
        ],
        note: { es: "Requiere Windows 11 22H2 o posterior. Sin GPU, sin servidor y sin cuenta: nada sale de tu computadora.", en: "Needs Windows 11 22H2 or later. No GPU, no server, no account: nothing leaves your computer." }
      },
      tags: ["Python", "Windows 11 Live Captions"],
      links: [
        { url: "https://github.com/patrickmelorr-lang/Patroclito_class", text: { es: "Código y README", en: "Source code and README" } },
        { url: "https://github.com/patrickmelorr-lang/Patroclito_class/releases", text: { es: "Descargar el programa (.exe)", en: "Download the program (.exe)" } }
      ],
      media: [
        { type: "image", src: "media/patroclito/transcript.png",
          caption: { es: "Subtítulos de Windows arriba y el texto guardándose en la aplicación.", en: "Windows captions on top and the text being saved in the app." } },
        { type: "image", src: "media/patroclito/app.png",
          caption: { es: "Se puede detener a mano, por duración o a una hora exacta.", en: "Stop it by hand, after a set duration or at an exact time." } }
      ],
      cv: {
        es: "Transcribe en vivo clases y llamadas con los Subtítulos en vivo de Windows 11, sin descargar videos ni usar modelos externos; todo queda en la computadora. Python, código abierto.",
        en: "Transcribes classes and calls live with Windows 11 Live Captions, with no video downloads or external models; everything stays on the computer. Python, open source."
      }
    },

    {
      id: "monitor",
      name: { es: "Monitor del Buzón SOL (SUNAT)", en: "SUNAT Mailbox Monitor" },
      badge: { es: "Proyecto de trabajo · piloto operativo desde el 23/11/2026", en: "Work project · operational pilot since 23 Nov 2026" },
      summary: {
        es: "Aplicación de escritorio que entra a los buzones electrónicos de SUNAT, detecta notificaciones nuevas, las ordena por prioridad, las registra en Excel sin duplicados y avisa por Telegram.",
        en: "A desktop app that signs in to SUNAT electronic mailboxes, detects new notifications, ranks them by priority, logs them to Excel without duplicates and sends a Telegram alert."
      },
      why: {
        es: "Una notificación cuenta desde que SUNAT la deposita, se haya leído o no, y un plazo perdido puede terminar en cobranza coactiva. Revisarlo a mano significa abrir SUNAT cientos de veces.",
        en: "A notification counts from the moment SUNAT deposits it, read or not, and a missed deadline can end in enforced collection. Checking by hand means opening SUNAT hundreds of times."
      },
      compare: {
        head: ["", { es: "A mano", en: "By hand" }, { es: "Con el monitor", en: "With the monitor" }],
        rows: [
          [{ es: "Una empresa", en: "One company" }, "≈ 1 min", { es: "un botón", en: "one button" }],
          [{ es: "Una vuelta completa", en: "A full round" }, "≈ 13 min", { es: "en segundo plano", en: "in the background" }]
        ],
        note: { es: "Tres revisiones al día serían unos 39 minutos de trabajo manual (13 × 3).", en: "Three checks a day would be about 39 minutes of manual work (13 × 3)." }
      },
      sections: [
        {
          title: { es: "Hasta dónde llega hoy", en: "Where it stands" },
          text: {
            es: "La extracción (web scraping) corre en una computadora, sin servidor. Aun así ahorra tiempo porque trabaja en segundo plano, y cada buzón se abre con un botón, sin teclear la clave.",
            en: "The web scraping runs on one computer, with no server. It already saves time because it works in the background, and each mailbox opens with a button, without typing the password."
          }
        },
        {
          title: { es: "Hacia dónde puede escalar", en: "Where it can scale" },
          text: {
            es: "Llevar el scraping a un servidor que revise cada 30 minutos o cada hora, o 3 veces al día, para que nadie abra SUNAT a mano y solo se lean los avisos de Telegram. El reto: SUNAT bloquea los navegadores ocultos, y la versión en la nube tiene que resolverlo.",
            en: "Move the scraping to a server that checks every 30 minutes or every hour, or 3 times a day, so nobody opens SUNAT by hand and people only read the Telegram alerts. The challenge: SUNAT blocks hidden browsers, and the cloud version has to solve that."
          }
        }
      ],
      tags: ["Python", "Playwright", "Tkinter", "Excel", "Telegram"],
      links: [
        // Si quieres enlazar el repositorio, quita las dos barras de la línea siguiente:
        // { url: "https://github.com/patrickmelorr-lang/monitor-buzon-sol", text: { es: "Código y README", en: "Source code and README" } }
      ],
      media: [
        { type: "image", src: "media/monitor/panel.jpg",
          caption: { es: "Panel con los 11 buzones. Nombres y RUC ocultos a propósito.", en: "Panel with the 11 mailboxes. Names and tax IDs hidden on purpose." } },
        { type: "image", src: "media/monitor/telegram.jpg",
          caption: { es: "Avisos que llegan al teléfono.", en: "Alerts as they arrive on the phone." } },
        { type: "video", src: "media/monitor/explainer.mp4", poster: "media/monitor/explainer-poster.jpg",
          caption: { es: "Video explicativo de las reglas de diseño (voz generada con IA).", en: "Explainer on the design rules (in Spanish, AI-generated voice)." } }
      ]
    },

    {
      id: "yupanapay",
      name: "Yupanapay",
      badge: { es: "Proyecto integrador en equipo · en desarrollo", en: "Team integrator project · in development" },
      summary: {
        es: "Gestor de gastos para Android pensado para el Perú. Registra solo los pagos a partir de las notificaciones de Yape y los SMS del Banco de la Nación, además de ingresos y gastos anotados a mano.",
        en: "An Android expense manager designed for Peru. It records payments on its own from Yape notifications and Banco de la Nación text messages, alongside income and expenses entered by hand."
      },
      why: {
        es: "Con los pagos digitales, los gastos pequeños se acumulan sin que uno los vea. Tenerlos registrados sin esfuerzo y saber cuánto queda disponible por día ayuda a decidir antes de gastar.",
        en: "With digital payments, small expenses pile up unnoticed. Having them recorded with no effort, and knowing what is left per day, helps you decide before spending."
      },
      features: [
        { es: "Disponible por día, gastos fijos, presupuestos y metas de ahorro", en: "Available per day, fixed expenses, budgets and savings goals" },
        { es: "Gráficos y exportación a Excel", en: "Charts and Excel export" },
        { es: "PIN, huella y base de datos cifrada; la información se queda en el teléfono", en: "PIN, fingerprint and encrypted database; data stays on the phone" }
      ],
      sections: [
        {
          title: { es: "Estado", en: "Status" },
          text: {
            es: "Versión 0.9.0 en pruebas con familiares y amigos. Lo seguimos construyendo y se publicará como código abierto.",
            en: "Version 0.9.0, being tested with family and friends. We are still building it and it will be released as open source."
          }
        }
      ],
      tags: ["Flutter", "Dart", "Kotlin", "SQLite"],
      links: [],
      media: [
        { type: "image", src: "media/yupanapay/icon.png", small: true,
          caption: { es: "Ícono de la aplicación. Las capturas llegarán pronto.", en: "App icon. Screenshots coming soon." } }
      ],
      cv: {
        es: "Proyecto en equipo, en desarrollo: app Android de gastos que registra pagos de Yape y del Banco de la Nación y guarda los datos cifrados en el teléfono. Flutter.",
        en: "Team project, in development: Android expense app that records Yape and Banco de la Nación payments and keeps data encrypted on the phone. Flutter."
      }
    }
  ],

  /* ---------- Otros proyectos (lista corta) ---------- */
  others: [
    {
      name: "Chatbots for English Books",
      text: { es: "Traduce un libro completo del inglés al español y arma un chatbot (RAG) para consultar su contenido.", en: "Translates a whole English book into Spanish and builds a RAG chatbot to query its contents." },
      tag: "Python · RAG",
      url: "https://github.com/patrickmelorr-lang/Chatbots-for-English-Books"
    },
    {
      name: { es: "Balotario de manejo A1", en: "A1 Driving Test Prep" },
      text: { es: "Sitio de estudio para el examen de licencia de conducir del MTC.", en: "Study site for the Peruvian MTC driver's license exam (in Spanish)." },
      tag: "HTML · CSS",
      url: "https://github.com/patrickmelorr-lang/BALOTARIO-CLASES-MANEJO-A1"
    }
  ],

  /* ---------- Habilidades ---------- */
  skills: [
    { group: { es: "Lenguajes y datos", en: "Languages & data" }, items: ["Python", "JavaScript", "SQL · SQLite", "FastAPI", "OCR"] },
    { group: { es: "Nube y automatización", en: "Cloud & automation" }, items: ["Cloudflare Workers (D1, KV, R2)", "Google Cloud", "Google Apps Script", "GitHub Actions", "Playwright · web scraping", { es: "Bots de Telegram", en: "Telegram bots" }, "Git"] },
    { group: { es: "IA", en: "AI" }, items: [{ es: "Agentes de IA en el desarrollo", en: "AI agents in dev workflows" }, { es: "Chatbots RAG", en: "RAG chatbots" }] }
  ],

  /* ---------- Textos fijos de la interfaz (normalmente no se tocan) ---------- */
  ui: {
    navAbout:      { es: "Sobre mí", en: "About" },
    navExperience: { es: "Experiencia", en: "Experience" },
    navEducation:  { es: "Educación", en: "Education" },
    navProjects:   { es: "Proyectos", en: "Projects" },
    navSkills:     { es: "Habilidades", en: "Skills" },
    navContact:    { es: "Contacto", en: "Contact" },
    educationTitle:{ es: "Educación y logros", en: "Education & honors" },
    viewCv:        { es: "Ver CV", en: "View CV" },
    cvTitle:       { es: "Currículum vitae", en: "Curriculum vitae" },
    openTab:       { es: "Abrir PDF", en: "Open PDF" },
    download:      { es: "Descargar CV", en: "Download CV" },
    close:         { es: "Cerrar", en: "Close" },
    projectsTitle: { es: "Proyectos", en: "Projects" },
    othersTitle:   { es: "Otros", en: "Other projects" },
    why:           { es: "Por qué importa", en: "Why it matters" },
    time:          { es: "Qué cambia", en: "What changes" },
    flowTitle:     { es: "Un flujo típico de lo que construyo", en: "A typical flow I build" },
    enlarge:       { es: "Ampliar imagen", en: "Enlarge image" },
    video:         { es: "Video", en: "Video" },
    disclaimer:    { es: "Los escudos y marcas pertenecen a sus propietarios.", en: "Crests and trademarks belong to their respective owners." },
    // Encabezados del CV
    cvProfile:     { es: "PERFIL", en: "PROFILE" },
    cvExperience:  { es: "EXPERIENCIA", en: "EXPERIENCE" },
    cvProjects:    { es: "PROYECTOS", en: "PROJECTS" },
    cvEducation:   { es: "EDUCACIÓN, CERTIFICACIONES Y LOGROS", en: "EDUCATION, CERTIFICATIONS AND HONORS" },
    cvSkills:      { es: "HABILIDADES", en: "SKILLS" }
  }
};
