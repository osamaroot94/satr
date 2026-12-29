const collections = {
  travel: { name: 'السفر', description: 'من المطار إلى الفندق واستكشاف المدينة.' },
  daily: { name: 'المحادثات اليومية', description: 'تعارف ومواعيد ومواقف من يومك.' },
  engineering: { name: 'العمل الهندسي', description: 'اجتماعات ومخططات وتواصل في موقع العمل.' }
};
const scenarios = [
{category:'travel',level:'A1',ar:'عند بوابة السفر',en:'At the Airport',es:'En el aeropuerto',desc:'اسأل عن بوابتك ووقت صعود الطائرة.',lines:[
['Where is gate ten?','¿Dónde está la puerta diez?','أين البوابة رقم عشرة؟'],
['It is next to the café.','Está al lado de la cafetería.','إنها بجوار المقهى.'],
['Is this the flight to Madrid?','¿Es este el vuelo a Madrid?','هل هذه الرحلة المتجهة إلى مدريد؟'],
['Yes, please show me your ticket.','Sí, muéstreme su billete, por favor.','نعم، أرني تذكرتك من فضلك.'],
['What time do we board?','¿A qué hora embarcamos?','في أي ساعة نصعد إلى الطائرة؟'],
['Boarding starts at two.','El embarque empieza a las dos.','يبدأ الصعود إلى الطائرة في الثانية.']]},
{category:'travel',level:'A2',ar:'تسجيل الوصول إلى الفندق',en:'Checking In',es:'Llegada al hotel',desc:'أكّد حجزك واسأل عن الإفطار والخروج.',lines:[
['Hello, I have a reservation for two nights.','Hola, tengo una reserva para dos noches.','مرحبًا، لدي حجز لليلتين.'],
['Could I see your passport, please?','¿Podría ver su pasaporte, por favor?','هل يمكنني رؤية جواز سفرك، من فضلك؟'],
['Of course. Is breakfast included?','Claro. ¿Está incluido el desayuno?','بالتأكيد. هل الإفطار مشمول؟'],
['Yes, we serve breakfast from seven to ten.','Sí, servimos el desayuno de siete a diez.','نعم، نقدّم الإفطار من السابعة إلى العاشرة.'],
['Could I have a quiet room?','¿Podría darme una habitación tranquila?','هل يمكن أن تعطيني غرفة هادئة؟'],
['Certainly. Check-out is at noon.','Por supuesto. La salida es al mediodía.','بالتأكيد. موعد مغادرة الغرفة عند الظهر.']]},
{category:'travel',level:'B1',ar:'حقيبة لم تصل',en:'The Missing Suitcase',es:'La maleta que no llegó',desc:'اشرح مشكلة أمتعتك وتابع طلب المساعدة.',lines:[
['My suitcase has not arrived on the belt.','Mi maleta no ha salido en la cinta.','لم تصل حقيبتي إلى سير الأمتعة.'],
['Could you describe it and show me your baggage receipt?','¿Podría describirla y mostrarme el resguardo del equipaje?','هل يمكنك وصفها وإظهار إيصال الأمتعة؟'],
['It is a blue suitcase with a yellow ribbon.','Es una maleta azul con una cinta amarilla.','إنها حقيبة زرقاء عليها شريط أصفر.'],
['Please fill in this form with your hotel address.','Rellene este formulario con la dirección de su hotel, por favor.','يرجى تعبئة هذا النموذج بعنوان فندقك.'],
['How can I check the status of my report?','¿Cómo puedo consultar el estado de mi reclamación?','كيف يمكنني متابعة حالة بلاغي؟'],
['You can use this reference number on our website.','Puede usar este número de referencia en nuestra página web.','يمكنك استخدام هذا الرقم المرجعي على موقعنا.']]},
{category:'daily',level:'A1',ar:'التعارف مع جار جديد',en:'A New Neighbor',es:'Un vecino nuevo',desc:'ابدأ حديثًا بسيطًا وتبادل التعارف.',lines:[
['Hello, my name is Sami.','Hola, me llamo Sami.','مرحبًا، اسمي سامي.'],
['Nice to meet you. I am Ana.','Mucho gusto. Soy Ana.','سررت بلقائك. أنا آنا.'],
['Do you live here?','¿Vives aquí?','هل تسكنين هنا؟'],
['Yes, I live on the second floor.','Sí, vivo en el segundo piso.','نعم، أسكن في الطابق الثاني.'],
['I am new in this building.','Soy nuevo en este edificio.','أنا جديد في هذا المبنى.'],
['Welcome to the neighborhood!','¡Bienvenido al barrio!','أهلًا بك في الحي!']]},
{category:'daily',level:'A2',ar:'طلب في المطعم',en:'Ordering Lunch',es:'Pedir el almuerzo',desc:'اطلب وجبتك واستفسر عن المكوّنات والحساب.',lines:[
['Could we have a table for two?','¿Podría darnos una mesa para dos?','هل يمكن أن تعطينا طاولة لشخصين؟'],
['Of course. Here is the menu.','Por supuesto. Aquí tiene el menú.','بالتأكيد. تفضّل قائمة الطعام.'],
['Does this dish contain cheese?','¿Este plato lleva queso?','هل يحتوي هذا الطبق على الجبن؟'],
['Yes, but we can prepare it without cheese.','Sí, pero podemos prepararlo sin queso.','نعم، لكن يمكننا إعداده دون جبن.'],
['I would like some water as well, please.','Quisiera también un poco de agua, por favor.','أود بعض الماء أيضًا، من فضلك.'],
['Could we have the bill?','¿Nos trae la cuenta, por favor?','هل يمكن أن تحضر لنا الحساب؟']]},
{category:'daily',level:'B1',ar:'تغيير الموعد',en:'Changing Our Plans',es:'Un cambio de planes',desc:'اعتذر عن موعد واقترح وقتًا يناسبكما.',lines:[
['I am sorry, but I need to change our plans for tomorrow.','Lo siento, pero necesito cambiar nuestros planes de mañana.','آسف، لكنني أحتاج إلى تغيير خططنا للغد.'],
['No problem. Has something come up?','No hay problema. ¿Ha surgido algo?','لا مشكلة. هل طرأ شيء؟'],
['I have to finish a task before the end of the day.','Tengo que terminar una tarea antes de que acabe el día.','عليّ إنهاء مهمة قبل نهاية اليوم.'],
['Would Saturday afternoon work for you instead?','¿Te vendría bien el sábado por la tarde?','هل يناسبك عصر السبت بدلًا من ذلك؟'],
['Yes, as long as we meet after four.','Sí, siempre que quedemos después de las cuatro.','نعم، بشرط أن نلتقي بعد الرابعة.'],
['Thanks for understanding. I will send you the location.','Gracias por entenderlo. Te enviaré la ubicación.','شكرًا لتفهّمك. سأرسل لك الموقع.']]},
{category:'engineering',level:'A1',ar:'اليوم الأول في الموقع',en:'The First Site Visit',es:'La primera visita a la obra',desc:'تعارف مهني ومفردات أساسية للموقع ومعدّات الوقاية.',lines:[
['Hello, I am the new engineer.','Hola, soy el nuevo ingeniero.','مرحبًا، أنا المهندس الجديد.'],
['Welcome. This is the site office.','Bienvenido. Esta es la oficina de la obra.','أهلًا بك. هذا مكتب الموقع.'],
['Where is the meeting room?','¿Dónde está la sala de reuniones?','أين غرفة الاجتماعات؟'],
['It is next to this office.','Está al lado de esta oficina.','إنها بجوار هذا المكتب.'],
['Do I need a helmet here?','¿Necesito un casco aquí?','هل أحتاج إلى خوذة هنا؟'],
['Please ask the safety officer.','Pregunte al responsable de seguridad, por favor.','يرجى سؤال مسؤول السلامة.']]},
{category:'engineering',level:'A2',ar:'مراجعة المخططات',en:'Reviewing the Drawings',es:'Revisar los planos',desc:'ناقش الأبعاد وآخر نسخة من المخطط مع الفريق.',lines:[
['Do you have the latest drawing?','¿Tienes el plano más reciente?','هل لديك أحدث مخطط؟'],
['Yes, the team sent it this morning.','Sí, el equipo lo envió esta mañana.','نعم، أرسله الفريق هذا الصباح.'],
['What are the dimensions of this room?','¿Cuáles son las dimensiones de esta sala?','ما أبعاد هذه الغرفة؟'],
['It is six meters long and four meters wide.','Tiene seis metros de largo y cuatro de ancho.','طولها ستة أمتار وعرضها أربعة أمتار.'],
['The door is in a different position on the old drawing.','La puerta está en otra posición en el plano antiguo.','الباب في موضع مختلف في المخطط القديم.'],
['Let us confirm the change with the design team.','Vamos a confirmar el cambio con el equipo de diseño.','لنتأكّد من التغيير مع فريق التصميم.']]},
{category:'engineering',level:'B1',ar:'اجتماع فحص المعدات',en:'The Equipment Review',es:'La revisión del equipo',desc:'اعرض ملاحظة فنية ونسّق الفحص والتقرير مع الفريق.',lines:[
['During the inspection, we noticed an unusual noise from the pump.','Durante la inspección, notamos un ruido inusual en la bomba.','أثناء الفحص، لاحظنا صوتًا غير معتاد من المضخة.'],
['Has the maintenance team received the report?','¿Ha recibido el informe el equipo de mantenimiento?','هل استلم فريق الصيانة التقرير؟'],
['Yes, they asked for the readings recorded yesterday.','Sí, han pedido las lecturas registradas ayer.','نعم، طلبوا القراءات المسجّلة بالأمس.'],
['We should confirm the cause before proposing a solution.','Deberíamos confirmar la causa antes de proponer una solución.','ينبغي أن نتأكّد من السبب قبل اقتراح حل.'],
['Who will coordinate the next inspection with the safety officer?','¿Quién coordinará la próxima inspección con el responsable de seguridad?','من سينسّق الفحص القادم مع مسؤول السلامة؟'],
['I will arrange the meeting and update the project manager.','Organizaré la reunión e informaré al director del proyecto.','سأنظّم الاجتماع وأطلع مدير المشروع على المستجدات.']]}
];
