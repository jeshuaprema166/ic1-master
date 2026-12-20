/* =====================================================================
 * IC1 MASTER — BLOQUE B · DATOS ÍNTEGROS DE LA LECCIÓN 5 (l5.js)
 * Fuente: Integrated Chinese Vol. 1 (NotebookLM de Prof. Jesús Pulido V.)
 * ===================================================================== */
window.IC1_LESSONS = window.IC1_LESSONS || {};
window.IC1_LESSONS.l5 = {
  id: 'l5',
  code: 'L5',
  short: 'L5: Visitando Amigos (看朋友)',
  title: 'Lección 5: Visitando Amigos · 第五课 看朋友 (Dì wǔ kè Kàn péngyou)',
  mission: 'Misión: Dar la bienvenida, presentar personas, elogiar una casa, ofrecer/pedir bebidas y narrar una visita usando 了 y 才.',
  objectives: [
    'Dar la bienvenida a un visitante.',
    'Presentar a una persona a otra.',
    'Elogiar la casa de alguien.',
    'Pedir bebidas como invitado en casa de otra persona.',
    'Ofrecer bebidas a un visitante.',
    'Describir brevemente una visita a casa de un amigo.'
  ],

  /* -------------------- PARTE 1: DIÁLOGO COMPLETO -------------------- */
  dialogue1: {
    title: 'Parte 1 — Diálogo: Visiting a Friend’s Home / Place',
    scene: '(Suena el timbre de la puerta).',
    lines: [
      { who: '高文中 (Gāo Wénzhōng)', zh: '谁呀？', py: 'Shéi ya?', es: '¿Quién es?' },
      { who: '王朋 (Wáng Péng)', zh: '是我，王朋，还有李友。', py: 'Shì wǒ, Wáng Péng, hái yǒu Lǐ Yǒu.', es: 'Soy yo, Wang Peng. Li You también está aquí.' },
      { who: '高文中 (Gāo Wénzhōng)', zh: '请进，请进，快进来！来，我介绍一下，这是我姐姐，高小音。', py: 'Qǐng jìn, qǐng jìn, kuài jìn lai! Lái, wǒ jièshào yí xià, zhè shì wǒ jiějie, Gāo Xiǎoyīn.', es: 'Por favor, entren, entren, ¡pasen rápido! Vengan, déjenme presentarlos: esta es mi hermana mayor, Gao Xiaoyin.' },
      { who: '王朋、李友 (Wáng Péng y Lǐ Yǒu)', zh: '小音，你好。认识你很高兴。', py: 'Xiǎoyīn, nǐ hǎo. Rènshi nǐ hěn gāoxìng.', es: 'Hola, Xiaoyin. Mucho gusto en conocerte.' },
      { who: '高小音 (Gāo Xiǎoyīn)', zh: '认识你们我也很高兴。', py: 'Rènshi nǐmen wǒ yě hěn gāoxìng.', es: 'Yo también estoy muy contenta de conocerlos.' },
      { who: '李友 (Lǐ Yǒu)', zh: '你们家很大，也很漂亮。', py: 'Nǐmen jiā hěn dà, yě hěn piàoliang.', es: 'Su casa es muy grande y también muy bonita.' },
      { who: '高文中 (Gāo Wénzhōng)', zh: '是吗？请坐，请坐。', py: 'Shì ma? Qǐng zuò, qǐng zuò.', es: '¿De verdad? Siéntense, por favor.' },
      { who: '王朋 (Wáng Péng)', zh: '小音，你在哪儿工作？', py: 'Xiǎoyīn, nǐ zài nǎr gōngzuò?', es: 'Xiaoyin, ¿dónde trabajas?' },
      { who: '高小音 (Gāo Xiǎoyīn)', zh: '我在学校工作。你们想喝点儿什么？喝茶还是喝咖啡？', py: 'Wǒ zài xuéxiào gōngzuò. Nǐmen xiǎng hē diǎnr shénme? Hē chá, háishi hē kāfēi?', es: 'Trabajo en una escuela. ¿Qué les gustaría tomar? ¿Toman té o café?' },
      { who: '王朋 (Wáng Péng)', zh: '我喝茶吧。', py: 'Wǒ hē chá ba.', es: 'Yo tomaré té.' },
      { who: '李友 (Lǐ Yǒu)', zh: '我要一瓶可乐，可以吗？', py: 'Wǒ yào yì píng kělè, kěyǐ ma?', es: 'Yo quiero una botella de refresco de cola, ¿está bien?' },
      { who: '高小音 (Gāo Xiǎoyīn)', zh: '对不起，我们家没有可乐。', py: 'Duìbuqǐ, wǒmen jiā méi yǒu kělè.', es: 'Lo siento, en nuestra casa no tenemos refresco de cola.' },
      { who: '李友 (Lǐ Yǒu)', zh: '那给我一杯水吧。', py: 'Nà gěi wǒ yì bēi shuǐ ba.', es: 'Entonces, por favor, dame un vaso de agua.' }
    ],
    notes: [
      { term: '是吗 (Shì ma?)', text: 'Aunque lleva signo de interrogación, no es una pregunta literal, sino una expresión suave de sorpresa al escuchar algo inesperado; refleja modestia al recibir un cumplido ("¿En serio?" / "¿De verdad?").' },
      { term: '哪儿 (nǎr)', text: 'Pronombre interrogativo que significa "dónde". No debe confundirse con 那儿 (nàr, "allí") ni con 这儿 (zhèr, "aquí").' }
    ]
  },

  /* -------------------- PARTE 2: NARRATIVA COMPLETA ------------------- */
  dialogue2: {
    title: 'Parte 2 — Narrativa: At a Friend’s House / Place',
    paragraphs: [
      {
        zh: '昨天晚上，王朋和李友去高文中家玩儿。在高文中家，他们认识了高文中的姐姐。她叫高小音，在学校的图书馆工作。她请王朋喝茶，王朋喝了两杯。李友不喝茶，只喝了一杯水。他们一起聊天儿、看电视。王朋和李友晚上十二点才回家。',
        py: "Zuótiān wǎnshang, Wáng Péng hé Lǐ Yǒu qù Gāo Wénzhōng jiā wánr. Zài Gāo Wénzhōng jiā, tāmen rènshi le Gāo Wénzhōng de jiějie. Tā jiào Gāo Xiǎoyīn, zài xuéxiào de túshūguǎn gōngzuò. Tā qǐng Wáng Péng hē chá, Wáng Péng hē le liǎng bēi. Lǐ Yǒu bù hē chá, zhǐ hē le yì bēi shuǐ. Tāmen yìqǐ liáo tiānr, kàn diànshì. Wáng Péng hé Lǐ Yǒu wǎnshang shí'èr diǎn cái huí jiā.",
        es: 'Anoche Wang Peng y Li You fueron a casa de Gao Wenzhong de visita. En casa de Gao Wenzhong, conocieron a la hermana mayor de Gao Wenzhong. Ella se llama Gao Xiaoyin y trabaja en la biblioteca de la escuela. Ella le ofreció té a Wang Peng; Wang Peng tomó dos tazas. Li You no toma té; solo tomó un vaso de agua. Charlaron y vieron televisión juntos. Wang Peng y Li You no regresaron a casa hasta las doce de la noche.'
      }
    ],
    notes: [
      {
        term: '喝 (hē) como verbo transitivo',
        text: '喝 siempre funciona como verbo transitivo. A menos que la bebida sea evidente por el contexto, debe especificarse qué se bebe. Por ello, 他常常喝 no es una oración completa salvo que se sobreentienda la bebida en el diálogo (Ej: A: 他常常喝咖啡吗？ B: 他常常喝。).'
      }
    ]
  },

  /* ---------------------- VOCABULARIO COMPLETO ----------------------- */
  vocabPart1: [
    { n: 1, zh: '呀', py: 'ya', pos: 'Partícula (p)', es: 'Partícula interjectiva usada para suavizar una pregunta' },
    { n: 2, zh: '进', py: 'jìn', pos: 'Verbo (v)', es: 'Entrar' },
    { n: 3, zh: '快', py: 'kuài', pos: 'Adv/Adj', es: 'Rápido, veloz; rápidamente' },
    { n: 4, zh: '进来', py: 'jìn lai', pos: 'Complemento verbal (vc)', es: 'Entrar (hacia donde está el hablante)' },
    { n: 5, zh: '来', py: 'lái', pos: 'Verbo (v)', es: 'Venir' },
    { n: 6, zh: '介绍', py: 'jièshào', pos: 'Verbo (v)', es: 'Presentar' },
    { n: 7, zh: '一下', py: 'yí xià', pos: 'Sustantivo + Medida (n+m)', es: 'Una vez; un poco' },
    { n: 8, zh: '高兴', py: 'gāoxìng', pos: 'Adjetivo (adj)', es: 'Feliz, contento/a' },
    { n: 9, zh: '漂亮', py: 'piàoliang', pos: 'Adjetivo (adj)', es: 'Bonito/a, hermoso/a' },
    { n: 10, zh: '坐', py: 'zuò', pos: 'Verbo (v)', es: 'Sentarse' },
    { n: 11, zh: '在', py: 'zài', pos: 'Preposición (prep)', es: 'En (indica ubicación)' },
    { n: 12, zh: '哪儿', py: 'nǎr', pos: 'Pronombre interrogativo (qpr)', es: 'Dónde' },
    { n: 13, zh: '学校', py: 'xuéxiào', pos: 'Sustantivo (n)', es: 'Escuela' },
    { n: 14, zh: '喝', py: 'hē', pos: 'Verbo (v)', es: 'Beber, tomar' },
    { n: 15, zh: '点(儿)', py: 'diǎn(r)', pos: 'Clasificador (m)', es: 'Un poco, algo' },
    { n: 16, zh: '茶', py: 'chá', pos: 'Sustantivo (n)', es: 'Té' },
    { n: 17, zh: '咖啡', py: 'kāfēi', pos: 'Sustantivo (n)', es: 'Café' },
    { n: 18, zh: '吧', py: 'ba', pos: 'Partícula (p)', es: 'Partícula final de oración (sugerencia / suaviza el tono)' },
    { n: 19, zh: '要', py: 'yào', pos: 'Verbo (v)', es: 'Querer' },
    { n: 20, zh: '瓶', py: 'píng', pos: 'Clasificador/Sustantivo (m/n)', es: 'Clasificador para botellas; botella' },
    { n: 21, zh: '可乐', py: 'kělè', pos: 'Sustantivo (n)', es: 'Refresco de cola (Coca-Cola o Pepsi)' },
    { n: 22, zh: '可以', py: 'kěyǐ', pos: 'Verbo modal (mv)', es: 'Poder, estar permitido' },
    { n: 23, zh: '对不起', py: 'duìbuqǐ', pos: 'Verbo (v)', es: 'Lo siento, disculpa' },
    { n: 24, zh: '给', py: 'gěi', pos: 'Verbo (v)', es: 'Dar' },
    { n: 25, zh: '杯', py: 'bēi', pos: 'Clasificador (m)', es: 'Clasificador para tazas y vasos' },
    { n: 26, zh: '水', py: 'shuǐ', pos: 'Sustantivo (n)', es: 'Agua' },
    { n: 27, zh: '高小音', py: 'Gāo Xiǎoyīn', pos: 'Nombre propio', es: 'Gao Xiaoyin (nombre personal)' }
  ],
  vocabPart2: [
    { n: 1, zh: '玩(儿)', py: 'wán(r)', pos: 'Verbo (v)', es: 'Divertirse; pasar el rato; jugar' },
    { n: 2, zh: '了', py: 'le', pos: 'Partícula (p)', es: 'Partícula dinámica (véase Gramática 5)' },
    { n: 3, zh: '图书馆', py: 'túshūguǎn', pos: 'Sustantivo (n)', es: 'Biblioteca' },
    { n: 4, zh: '一起', py: 'yìqǐ', pos: 'Adverbio (adv)', es: 'Juntos' },
    { n: 5, zh: '聊天(儿)', py: 'liáo tiān(r)', pos: 'Verbo + Objeto (vo)', es: 'Charlar, conversar' },
    { n: '—', zh: '聊', py: 'liáo', pos: 'Verbo (v)', es: 'Charlar' },
    { n: '—', zh: '天', py: 'tiān', pos: 'Sustantivo (n)', es: 'Cielo' },
    { n: 6, zh: '才', py: 'cái', pos: 'Adverbio (adv)', es: 'No hasta, recién entonces (véase Gramática 6)' },
    { n: 7, zh: '回家', py: 'huí jiā', pos: 'Verbo + Objeto (vo)', es: 'Ir / regresar a casa' },
    { n: '—', zh: '回', py: 'huí', pos: 'Verbo (v)', es: 'Regresar, volver' }
  ],

  /* -------------------- GRAMÁTICA DETALLADA (1–6) -------------------- */
  grammar: [
    {
      num: 1,
      title: '1. 一下 (yí xià) y (一)点儿 ({yì} diǎnr) para moderar el tono',
      body: 'Colocados después de un verbo, tanto 一下 (lit. "una vez") como (一)点儿 ("un poco") suavizan el tono en preguntas u oraciones imperativas, haciéndolas más corteses. En este uso, 一下 modifica al verbo, mientras que (一)点儿 modifica al objeto.',
      examples: [
        { zh: '你看一下，这是谁的照片？', py: 'Nǐ kàn yí xià, zhè shì shéi de zhàopiàn?', es: 'Echa un vistazo, ¿de quién es esta foto?' },
        { zh: '你想吃点儿什么？', py: 'Nǐ xiǎng chī diǎnr shénme?', es: '¿Qué te gustaría comer?' },
        { zh: '你进来一下。', py: 'Nǐ jìn lai yí xià.', es: 'Entra un momento.' },
        { zh: '你喝一点儿茶吧。', py: 'Nǐ hē yìdiǎnr chá ba.', es: 'Toma un poco de té.' }
      ]
    },
    {
      num: 2,
      title: '2. Adjetivos como predicados',
      body: 'En chino, cuando un adjetivo funciona como predicado, NO va precedido del verbo 是 (shì). Normalmente va modificado por 很 (hěn) u otro adverbio, aunque 很 no tiene tanta fuerza como "muy". Al formar una pregunta con un adjetivo como predicado, no se usa 很. Sin 很 ni otro modificador, suele implicar comparación o contraste.',
      examples: [
        { zh: '我今天很高兴。', py: 'Wǒ jīntiān hěn gāoxìng.', es: 'Hoy estoy contento.' },
        { zh: '他妹妹很漂亮。', py: 'Tā mèimei hěn piàoliang.', es: 'Su hermana menor es bonita.' },
        { zh: 'A: 你家大吗？ B: 我家不大，很小。', py: 'Nǐ jiā dà ma? / Wǒ jiā bú dà, hěn xiǎo.', es: '¿Tu casa es grande? / No es grande, es pequeña.' },
        { zh: '妹妹的中文好，我的中文不好。', py: 'Mèimei de Zhōngwén hǎo, wǒ de Zhōngwén bù hǎo.', es: 'Contraste sin 很: El chino de mi hermana menor es bueno; el mío no.' }
      ]
    },
    {
      num: 3,
      title: '3. La preposición 在 (zài) — en',
      body: 'Combinada con un sustantivo, la preposición 在 indica ubicación. Cuando la frase preposicional se coloca antes de un verbo, indica el lugar donde se realiza la acción.',
      examples: [
        { zh: 'A: 我的书在哪儿？ B: 在那儿。', py: 'Wǒ de shū zài nǎr? / Zài nàr.', es: '¿Dónde está mi libro? / Está allí.' },
        { zh: '我在这个大学学中文。', py: 'Wǒ zài zhè ge dàxué xué Zhōngwén.', es: 'Estudio chino en esta universidad.' },
        { zh: '我不喜欢在家看电影。', py: 'Wǒ bù xǐhuan zài jiā kàn diànyǐng.', es: 'No me gusta ver películas en casa.' }
      ]
    },
    {
      num: 4,
      title: '4. La partícula 吧 (ba)',
      body: '吧 es una partícula de sugerencia al final de la oración que se usa con frecuencia en oraciones imperativas para suavizar el tono.',
      examples: [
        { zh: '你喝咖啡吧。', py: 'Nǐ hē kāfēi ba.', es: '¿Por qué no tomas un poco de café?' },
        { zh: '请进来吧。', py: 'Qǐng jìn lai ba.', es: 'Pasa, por favor.' },
        { zh: '我们跳舞吧。', py: 'Wǒmen tiào wǔ ba.', es: 'Bailemos.' }
      ]
    },
    {
      num: 5,
      title: '5. La partícula dinámica 了 (le) (I)',
      body: 'Indica: 1) la ocurrencia o finalización de una acción o evento, o 2) el surgimiento de una situación. No es estrictamente un tiempo pasado (también puede referirse al futuro). Normalmente se coloca después del verbo, aunque a veces aparece después del verbo y su objeto.',
      rules: [
        'Expresiones de tiempo frecuentes: 今天 (jīntiān), 星期一 (xīngqīyī), 昨天晚上 (zuótiān wǎnshang).',
        'Modificador del objeto: cuando 了 va entre verbo y objeto, el objeto suele llevar numeral + clasificador (三杯, 一瓶), salvo en secuencia V O + V(O) o nombre propio (《哈利·波特》).',
        'Negación: para indicar que no ocurrió en el pasado se usa 没(有) — NUNCA 不…了 ni 没有…了. Ej: 昨天我没有听音乐。',
        'Interrogativas: 你吃饭了吗？ / 你吃饭了没有？ → 我没吃。 | 你喝了几杯水？ → 我喝了一杯水。'
      ],
      examples: [
        { zh: '今天妈妈喝了三杯水。', py: 'Jīntiān Māma hē le sān bēi shuǐ.', es: 'Hoy mamá tomó tres vasos de agua (pasado).' },
        { zh: '星期一小高请我喝了一瓶可乐。', py: 'Xīngqīyī Xiǎo Gāo qǐng wǒ hē le yì píng kělè.', es: 'El lunes Little Gao me invitó una botella de cola.' },
        { zh: 'A: 昨天晚上你去打球了吗？ B: 昨天晚上我去打球了。', py: 'Zuótiān wǎnshang nǐ qù dǎ qiú le ma? / ...qù dǎ qiú le.', es: '¿Fuiste a jugar pelota anoche? / Sí.' },
        { zh: '明天我吃了晚饭去看电影。', py: 'Míngtiān wǒ chī le wǎnfàn qù kàn diànyǐng.', es: 'Mañana iré a ver una película después de haber cenado (futuro).' }
      ]
    },
    {
      num: 6,
      title: '6. El adverbio 才 (cái) — "no hasta"',
      body: 'Indica que una acción o situación ocurre más tarde de lo que el hablante esperaba (tardanza percibida). 才 NUNCA lleva la partícula 了 (le), sin importar si se refiere a una acción pasada.',
      examples: [
        { zh: '我请他六点吃晚饭，他六点半才来。', py: 'Wǒ qǐng tā liù diǎn chī wǎnfàn, tā liù diǎn bàn cái lái.', es: 'Lo invité a cenar a las 6:00, pero no llegó hasta las 6:30.' },
        { zh: '小高常常晚上十二点才回家。', py: "Xiǎo Gāo chángcháng wǎnshang shí'èr diǎn cái huí jiā.", es: 'Little Gao a menudo no regresa a casa hasta la medianoche.' },
        { zh: '她晚上很晚才睡觉。', py: 'Tā wǎnshang hěn wǎn cái shuì jiào.', es: 'Ella se acuesta muy tarde por la noche.' }
      ]
    }
  ],

  /* -------------------- PRÁCTICA (A–K + HOW ABOUT YOU?) -------------- */
  practice: [
    { id: 'A', title: 'A. 一下 (yí xià)', desc: 'Completar peticiones corteses: 1) 哥哥，我___你女朋友的照片，好吗？ 2) 小白，我想认识李小姐。请你___。' },
    { id: 'B', title: 'B. Adjetivos como predicados', desc: 'Opinar con 很 o 不 sobre: 你的医生 (忙), 你的学校 (大), 你的同学 (高兴), 你的老师 (好), 你的书 (有意思). Modelo: 高文中的家漂亮吗？ → 很漂亮 / 不漂亮。' },
    { id: 'C', title: 'C. 在 (zài)', desc: 'Describir ubicación + acción (王朋和李友在图书馆看书。) y responder: 李医生在哪儿听音乐？, 王朋在哪儿打球？, 李友在哪儿看电影？, 小白在哪儿睡觉？.' },
    { id: 'D', title: 'D. 点儿 (diǎnr)', desc: 'Ofrecer bebidas, comida o actividades a invitados. Modelo: 高文中，你想喝点儿什么？' },
    { id: 'E', title: 'E. Presentaciones en cadena', desc: 'Practicar 我介绍一下，这是___。 y responder 认识你很高兴。' },
    { id: 'F', title: 'F. Anfitrión y dos invitados', desc: 'Practicar: 你/你们想喝点儿什么？ / 对不起，没有___，可以吗？ / 那给我一杯/一瓶___吧。' },
    { id: 'G', title: 'G. Encuesta en clase', desc: '你喜欢喝什么？ / 你喜欢喝可乐还是咖啡？ / 你喜欢喝茶吗？ / 你喜欢喝水还是喝茶？' },
    { id: 'H', title: 'H. 了 (le)', desc: 'Recapitular actividades de Little Gao ayer con cantidades. Ej: 小高昨天喝了四杯咖啡。' },
    { id: 'I', title: 'I. 才 (cái)', desc: 'Comparar horarios: 9:00 vs 9:30; 2:15 vs 2:45; 6:00 vs 7:15; 8:00 vs 8:30; 9:30 vs 12:00. Ej: 我七点喝咖啡，她八点才喝（咖啡）。' },
    { id: 'J', title: 'J. Entrevista sobre anoche', desc: '你昨天晚上去朋友家玩儿了吗？ / 你昨天晚上去哪儿了？ 你喝什么了？ 你喝了几杯/几瓶？' },
    { id: 'K', title: 'K. Cumpleaños de Little Wang', desc: 'Recapitular lo que hizo ayer en su cumpleaños mencionando la hora en cada escena.' }
  ],
  extraDrinks: [
    { zh: '可口可乐', py: 'Kěkǒukělè', es: 'Coca-Cola' },
    { zh: '百事可乐', py: 'Bǎishìkělè', es: 'Pepsi-Cola' },
    { zh: '雪碧', py: 'Xuěbì', es: 'Sprite' },
    { zh: '汽水(儿)', py: 'qìshuǐ(r)', es: 'Refresco / gaseosa' },
    { zh: '矿泉水', py: 'kuàngquánshuǐ', es: 'Agua mineral' },
    { zh: '果汁', py: 'guǒzhī', es: 'Jugo de frutas' }
  ],

  /* ----------------------- CULTURAL LITERACY ------------------------- */
  culture: [
    {
      title: '1. La expresión "Mucho gusto en conocerte"',
      text: '认识你很高兴 (rènshi nǐ hěn gāoxìng) o 很高兴认识你 es una traducción directa de "I\'m very happy to meet you". Aunque puede sonar algo occidental para algunos nativos, al haber caído en desuso las fórmulas tradicionales, hoy es cada vez más común.'
    },
    {
      title: '2. Privacidad, visitas sin aviso y confianza',
      text: 'En general, la privacidad es menos estricta en China que en Occidente: visitar a un amigo sin avisar no suele considerarse una intromisión, y temas como edad, estado civil o salario pueden reflejar confianza. Con mejores viviendas urbanas, hoy aumenta la conciencia sobre los derechos de privacidad (隐私权, yǐnsī quán).'
    },
    {
      title: '3. El té (茶, chá) y el auge del café',
      text: 'El té es la bebida nacional de China y se clasifica en verde, negro, Wulong, comprimido y aromático (ej. 菊花茶 té de crisantemo; 龙井茶 té Longjing). En años recientes el café ha ganado terreno con cadenas como Starbucks (星巴克, Xīngbākè).'
    }
  ]
};
