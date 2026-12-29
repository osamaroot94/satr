wordLists.travel={id:'travel',name:'السفر',words:`airport|aeropuerto|مطار
flight|vuelo|رحلة جوية
ticket|billete|تذكرة
passport|pasaporte|جواز سفر
gate|puerta|بوابة
luggage|equipaje|أمتعة
suitcase|maleta|حقيبة سفر
hotel|hotel|فندق
reservation|reserva|حجز
room|habitación|غرفة
breakfast|desayuno|إفطار
journey|viaje|رحلة
train|tren|قطار
station|estación|محطة
seat|asiento|مقعد
map|mapa|خريطة
address|dirección|عنوان
arrival|llegada|وصول
departure|salida|مغادرة
guide|guía|مرشد`.split('\n').map((row,i)=>{const [en,es,ar]=row.split('|');return {id:'travel-'+i,en,es,ar}})};
