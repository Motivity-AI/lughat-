(function () {
'use strict';

/* LUGHAT GLOBAL — Español B1
   Intermediate foundation batch 001–010.
   Each lesson includes vocabulary, contextual examples and explained practice. */
window.LESSONS_B1 = [];
const L = (n, t, w, s, c) => ({
  id: 'es-b1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

window.LESSONS_B1.push(
L(1, 'Pretérito imperfecto e indefinido — الماضي الوصفي والماضي المنجز', [
  ['solía','اعتدتُ أن'], ['mientras','بينما'], ['de repente','فجأة'], ['en aquella época','في تلك الفترة'], ['me di cuenta de','أدركتُ'], ['ocurrir','يحدث'], ['acostumbrarse a','يعتاد على'], ['una vez','ذات مرة']
], [
  ['Cuando era pequeño, solía pasar los veranos en el pueblo.','عندما كنت صغيراً، اعتدت قضاء الصيف في القرية.'], ['Mientras caminábamos, empezó a llover de repente.','بينما كنا نمشي، بدأ المطر فجأة.'], ['En aquella época trabajaba cerca de casa.','في تلك الفترة كنت أعمل بالقرب من المنزل.'], ['Ayer me di cuenta de que había olvidado las llaves.','أدركت أمس أنني نسيت المفاتيح.']
], [
  ['¿Qué expresa normalmente el imperfecto?',['hábitos o situaciones en desarrollo en el pasado','una acción futura','una orden directa'],'hábitos o situaciones en desarrollo en el pasado','El imperfecto presenta hábitos, descripciones y acciones en curso en el pasado.'], ['¿Qué forma presenta un hecho puntual terminado?',['indefinido','imperfecto','presente'],'indefinido','El indefinido sitúa una acción concluida en un momento pasado.'], ['«Mientras estudiaba, sonó el teléfono» combina…',['una acción en desarrollo y otra puntual','dos órdenes','dos planes futuros'],'una acción en desarrollo y otra puntual','Estudiaba crea el contexto; sonó introduce el acontecimiento puntual.'], ['«Solía viajar» significa…',['tenía la costumbre de viajar','viajará mañana','viajó una sola vez'],'tenía la costumbre de viajar','Soler + infinitivo en imperfecto expresa una costumbre pasada.']
]),
L(2, 'Pretérito pluscuamperfecto — الماضي الأسبق', [
  ['había terminado','كنت قد انتهيت'], ['habías salido','كنت قد غادرت'], ['ya','من قبل / بالفعل'], ['todavía no','ليس بعد'], ['antes de que','قبل أن'], ['darse cuenta','يدرك'], ['la reunión','الاجتماع'], ['el retraso','التأخير']
], [
  ['Cuando llegué, la reunión ya había empezado.','عندما وصلت، كان الاجتماع قد بدأ بالفعل.'], ['No encontré el documento porque lo había enviado por correo.','لم أجد المستند لأنني كنت قد أرسلته بالبريد.'], ['Nunca había probado ese plato antes de viajar a México.','لم أكن قد جربت ذلك الطبق قبل السفر إلى المكسيك.'], ['Se dieron cuenta de que habían tomado el tren equivocado.','أدركوا أنهم كانوا قد استقلوا القطار الخطأ.']
], [
  ['El pluscuamperfecto expresa…',['una acción anterior a otra acción pasada','una acción habitual presente','una orden futura'],'una acción anterior a otra acción pasada','Marca un hecho que ya había ocurrido antes de otro momento pasado.'], ['Su estructura es…',['haber en imperfecto + participio','estar + gerundio','ser + infinitivo'],'haber en imperfecto + participio','Se forma con había, habías, había, habíamos, habíais, habían + participio.'], ['«Ya había salido» significa…',['كان قد غادر بالفعل','سيغادر لاحقاً','يغادر عادةً'],'كان قد غادر بالفعل','Ya refuerza que la salida ocurrió antes del punto pasado de referencia.'], ['Completa: Cuando llamaste, nosotros ya ___ cenado.',['habíamos','hemos','habremos'],'habíamos','La acción de cenar es anterior a la llamada pasada.']
]),
L(3, 'Presente de subjuntivo: deseos y recomendaciones — المضارع بصيغة التمني والتوصية', [
  ['ojalá','ليت / عسى'], ['espero que','آمل أن'], ['recomendar','يوصي'], ['aconsejar','ينصح'], ['conviene que','من المناسب أن'], ['tenga','يكون لديه / يمتلك'], ['vengas','تأتي'], ['descansar','يرتاح']
], [
  ['Espero que tengas tiempo para descansar.','آمل أن يكون لديك وقت للراحة.'], ['Te recomiendo que hables con la responsable.','أنصحك أن تتحدث مع المسؤولة.'], ['Ojalá podamos resolverlo esta semana.','ليتنا نستطيع حل الأمر هذا الأسبوع.'], ['Conviene que todos lleguen a tiempo.','من المناسب أن يصل الجميع في الوقت المحدد.']
], [
  ['Después de «Espero que» suele aparecer…',['subjuntivo cuando se expresa deseo o expectativa','solo infinitivo','pretérito indefinido'],'subjuntivo cuando se expresa deseo o expectativa','La oración subordinada presenta una acción deseada o no afirmada como hecho.'], ['Elige la forma correcta: «Espero que tú ___ bien».',['estés','estás','estarás'],'estés','Con espero que se usa el presente de subjuntivo: estés.'], ['«Te recomiendo que descanses» expresa…',['un consejo','una certeza pasada','una prohibición absoluta'],'un consejo','Recomendar que introduce una recomendación y activa el subjuntivo.'], ['¿Cuál es una expresión de deseo?',['Ojalá venga pronto.','Vino ayer.','Viene todos los días.'],'Ojalá venga pronto.','Ojalá introduce un deseo y normalmente va seguido de subjuntivo.']
]),
L(4, 'Condicional simple: hipótesis y cortesía — الشرط البسيط واللباقة', [
  ['me gustaría','أودّ'], ['podrías','هل يمكنك'], ['sería mejor','سيكون أفضل'], ['en tu lugar','لو كنت مكانك'], ['probablemente','على الأرجح'], ['la posibilidad','الاحتمال'], ['solicitar','يطلب رسمياً'], ['aceptar','يقبل']
], [
  ['Me gustaría participar en el proyecto.','أود المشاركة في المشروع.'], ['¿Podrías enviarme el informe mañana?','هل يمكنك إرسال التقرير لي غداً؟'], ['En tu lugar, hablaría primero con el director.','لو كنت مكانك، لتحدثت أولاً مع المدير.'], ['Sería mejor reservar con antelación.','سيكون من الأفضل الحجز مسبقاً.']
], [
  ['El condicional se usa para…',['hipótesis, consejos y peticiones corteses','describir únicamente el presente','dar órdenes en pasado'],'hipótesis, consejos y peticiones corteses','El condicional suaviza peticiones y presenta situaciones hipotéticas.'], ['¿Cuál es una petición cortés?',['¿Podrías ayudarme?','Ayúdame ahora mismo.','Me ayudaste ayer.'],'¿Podrías ayudarme?','Podrías convierte la petición en una fórmula más amable.'], ['«En tu lugar, lo haría» expresa…',['un consejo hipotético','una obligación legal','un hecho comprobado'],'un consejo hipotético','La estructura en tu lugar + condicional propone qué haría quien habla.'], ['La forma condicional de tener con yo es…',['tendría','tenía','tendré'],'tendría','Los verbos irregulares mantienen la raíz tendr- y añaden las terminaciones del condicional.']
]),
L(5, 'Oraciones de relativo: que, quien y cuyo — جمل الصلة', [
  ['que','الذي / التي'], ['quien','مَن / الذي'], ['cuyo','الذي يخص'], ['el cual','الذي'], ['referirse a','يشير إلى'], ['el antecedente','الاسم السابق'], ['la persona encargada','الشخص المسؤول'], ['el informe','التقرير']
], [
  ['La compañera que organizó el evento trabaja conmigo.','الزميلة التي نظمت الفعالية تعمل معي.'], ['El profesor con quien hablé conoce el tema.','الأستاذ الذي تحدثت معه يعرف الموضوع.'], ['Conocí a una autora cuyos libros son muy conocidos.','تعرفت إلى كاتبة كتبها معروفة جداً.'], ['El informe al que te refieres está en la carpeta azul.','التقرير الذي تشير إليه موجود في المجلد الأزرق.']
], [
  ['«Que» puede referirse a…',['personas o cosas','solo lugares','solo tiempos'],'personas o cosas','Que es un pronombre relativo general para personas y cosas.'], ['«Quien» se refiere normalmente a…',['personas','objetos materiales','fechas'],'personas','Quien se usa para personas y suele aparecer tras preposición o en ciertos contextos explicativos.'], ['«Cuyos» expresa…',['posesión y concuerda con lo poseído','tiempo pasado','una comparación'],'posesión y concuerda con lo poseído','Cuyo concuerda en género y número con el sustantivo que sigue.'], ['En «la empresa para la que trabajo», el relativo se refiere a…',['la empresa','el trabajo','la persona'],'la empresa','El antecedente de que es la empresa, no el sustantivo trabajo.']
]),
L(6, 'Estilo indirecto: transmitir información — الكلام غير المباشر ونقل المعلومات', [
  ['contar que','يخبر أن'], ['explicar que','يوضح أن'], ['preguntar si','يسأل عما إذا'], ['afirmar que','يؤكد أن'], ['según','بحسب'], ['el testimonio','الشهادة'], ['la declaración','الإفادة'], ['transmitir','ينقل']
], [
  ['Marta dijo que llegaría un poco más tarde.','قالت مارتا إنها ستصل متأخرة قليلاً.'], ['El responsable explicó que el sistema estaba en mantenimiento.','أوضح المسؤول أن النظام كان قيد الصيانة.'], ['Me preguntaron si podía asistir a la reunión.','سألوني عما إذا كنت أستطيع حضور الاجتماع.'], ['Según el informe, las ventas habían aumentado.','بحسب التقرير، كانت المبيعات قد ارتفعت.']
], [
  ['El estilo indirecto sirve para…',['transmitir palabras o información de otra persona','hacer una pregunta directamente','describir un objeto'],'transmitir palabras o información de otra persona','El estilo indirecto reproduce el contenido sin citar literalmente las palabras.'], ['«Me preguntó si podía ir» contiene…',['una pregunta indirecta','una orden directa','una exclamación'],'una pregunta indirecta','Si introduce una pregunta indirecta de respuesta sí/no.'], ['Al informar sobre un hecho pasado, «está» puede cambiar a…',['estaba','estará','esté siempre'],'estaba','En la concordancia temporal habitual, el presente puede retroceder a imperfecto.'], ['«Según el informe» introduce…',['la fuente de la información','una opinión sin fuente','una orden'],'la fuente de la información','Según atribuye la información a un documento o persona.']
]),
L(7, 'Pasiva refleja e impersonal con se — المبني للمجهول وصيغ se العامة', [
  ['se venden','تُباع'], ['se necesita','مطلوب'], ['se permite','يُسمح'], ['se prohíbe','يُمنع'], ['el anuncio','الإعلان'], ['la entrada','الدخول'], ['el requisito','الشرط'], ['el servicio','الخدمة']
], [
  ['Se venden apartamentos cerca del centro.','تُباع شقق بالقرب من المركز.'], ['En esta biblioteca se permite estudiar hasta tarde.','يُسمح بالدراسة حتى وقت متأخر في هذه المكتبة.'], ['Se necesita experiencia para este puesto.','الخبرة مطلوبة لهذه الوظيفة.'], ['Aquí se habla español y francés.','يُتحدث هنا بالإسبانية والفرنسية.']
], [
  ['«Se venden pisos» تعني…',['الشقق معروضة للبيع','شخص يبيع طابقاً','الشقق بيعت أمس'],'الشقق معروضة للبيع','La pasiva refleja destaca la cosa ofrecida y concuerda en plural: se venden.'], ['Con un sustantivo plural, la pasiva refleja suele usar…',['verbo en plural','verbo siempre en singular','infinitivo'],'verbo en plural','El verbo concuerda con el sujeto paciente: se venden casas.'], ['«Se prohíbe fumar» expresa…',['una prohibición general','una experiencia personal','un deseo'],'una prohibición general','La construcción impersonal con se comunica una norma general.'], ['¿Cuál es una frase impersonal?',['Aquí se trabaja mucho.','Yo trabajo aquí.','Ellos trabajaron ayer.'],'Aquí se trabaja mucho.','La forma impersonal con se no identifica a una persona concreta como agente.']
]),
L(8, 'Conectores para organizar argumentos — أدوات الربط وتنظيم الحجج', [
  ['sin embargo','ومع ذلك'], ['por lo tanto','لذلك'], ['además','بالإضافة إلى ذلك'], ['aunque','رغم أن'], ['en cambio','في المقابل'], ['por un lado','من ناحية'], ['en conclusión','خلاصة القول'], ['debido a','بسبب']
], [
  ['El plan es económico; sin embargo, requiere más tiempo.','الخطة اقتصادية، ومع ذلك تتطلب وقتاً أطول.'], ['El transporte mejoró; por lo tanto, hay menos tráfico.','تحسنت المواصلات، لذلك أصبح الازدحام أقل.'], ['Aunque llovía, decidimos continuar el viaje.','رغم أن المطر كان يهطل، قررنا مواصلة الرحلة.'], ['Por un lado ahorramos dinero; en cambio, perdemos comodidad.','من ناحية نوفر المال، وفي المقابل نفقد بعض الراحة.']
], [
  ['«Sin embargo» introduce…',['un contraste','una causa','una enumeración'],'un contraste','Sin embargo presenta una idea que contrasta con lo anterior.'], ['«Por lo tanto» expresa…',['una consecuencia','una condición irreal','una cita'],'una consecuencia','Por lo tanto introduce el resultado lógico de una idea previa.'], ['«Aunque» puede introducir…',['una dificultad o contraste','solo una fecha','una posesión'],'una dificultad o contraste','Aunque presenta una circunstancia que no impide la acción principal.'], ['¿Qué conector introduce una conclusión?',['En conclusión','Además','Debido a'],'En conclusión','En conclusión señala el cierre o síntesis del argumento.']
]),
L(9, 'Trabajo en equipo y reuniones — العمل الجماعي والاجتماعات', [
  ['la agenda','جدول الأعمال'], ['tomar la palabra','يتحدث / يأخذ الكلمة'], ['llegar a un acuerdo','يتوصل إلى اتفاق'], ['repartir tareas','يوزع المهام'], ['plazo de entrega','موعد التسليم النهائي'], ['estar de acuerdo','يوافق'], ['plantear una propuesta','يطرح مقترحاً'], ['hacer seguimiento','يتابع']
], [
  ['Antes de la reunión, revisamos la agenda y repartimos las tareas.','قبل الاجتماع نراجع جدول الأعمال ونوزع المهام.'], ['Si me permite, quisiera tomar la palabra.','إذا سمحتم، أود أخذ الكلمة.'], ['Tenemos que llegar a un acuerdo antes del viernes.','علينا التوصل إلى اتفاق قبل يوم الجمعة.'], ['Haremos seguimiento del proyecto cada dos semanas.','سنتابع المشروع كل أسبوعين.']
], [
  ['«Tomar la palabra» significa…',['empezar a hablar en una reunión','escribir un informe','terminar una tarea'],'empezar a hablar en una reunión','Es una expresión usada para intervenir en una conversación formal.'], ['«El plazo de entrega» es…',['la fecha límite para entregar algo','la hora de inicio','el lugar de reunión'],'la fecha límite para entregar algo','Plazo de entrega indica el límite temporal acordado.'], ['¿Qué frase propone una solución conjunta?',['Podríamos repartir las tareas entre todos.','No quiero escuchar a nadie.','La reunión terminó ayer.'],'Podríamos repartir las tareas entre todos.','Podríamos presenta una propuesta de forma colaborativa y cortés.'], ['«Hacer seguimiento» significa…',['comprobar cómo avanza algo','cancelar una actividad','cambiar de tema'],'comprobar cómo avanza algo','Hacer seguimiento implica revisar el progreso a lo largo del tiempo.']
]),
L(10, 'Debatir un problema social con argumentos — مناقشة قضية اجتماعية بالحجج', [
  ['la desigualdad','عدم المساواة'], ['la convivencia','التعايش'], ['la medida pública','الإجراء العام'], ['tener en cuenta','يأخذ في الاعتبار'], ['estar de acuerdo en parte','يوافق جزئياً'], ['aportar pruebas','يقدم أدلة'], ['la consecuencia','النتيجة'], ['una solución sostenible','حل مستدام']
], [
  ['La desigualdad afecta de manera diferente a cada comunidad.','يؤثر عدم المساواة بطرق مختلفة في كل مجتمع.'], ['Estoy de acuerdo en parte, pero debemos tener en cuenta otros factores.','أوافق جزئياً، لكن علينا أخذ عوامل أخرى في الاعتبار.'], ['Para defender esta propuesta, necesitamos aportar pruebas.','للدفاع عن هذا المقترح، نحتاج إلى تقديم أدلة.'], ['Una solución sostenible debe considerar sus consecuencias a largo plazo.','ينبغي للحل المستدام أن يراعي عواقبه على المدى الطويل.']
], [
  ['«Tener en cuenta» significa…',['considerar algo antes de decidir','olvidar un dato','rechazar toda opinión'],'considerar algo antes de decidir','La expresión indica que un factor se incorpora al análisis.'], ['«Aportar pruebas» significa…',['presentar evidencias que apoyan una idea','repetir una opinión','cambiar de tema'],'presentar evidencias que apoyan una idea','Aportar pruebas fortalece una afirmación con información verificable.'], ['«Estoy de acuerdo en parte» expresa…',['acuerdo parcial','rechazo total','certeza absoluta'],'acuerdo parcial','La expresión acepta algunos aspectos y mantiene reservas sobre otros.'], ['Una solución sostenible considera…',['efectos a largo plazo y distintas necesidades','solo el beneficio inmediato','únicamente la apariencia'],'efectos a largo plazo y distintas necesidades','La sostenibilidad requiere valorar consecuencias duraderas y contexto social.']
])
);

})();