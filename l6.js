/* =====================================================================
 * IC1 MASTER — BLOQUE B · DATOS ÍNTEGROS DE LA LECCIÓN 6 (l6.js)
 * Fuente: Integrated Chinese Vol. 1 (NotebookLM de Prof. Jesús)
 * ===================================================================== */
window.IC1_LESSONS = window.IC1_LESSONS || {};
window.IC1_LESSONS.l6 = {
  id: 'l6',
  code: 'L6',
  short: 'L6: Haciendo Citas (约时间)',
  title: 'Lección 6: Haciendo Citas · 第六课 约时间 (Dì liù kè Yuē shíjiān)',
  mission: 'Misión: Responder llamadas telefónicas, iniciar una conversación, fijar citas y pedir ayuda para estudiar.',
  objectives: [
    'Responder una llamada telefónica e iniciar una conversación.',
    'Fijar una cita con un profesor o un amigo.',
    'Pedir un favor a un amigo.',
    'Aceptar o declinar invitaciones y citas de forma cortés.'
  ],

  dialogue1: {
    title: 'Parte 1 — Diálogo 1: Calling One’s Teacher (打电话给常老师)',
    scene: '(Li You está hablando por teléfono con el/la profesor/a Chang).',
    lines: [
      { who: '常老师', zh: '喂？', py: 'Wéi?', es: '¿Hola? / ¿Diga?' },
      { who: '李友', zh: '喂，请问，常老师在吗？', py: 'Wéi, qǐng wèn, Cháng lǎoshī zài ma?', es: 'Hola, disculpe, ¿está el profesor Chang?' },
      { who: '常老师', zh: '我就是。您是哪位？', py: 'Wǒ jiù shì. Nín shì nǎ wèi?', es: 'Yo soy. ¿Quién habla, por favor?' },
      { who: '李友', zh: '老师，您好。我是李友。', py: 'Lǎoshī, nín hǎo. Wǒ shì Lǐ Yǒu.', es: 'Profesor, ¿cómo está? Soy Li You.' },
      { who: '常老师', zh: '李友，有事儿吗？', py: 'Lǐ Yǒu, yǒu shìr ma?', es: 'Hola, Li You. ¿Qué sucede? / ¿Tienes algún asunto?' },
      { who: '李友', zh: '老师，今天下午您有时间吗？我想问您几个问题。', py: 'Lǎoshī, jīntiān xiàwǔ nín yǒu shíjiān ma? Wǒ xiǎng wèn nín jǐ ge wèntí.', es: 'Profesor, ¿tiene tiempo esta tarde? Me gustaría hacerle unas preguntas.' },
      { who: '常老师', zh: '对不起，今天下午我要开会。明天呢？', py: 'Duìbuqǐ, jīntiān xiàwǔ wǒ yào kāi huì. Míngtiān ne?', es: 'Lo siento, esta tarde tengo que ir a una reunión. ¿Qué tal mañana?' },
      { who: '常老师', zh: '明天上午我有两节课，下午三点要给二年级考试。', py: 'Míngtiān shàngwǔ wǒ yǒu liǎng jié kè, xiàwǔ sān diǎn yào gěi èr niánjí kǎo shì.', es: 'Mañana por la mañana tengo dos clases. A las tres de la tarde tengo que aplicar un examen a segundo año.' },
      { who: '李友', zh: '您什么时候有空儿？', py: 'Nín shénme shíhou yǒu kòngr?', es: '¿Cuándo tendrá tiempo libre?' },
      { who: '常老师', zh: '明天四点以后才有空儿。', py: 'Míngtiān sì diǎn yǐhòu cái yǒu kòngr.', es: 'No tendré tiempo libre hasta mañana después de las cuatro.' },
      { who: '李友', zh: '要是您方便，四点半我到您的办公室去，行吗？', py: 'Yàoshi nín fāngbiàn, sì diǎn bàn wǒ dào nín de bàngōngshì qù, xíng ma?', es: 'Si le es conveniente, iré a su oficina a las cuatro y media, ¿está bien?' },
      { who: '常老师', zh: '四点半，没问题。我在办公室等你。', py: 'Sì diǎn bàn, méi wèntí. Wǒ zài bàngōngshì děng nǐ.', es: '¿A las cuatro y media? No hay problema. Te espero en mi oficina.' },
      { who: '李友', zh: '谢谢您。', py: 'Xièxie nín.', es: 'Gracias.' },
      { who: '常老师', zh: '别客气。', py: 'Bié kèqi.', es: 'De nada.' }
    ],
    notes: [
      { term: 'Etiqueta telefónica', text: 'Quien contesta normalmente dice solo 喂 (wéi/wèi) y deja que quien llama se identifique primero.' },
      { term: '您是哪位？', text: 'Forma cortés para preguntar "¿Quién habla?" usando el pronombre honorífico 您 y el clasificador 位.' }
    ]
  },

  dialogue2: {
    title: 'Parte 2 — Diálogo 2: Calling a Friend for Help (给朋友打电话请帮忙)',
    paragraphs: [
      {
        zh: '李友：喂，请问，王朋在吗？\n王朋：我就是。你是李友吧？\n李友：王朋，我下个星期要考中文，你帮我准备一下，跟我练习说中文，好吗？\n王朋：好啊，但是你得请我喝咖啡。\n李友：喝咖啡，没问题。那我什么时候跟你见面？你今天晚上有空儿吗？\n王朋：今天晚上白英爱请我吃饭。\n李友：是吗？白英爱请你吃饭？\n王朋：对。我回来以后给你打电话。\n李友：好，我等你的电话。',
        py: 'Lǐ Yǒu: Wéi, qǐng wèn, Wáng Péng zài ma?\nWáng Péng: Wǒ jiù shì. Nǐ shì Lǐ Yǒu ba?\nLǐ Yǒu: Wáng Péng, wǒ xià ge xīngqī yào kǎo Zhōngwén, nǐ bāng wǒ zhǔnbèi yí xià, gēn wǒ liànxí shuō Zhōngwén, hǎo ma?\nWáng Péng: Hǎo a, dànshì nǐ děi qǐng wǒ hē kāfēi.\nLǐ Yǒu: Hē kāfēi, méi wèntí. Nà wǒ shénme shíhou gēn nǐ jiàn miàn? Nǐ jīntiān wǎnshang yǒu kòngr ma?\nWáng Péng: Jīntiān wǎnshang Bái Yīng\'ài qǐng wǒ chī fàn.\nLǐ Yǒu: Shì ma? Bái Yīng\'ài qǐng nǐ chī fàn?\nWáng Péng: Duì. Wǒ huí lai yǐhòu gěi nǐ dǎ diànhuà.\nLǐ Yǒu: Hǎo, wǒ děng nǐ de diànhuà.',
        es: 'Li You: Hola, ¿está Wang Peng, por favor?\nWang Peng: Soy yo. ¿Eres Li You, verdad?\nLi You: Wang Peng, la próxima semana tengo un examen de chino. ¿Podrías ayudarme a prepararme y practicar hablar chino conmigo?\nWang Peng: Claro, pero tienes que invitarme a tomar café.\nLi You: ¿Invitarte a tomar café? No hay problema. Entonces, ¿cuándo puedo verte? ¿Tienes tiempo libre esta noche?\nWang Peng: Esta noche Bai Ying\'ai me invita a cenar.\nLi You: ¿En serio? ¿Bai Ying\'ai te invita a cenar?\nWang Peng: Así es. Te llamaré cuando regrese.\nLi You: Está bien, esperaré tu llamada.'
      }
    ],
    notes: [
      { term: '得 (děi)', text: 'Significa "tener que / deber". Su negación nunca es 不得, sino 不用 (búyòng) o 不必 (búbì).' },
      { term: '回来 (huí lai)', text: 'Complemento direccional que indica regresar hacia donde está el hablante.' }
    ]
  },

  vocabPart1: [
    { n: '1', zh: '给', py: 'gěi', pos: 'prep', es: 'A; para' },
    { n: '2', zh: '打电话', py: 'dǎ diànhuà', pos: 'vo', es: 'Hacer una llamada telefónica' },
    { n: '—', zh: '电话', py: 'diànhuà', pos: 'n', es: 'Teléfono' },
    { n: '3', zh: '喂', py: 'wéi/wèi', pos: 'interj', es: '¡Hola! / ¿Diga? (al teléfono)' },
    { n: '4', zh: '在', py: 'zài', pos: 'v', es: 'Estar presente; estar en (un lugar)' },
    { n: '5', zh: '就', py: 'jiù', pos: 'adv', es: 'Precisamente; exactamente' },
    { n: '6', zh: '您', py: 'nín', pos: 'pr', es: 'Usted (forma honorífica de 你)' },
    { n: '7', zh: '哪', py: 'nǎ/něi', pos: 'qpr', es: 'Cuál / Qué' },
    { n: '8', zh: '位', py: 'wèi', pos: 'm', es: 'Clasificador cortés para personas' },
    { n: '9', zh: '下午', py: 'xiàwǔ', pos: 't', es: 'Tarde (después del mediodía)' },
    { n: '10', zh: '时间', py: 'shíjiān', pos: 'n', es: 'Tiempo' },
    { n: '11', zh: '问题', py: 'wèntí', pos: 'n', es: 'Pregunta; problema' },
    { n: '12', zh: '要', py: 'yào', pos: 'mv', es: 'Ir a (futuro planificado); querer' },
    { n: '13', zh: '开会', py: 'kāi huì', pos: 'vo', es: 'Tener una reunión' },
    { n: '—', zh: '开', py: 'kāi', pos: 'v', es: 'Abrir; celebrar (reunión, fiesta)' },
    { n: '—', zh: '会', py: 'huì', pos: 'n', es: 'Reunión' },
    { n: '14', zh: '上午', py: 'shàngwǔ', pos: 't', es: 'Mañana (antes del mediodía)' },
    { n: '15', zh: '节', py: 'jié', pos: 'm', es: 'Clasificador para períodos de clase' },
    { n: '16', zh: '课', py: 'kè', pos: 'n', es: 'Clase; curso; lección' },
    { n: '17', zh: '年级', py: 'niánjí', pos: 'n', es: 'Grado o año escolar' },
    { n: '18', zh: '考试', py: 'kǎo shì', pos: 'vo/n', es: 'Dar o hacer un examen; examen' },
    { n: '—', zh: '考', py: 'kǎo', pos: 'v', es: 'Evaluar / hacer un examen' },
    { n: '—', zh: '试', py: 'shì', pos: 'n/v', es: 'Prueba; intentar' },
    { n: '19', zh: '以后', py: 'yǐhòu', pos: 't', es: 'Después; más tarde' },
    { n: '20', zh: '空(儿)', py: 'kòng(r)', pos: 'n', es: 'Tiempo libre' },
    { n: '21', zh: '要是', py: 'yàoshi', pos: 'conj', es: 'Si (condicional)' },
    { n: '22', zh: '方便', py: 'fāngbiàn', pos: 'adj', es: 'Conveniente' },
    { n: '23', zh: '到', py: 'dào', pos: 'v', es: 'Ir a; llegar a' },
    { n: '24', zh: '办公室', py: 'bàngōngshì', pos: 'n', es: 'Oficina' },
    { n: '25', zh: '行', py: 'xíng', pos: 'v', es: 'Estar bien; de acuerdo' },
    { n: '26', zh: '等', py: 'děng', pos: 'v', es: 'Esperar; aguardar a' },
    { n: '27', zh: '别', py: 'bié', pos: 'adv', es: 'No (imperativo negativo)' },
    { n: '28', zh: '客气', py: 'kèqi', pos: 'adj', es: 'Cortés, educado/a' },
    { n: '29', zh: '常老师', py: 'Cháng lǎoshī', pos: 'np', es: 'Profesor/a Chang' }
  ],

  vocabPart2: [
    { n: '1', zh: '下个', py: 'xià ge', pos: 'n', es: 'El próximo / siguiente' },
    { n: '—', zh: '下', py: 'xià', pos: 'n', es: 'Abajo; próximo / siguiente' },
    { n: '2', zh: '中文', py: 'Zhōngwén', pos: 'n', es: 'Idioma chino' },
    { n: '—', zh: '文', py: 'wén', pos: 'n', es: 'Idioma; escritura' },
    { n: '3', zh: '帮', py: 'bāng', pos: 'v', es: 'Ayudar' },
    { n: '4', zh: '准备', py: 'zhǔnbèi', pos: 'v', es: 'Preparar' },
    { n: '5', zh: '练习', py: 'liànxí', pos: 'v', es: 'Practicar' },
    { n: '6', zh: '说', py: 'shuō', pos: 'v', es: 'Decir; hablar' },
    { n: '7', zh: '啊', py: 'a', pos: 'p', es: 'Partícula final de oración' },
    { n: '8', zh: '但是', py: 'dànshì', pos: 'conj', es: 'Pero, sin embargo' },
    { n: '9', zh: '得', py: 'děi', pos: 'mv', es: 'Tener que; deber' },
    { n: '10', zh: '跟', py: 'gēn', pos: 'prep', es: 'Con' },
    { n: '11', zh: '见面', py: 'jiàn miàn', pos: 'vo', es: 'Reunirse con; encontrarse con' },
    { n: '—', zh: '面', py: 'miàn', pos: 'n', es: 'Cara, rostro' },
    { n: '12', zh: '回来', py: 'huí lai', pos: 'vc', es: 'Regresar, volver (hacia el hablante)' }
  ],

  grammar: [
    {
      title: '1. La preposición 给 (gěi)',
      body: '给 se combina con sustantivos o pronombres para formar frases preposicionales que se colocan ANTES del verbo como adverbiales.',
      examples: [
        { zh: '他给我打了一个电话。', py: 'Tā gěi wǒ dǎ le yí ge diànhuà.', es: 'Él me hizo una llamada telefónica.' },
        { zh: '他是谁？请你给我们介绍一下。', py: 'Tā shì shéi? Qǐng nǐ gěi wǒmen jièshào yí xià.', es: '¿Quién es él? Por favor, preséntanoslo.' },
        { zh: '你有你姐姐的照片吗？给我看一下，行吗？', py: 'Nǐ yǒu nǐ jiějie de zhàopiàn ma? Gěi wǒ kàn yí xià, xíng ma?', es: '¿Tienes una foto de tu hermana mayor? ¿Me dejas verla?' }
      ]
    },
    {
      title: '2. El verbo modal 要 (yào — "ir a" / planes futuros)',
      body: 'Indica una acción futura, especialmente un evento programado. En negativo se usa 不 y se elimina 要.',
      examples: [
        { zh: '下午我们要考试。', py: 'Xiàwǔ wǒmen yào kǎo shì.', es: 'Por la tarde vamos a tener un examen.' },
        { zh: '今天晚上妹妹要去看电影。', py: 'Jīntiān wǎnshang mèimei yào qù kàn diànyǐng.', es: 'Esta noche mi hermana menor va a ir a ver una película.' }
      ]
    },
    {
      title: '3. El adverbio 别 (bié — "no hagas...")',
      body: 'Se utiliza para aconsejar o pedir a alguien que se abstenga o deje de hacer algo.',
      examples: [
        { zh: '别客气。', py: 'Bié kèqi.', es: 'No seas tan cortés / De nada.' },
        { zh: '别进来！', py: 'Bié jìn lai!', es: '¡No entres!' },
        { zh: '那个电影没有意思，你别看。', py: 'Nà ge diànyǐng méi yǒu yìsi, nǐ bié kàn.', es: 'Esa película es aburrida; no vayas a verla.' }
      ]
    },
    {
      title: '4. Expresiones de tiempo (上 / 这 / 下)',
      body: '上 indica "pasado/arriba" y 下 indica "próximo/abajo". Con 星期 se puede omitir 个, pero con 月 es obligatorio.',
      rules: [
        '上上个月 / 上个月 / 这个月 / 下个月 / 下下个月',
        '大前天 / 前天 / 昨天 / 今天 / 明天 / 后天 / 大后天',
        '大前年 / 前年 / 去年 / 今年 / 明年 / 后年 / 大后年'
      ]
    },
    {
      title: '5. El verbo modal 得 (děi — "deber / tener que")',
      body: 'Significa "necesitar" o "tener que". La forma negativa es 不用 (búyòng) o 不必 (búbì), nunca *不得.',
      examples: [
        { zh: '我现在得去开会，没空儿跟你聊天儿。', py: 'Wǒ xiànzài děi qù kāi huì, méi kòngr gēn nǐ liáo tiānr.', es: 'Ahora mismo tengo que ir a una reunión; no tengo tiempo para charlar.' },
        { zh: '你不用去图书馆。', py: 'Nǐ búyòng qù túshūguǎn.', es: 'No hace falta que vayas a la biblioteca.' }
      ]
    },
    {
      title: '6. Complementos direccionales (I): 来 (lái) / 去 (qù)',
      body: '来 indica movimiento hacia el hablante; 去 indica movimiento alejándose del hablante.',
      examples: [
        { zh: '你什么时候回来？', py: 'Nǐ shénme shíhou huí lai?', es: '¿Cuándo vuelves (para acá)?' },
        { zh: '我六点回去。', py: 'Wǒ liù diǎn huí qu.', es: 'Regreso (para allá) a las seis.' },
        { zh: '进来。 / 进去。', py: 'Jìn lai. / Jìn qu.', es: 'Entra (hacia acá). / Entra (para allá).' }
      ]
    }
  ],

  practice: [
    { title: 'A. 给 como preposición', desc: 'Describir qué hace 小高 por ti y tus compañeros: 打电话, 介绍新电影, 看照片, 听中国音乐, 喝英国茶.' },
    { title: 'B. 要 (compromisos futuros)', desc: 'Preguntar qué hará 李友: 今天晚上请朋友喝咖啡, 明天上午练习中文, 明天下午问问题, 星期五看电影.' },
    { title: 'C. 要是 (si...)', desc: 'Hacer sugerencias flexibles según deseo, interés, preferencia y disponibilidad.' },
    { title: 'D. Actividad en parejas', desc: 'Preguntar: 要是你有时间你想去哪儿玩儿？ / 要是朋友请你吃饭你想吃什么菜？' },
    { title: 'E. Simulación telefónica', desc: 'Preguntar si está la persona, identificarse, explicar motivo, negociar horario y acordar hora.' },
    { title: 'F. A 跟 B + V(O)', desc: 'Practicar quién hace qué con quién: 聊天儿, 跳舞, 说英文, 见面吃晚饭.' },
    { title: 'G. 别 y 得', desc: 'Persuadir a alguien de dejar una acción por otra obligatoria: 你别聊天儿，你得看书.' },
    { title: 'H–K. Agenda y Rol', desc: 'Practicar A 跟 B 见面, agenda semanal, condición 要是…你得… y dejar recado telefónico.' }
  ],

  extraDrinks: [
    { zh: '法文 / 日文 / 德文', py: 'Fǎwén / Rìwén / Déwén', es: 'Francés / Japonés / Alemán' },
    { zh: '韩文 / 俄文 / 西班牙文', py: 'Hánwén / Éwén / Xībānyáwén', es: 'Coreano / Ruso / Español' },
    { zh: '意大利文 / 葡萄牙文', py: 'Yìdàlìwén / Pútáoyáwén', es: 'Italiano / Portugués' },
    { zh: '希腊文 / 拉丁文', py: 'Xīlàwén / Lādīngwén', es: 'Griego / Latín' }
  ],

  culture: [
    { title: '1. Etiqueta telefónica en China', text: 'Quien recibe la llamada no suele identificarse al contestar; solo dice 喂 (wéi/wèi) y espera a que quien llama inicie.' },
    { title: '2. Códigos de área y celulares', text: 'Larga distancia nacional requiere marcar 0 + código (Beijing: 10, Shanghai: 21) + número. A celulares (手机) no se antepone 0.' },
    { title: '3. 中文 (Zhōngwén) vs. 汉语 (Hànyǔ)', text: 'Ambos significan "idioma chino". 汉 es el grupo étnico mayoritario; 语 enfatiza el habla y 文 la escritura.' }
  ]
};