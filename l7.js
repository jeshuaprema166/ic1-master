/* =====================================================================
 * IC1 MASTER — BLOQUE B · DATOS ÍNTEGROS DE LA LECCIÓN 7 (l7.js)
 * Fuente: Integrated Chinese Vol. 1 (NotebookLM de Prof. Jesús)
 * ===================================================================== */
window.IC1_LESSONS = window.IC1_LESSONS || {};
window.IC1_LESSONS.l7 = {
  id: 'l7',
  code: 'L7',
  short: 'L7: Estudiando Chino (学中文)',
  title: 'Lección 7: Estudiando Chino · 第七课 学中文 (Dì qī kè Xué Zhōngwén)',
  mission: 'Misión: Comentar el desempeño en un examen, hablar sobre la dificultad de los caracteres y describir hábitos de estudio.',
  objectives: [
    'Comentar el desempeño en un examen o tarea con 得.',
    'Hablar sobre el carácter y dificultad de los estudios de chino.',
    'Describir hábitos de estudio y horarios usando 就 y 才.',
    'Formular preguntas de sorpresa o manera con 怎么.'
  ],

  dialogue1: {
    title: 'Parte 1 — Diálogo 1: How Did You Do on the Exam?',
    scene: '(王朋跟李友说话 — Wang Peng conversa con Li You).',
    lines: [
      { who: '王朋', zh: '李友，你上个星期考试考得怎么样？', py: 'Lǐ Yǒu, nǐ shàng ge xīngqī kǎo shì kǎo de zěnmeyàng?', es: 'Li You, ¿cómo te fue en el examen de la semana pasada?' },
      { who: '李友', zh: '因为你帮我复习，所以考得不错。但是我写中国字写得太慢了！', py: 'Yīnwèi nǐ bāng wǒ fùxí, suǒyǐ kǎo de búcuò. Dànshì wǒ xiě Zhōngguó zì xiě de tài màn le!', es: 'Como me ayudaste a repasar, me fue bastante bien, ¡pero escribo los caracteres chinos demasiado lento!' },
      { who: '王朋', zh: '是吗？以后我跟你一起练习写字，好不好？', py: 'Shì ma? Yǐhòu wǒ gēn nǐ yìqǐ liànxí xiě zì, hǎo bu hǎo?', es: '¿En serio? De ahora en adelante practicaré escribir caracteres contigo, ¿qué te parece?' },
      { who: '李友', zh: '那太好了！我们现在就写，怎么样？', py: 'Nà tài hǎo le! Wǒmen xiànzài jiù xiě, zěnmeyàng?', es: '¡Eso sería genial! Escribamos ahora mismo, ¿te parece?' },
      { who: '王朋', zh: '好，给我一枝笔、一张纸。写什么字？', py: 'Hǎo, gěi wǒ yì zhī bǐ, yì zhāng zhǐ. Xiě shénme zì?', es: 'De acuerdo, dame un bolígrafo y una hoja de papel. ¿Qué carácter deberíamos escribir?' },
      { who: '李友', zh: '你教我怎么写“懂”字吧。', py: 'Nǐ jiāo wǒ zěnme xiě “dǒng” zì ba.', es: 'Enséñame cómo escribir el carácter “dǒng” (entender).' },
      { who: '王朋', zh: '好吧。', py: 'Hǎo ba.', es: 'Está bien.' },
      { who: '李友', zh: '你写字写得真好，真快。', py: 'Nǐ xiě zì xiě de zhēn hǎo, zhēn kuài.', es: 'Escribes los caracteres realmente bien y muy rápido.' },
      { who: '王朋', zh: '哪里，哪里。你明天有中文课吗？我帮你预习。', py: 'Nǎli, nǎli. Nǐ míngtiān yǒu Zhōngwén kè ma? Wǒ bāng nǐ yùxí.', es: 'Me halagas (no es para tanto). ¿Tienes clase de chino mañana? Te ayudaré a prepararla.' },
      { who: '李友', zh: '明天我们学第七课。第七课的语法很容易，我都懂，可是生词太多，汉字也有一点儿难。', py: 'Míngtiān wǒmen xué dì qī kè. Dì qī kè de yǔfǎ hěn róngyì, wǒ dōu dǒng, kěshì shēngcí tài duō, Hànzì yě yǒuyìdiǎnr nán.', es: 'Mañana estudiaremos la Lección Siete. La gramática es muy fácil, la entiendo toda, pero hay demasiadas palabras nuevas y los caracteres son un poco difíciles.' },
      { who: '王朋', zh: '没问题，我帮你。', py: 'Méi wèntí, wǒ bāng nǐ.', es: 'No hay problema, yo te ayudo.' }
    ],
    notes: [
      { term: '好不好', text: 'Al igual que 行吗 y 好吗, pide la aprobación de alguien ante una propuesta.' },
      { term: '哪里，哪里', text: 'Respuesta modesta tradicional ante un cumplido; hoy los jóvenes también dicen 是吗 o 谢谢.' }
    ]
  },

  dialogue2: {
    title: 'Parte 2 — Diálogo 2: Preparing for a Chinese Class (准备中文课)',
    paragraphs: [
      {
        zh: '【Escena 1: 李友跟白英爱说话】\n李友：白英爱，你平常来得很早，今天怎么这么晚？\n白英爱：我昨天预习中文，早上四点才睡觉，你也睡得很晚吗？\n李友：我昨天十点就睡了。因为王朋帮我练习中文，所以我功课做得很快。\n白英爱：有个中国朋友真好。',
        py: 'Lǐ Yǒu: Bái Yīng\'ài, nǐ píngcháng lái de hěn zǎo, jīntiān zěnme zhème wǎn?\nBái Yīng\'ài: Wǒ zuótiān yùxí Zhōngwén, zǎoshang sì diǎn cái shuì jiào, nǐ yě shuì de hěn wǎn ma?\nLǐ Yǒu: Wǒ zuótiān shí diǎn jiù shuì le. Yīnwèi Wáng Péng bāng wǒ liànxí Zhōngwén, suǒyǐ wǒ gōngkè zuò de hěn kuài.\nBái Yīng\'ài: Yǒu ge Zhōngguó péngyou zhēn hǎo.',
        es: 'Li You: Bai Ying\'ai, normalmente vienes muy temprano. ¿Cómo es que llegaste tan tarde hoy?\nBai Ying\'ai: Ayer estuve preparando la clase de chino. No me acosté hasta las cuatro de la mañana. ¿Tú también te acostaste muy tarde?\nLi You: No, ayer me acosté a las diez. Como Wang Peng me ayudó a practicar chino, terminé mi tarea muy rápido.\nBai Ying\'ai: Qué genial es tener un amigo chino.'
      },
      {
        zh: '【Escena 2: 上中文课】\n常老师：大家早，现在我们开始上课。第七课你们都预习了吗？\n学生们：预习了。\n常老师：李友，请你念课文。…念得很好。你昨天晚上听录音了吧？\n李友：我没听。\n白英爱：但是她的朋友昨天晚上帮她学习了。\n常老师：你的朋友是中国人吗？\n李友：是。\n白英爱：他是一个男的，很帅，很酷，叫王朋。',
        py: 'Cháng lǎoshī: Dàjiā zǎo, xiànzài wǒmen kāishǐ shàng kè. Dì qī kè nǐmen dōu yùxí le ma?\nXuéshengmen: Yùxí le.\nCháng lǎoshī: Lǐ Yǒu, qǐng nǐ niàn kèwén.... Niàn de hěn hǎo. Nǐ zuótiān wǎnshang tīng lùyīn le ba?\nLǐ Yǒu: Wǒ méi tīng.\nBái Yīng\'ài: Dànshì tā de péngyou zuótiān wǎnshang bāng tā xuéxí le.\nCháng lǎoshī: Nǐ de péngyou shì Zhōngguó rén ma?\nLǐ Yǒu: Shì.\nBái Yīng\'ài: Tā shì yí ge nán de, hěn shuài, hěn kù, jiào Wáng Péng.',
        es: 'Profesor/a Chang: Buenos días a todos. Empecemos. ¿Ya prepararon todos la Lección Siete?\nEstudiantes: Sí, ya la preparamos.\nProfesor/a Chang: Li You, por favor lee el texto en voz alta... Lees muy bien. ¿Escuchaste la grabación anoche?\nLi You: No, no la escuché.\nBai Ying\'ai: Pero su amigo le ayudó a estudiar anoche.\nProfesor/a Chang: ¿Tu amigo es chino?\nLi You: Sí.\nBai Ying\'ai: Es un chico. Es guapo y genial (cool). Se llama Wang Peng.'
      }
    ],
    notes: [
      { term: '早上 vs. 上午', text: '早上 es la mañana temprano; 上午 es la parte media/final de la mañana hasta el mediodía.' },
      { term: '帅 / 漂亮 / 好看', text: '帅 para hombre atractivo, 漂亮 para mujer bonita, 好看 es neutro en género.' }
    ]
  },

  vocabPart1: [
    { n: '1', zh: '说话', py: 'shuō huà', pos: 'vo', es: 'Hablar, conversar' },
    { n: '—', zh: '话', py: 'huà', pos: 'n', es: 'Palabra, discurso, habla' },
    { n: '2', zh: '上个', py: 'shàng ge', pos: 'expr', es: 'El anterior / pasado' },
    { n: '3', zh: '得', py: 'de', pos: 'p', es: 'Partícula estructural (complemento descriptivo)' },
    { n: '4', zh: '复习', py: 'fùxí', pos: 'v', es: 'Repasar, revisar' },
    { n: '5', zh: '写', py: 'xiě', pos: 'v', es: 'Escribir' },
    { n: '6', zh: '字', py: 'zì', pos: 'n', es: 'Carácter' },
    { n: '7', zh: '慢', py: 'màn', pos: 'adj', es: 'Lento' },
    { n: '8', zh: '枝', py: 'zhī', pos: 'm', es: 'Clasificador para objetos largos y rígidos (lápices, plumas)' },
    { n: '9', zh: '笔', py: 'bǐ', pos: 'n', es: 'Bolígrafo, pluma, lápiz' },
    { n: '10', zh: '张', py: 'zhāng', pos: 'm', es: 'Clasificador para objetos planos (papel, fotos)' },
    { n: '11', zh: '纸', py: 'zhǐ', pos: 'n', es: 'Papel' },
    { n: '12', zh: '教', py: 'jiāo', pos: 'v', es: 'Enseñar' },
    { n: '13', zh: '怎么', py: 'zěnme', pos: 'qpr', es: 'Cómo; cómo es que' },
    { n: '14', zh: '懂', py: 'dǒng', pos: 'v', es: 'Entender, comprender' },
    { n: '15', zh: '真', py: 'zhēn', pos: 'adv', es: 'Realmente, de verdad' },
    { n: '16', zh: '哪里', py: 'nǎli', pos: 'pr', es: 'Dónde (en 哪里，哪里: no es para tanto)' },
    { n: '17', zh: '预习', py: 'yùxí', pos: 'v', es: 'Preparar por adelantado (una lección)' },
    { n: '18', zh: '学', py: 'xué', pos: 'v', es: 'Estudiar, aprender' },
    { n: '19', zh: '第', py: 'dì', pos: 'prefix', es: 'Prefijo para números ordinales' },
    { n: '20', zh: '语法', py: 'yǔfǎ', pos: 'n', es: 'Gramática' },
    { n: '21', zh: '容易', py: 'róngyì', pos: 'adj', es: 'Fácil' },
    { n: '22', zh: '生词', py: 'shēngcí', pos: 'n', es: 'Palabras nuevas, vocabulario' },
    { n: '23', zh: '多', py: 'duō', pos: 'adj', es: 'Muchos, mucho' },
    { n: '24', zh: '汉字', py: 'Hànzì', pos: 'n', es: 'Caracteres chinos' },
    { n: '25', zh: '难', py: 'nán', pos: 'adj', es: 'Difícil' }
  ],

  vocabPart2: [
    { n: '1', zh: '平常', py: 'píngcháng', pos: 'adv', es: 'Normalmente, usualmente' },
    { n: '2', zh: '早', py: 'zǎo', pos: 'adj', es: 'Temprano' },
    { n: '3', zh: '这么', py: 'zhème', pos: 'pr', es: 'Tan, así de' },
    { n: '4', zh: '晚', py: 'wǎn', pos: 'adj', es: 'Tarde' },
    { n: '5', zh: '早上', py: 'zǎoshang', pos: 't', es: 'Mañana (temprano)' },
    { n: '6', zh: '功课', py: 'gōngkè', pos: 'n', es: 'Tarea, deberes escolares' },
    { n: '7', zh: '大家', py: 'dàjiā', pos: 'pr', es: 'Todos, todo el mundo' },
    { n: '8', zh: '上课', py: 'shàng kè', pos: 'vo', es: 'Ir a clase; empezar la clase' },
    { n: '9', zh: '开始', py: 'kāishǐ', pos: 'v/n', es: 'Comenzar, empezar; comienzo' },
    { n: '10', zh: '念', py: 'niàn', pos: 'v', es: 'Leer en voz alta' },
    { n: '11', zh: '课文', py: 'kèwén', pos: 'n', es: 'Texto de una lección' },
    { n: '12', zh: '录音', py: 'lùyīn', pos: 'n/vo', es: 'Grabación de sonido; grabar' },
    { n: '13', zh: '学习', py: 'xuéxí', pos: 'v', es: 'Estudiar, aprender' },
    { n: '14', zh: '帅', py: 'shuài', pos: 'adj', es: 'Guapo, atractivo' },
    { n: '15', zh: '酷', py: 'kù', pos: 'adj', es: 'Genial (cool)' }
  ],

  grammar: [
    {
      title: '1. Complementos descriptivos (I) con 得 (de)',
      body: 'Si el verbo lleva objeto, se repite antes de 得: Verbo + Objeto + Verbo + 得 + Complemento.',
      examples: [
        { zh: '他写字写得很好。', py: 'Tā xiě zì xiě de hěn hǎo.', es: 'Él escribe caracteres muy bien.' },
        { zh: '他昨天睡觉睡得很晚。', py: 'Tā zuótiān shuì jiào shuì de hěn wǎn.', es: 'Ayer se acostó muy tarde.' }
      ]
    },
    {
      title: '2. Los adverbios 太 (tài) y 真 (zhēn)',
      body: 'En exclamaciones expresan juicio subjetivo. Con 太 suele añadirse 了 al final.',
      examples: [
        { zh: '这个电影太有意思了！', py: 'Zhège diànyǐng tài yǒu yìsi le!', es: '¡Esta película es interesantísima!' },
        { zh: '小李，你写字写得真好！', py: 'Xiǎo Lǐ, nǐ xiě zì xiě de zhēn hǎo!', es: '¡Little Li, escribes realmente bien!' }
      ]
    },
    {
      title: '3. El adverbio 就 (jiù — prontitud) vs. 才 (cái — tardanza)',
      body: 'En pasado, 就 lleva 了 al final; 才 nunca lleva 了.',
      examples: [
        { zh: '八点上课，小白七点就来了。', py: 'Bā diǎn shàng kè, Xiǎo Bái qī diǎn jiù lái le.', es: 'La clase es a las 8; Little Bai llegó ya a las 7.' },
        { zh: '八点上课，小张八点半才来。', py: 'Bā diǎn shàng kè, Xiǎo Zhāng bā diǎn bàn cái lái.', es: 'La clase es a las 8; Little Zhang no llegó hasta las 8:30.' }
      ]
    },
    {
      title: '4. Verbos con doble objeto',
      body: 'El objeto persona/animado va primero, seguido del objeto inanimado.',
      examples: [
        { zh: '老师教我们生词和语法。', py: 'Lǎoshī jiāo wǒmen shēngcí hé yǔfǎ.', es: 'El profesor nos enseña vocabulario y gramática.' },
        { zh: '我想问你一个问题。', py: 'Wǒ xiǎng wèn nǐ yí ge wèntí.', es: 'Me gustaría hacerte una pregunta.' }
      ]
    },
    {
      title: '5. Números ordinales con 第 (dì)',
      body: 'Se forma 第 + número (第一, 第二杯茶). No se usa para meses (一月) ni orden de hermanos (大哥, 二哥).'
    },
    {
      title: '6. 有（一）点儿 vs. 一点儿',
      body: '有一点儿 modifica adjetivos (matiz negativo o queja). 一点儿 modifica sustantivos.',
      examples: [
        { zh: '我觉得中文有(一)点儿难。', py: 'Wǒ juéde Zhōngwén yǒu(yì)diǎnr nán.', es: 'Creo que el chino es un poco difícil.' },
        { zh: '给我一点儿咖啡 / 时间。', py: 'Gěi wǒ yìdiǎnr kāfēi / shíjiān.', es: 'Dame un poco de café / tiempo.' }
      ]
    },
    {
      title: '7. 怎么 (zěnme — cómo / cómo es que)',
      body: 'Pregunta por la manera o la causa con perplejidad/sorpresa (a diferencia de 为什么).',
      examples: [
        { zh: '你怎么才来？', py: 'Nǐ zěnme cái lái?', es: '¿Cómo es que apenas llegas?' }
      ]
    },
    {
      title: '8. La estructura 的 (de) (I)',
      body: 'Adjetivo + 的 equivale a un sustantivo por contexto: 他是一个男的 (es un chico), 五个难的，五个容易的.'
    },
    {
      title: '9. Sustantivos y pronombres en discurso continuo',
      body: 'Una vez establecido el sujeto, se sustituye por pronombre o se omite en las siguientes cláusulas para evitar repeticiones.'
    }
  ],

  practice: [
    { title: 'A. Verbo + 得 + Complemento', desc: '小王常常考试考得很好。 Practicar con: 睡觉/晚, 喝咖啡/多, 写字/快, 预习/不错, 工作/好.' },
    { title: 'B. 太…了 y 真', desc: '汉字太有意思了！ / 汉字真有意思！' },
    { title: 'C. 有一点儿 + adjetivo', desc: '语法有一点儿难。 / 第七课的生词有一点儿多。' },
    { title: 'D–E. Habilidades y estudio', desc: '你唱歌唱得怎么样？ / 你学中文学得怎么样？' },
    { title: 'E2. 怎么 (sorpresa)', desc: '你平常来学校来得很早，今天怎么这么晚？' },
    { title: 'F. 才 vs. 就', desc: 'Comparar horarios habituales con lo que ocurrió ayer.' },
    { title: 'G–I. Elogios y horario', desc: 'Practicar 真 con adjetivos y comparar el horario de 高文中.' }
  ],

  extraDrinks: [
    { zh: '铅笔 / 钢笔', py: 'qiānbǐ / gāngbǐ', es: 'Lápiz / Pluma estilográfica' },
    { zh: '毛笔 / 圆珠笔', py: 'máobǐ / yuánzhūbǐ', es: 'Pincel / Bolígrafo' },
    { zh: '本子 / 练习本', py: 'běnzi / liànxíběn', es: 'Cuaderno / Cuaderno de ejercicios' },
    { zh: '课本 / 字典', py: 'kèběn / zìdiǎn', es: 'Libro de texto / Diccionario' }
  ],

  culture: [
    { title: '1. Caracteres simplificados (简体字) y tradicionales (繁体字)', text: 'Simplificados se usan en China continental y Singapur; tradicionales en Taiwán y Hong Kong.' },
    { title: '2. Dirección de la escritura', text: 'Tradicionalmente vertical de derecha a izquierda; hoy horizontal de izquierda a derecha.' },
    { title: '3. Los Cuatro Tesoros del Estudio (文房四宝)', text: '笔 (pincel), 墨 (tinta), 纸 (papel, famoso 宣纸 de Anhui) y 砚 (piedra de tinta).' }
  ]
};