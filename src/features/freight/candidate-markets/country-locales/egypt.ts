import type { CountryFreightLocales } from './types';

export const egyptLocales: CountryFreightLocales = {
 zh: {
  title: '中国到埃及海运｜拼箱报价、开罗配送与 ACID',
  intro: '比较中国到亚历山大港或代盖赫莱港的海运拼箱报价，以及清关放货后配送到开罗的费用。发货前由进口方确认 Nafeza 中的 ACID 和单证分工。',
  places: ['亚历山大港','代盖赫莱港','开罗'],
  routes: [
   ['港口或拆箱仓自提','询问实际放货码头或拆箱仓、当地操作费、放货费和仓储费分别由谁支付。'],
   ['开罗仓库交付','提供完整收货地址、收货时段和卸货条件。放货后的卡车配送应单列报价。'],
  ],
  costs: [
   ['中国端集货','核对工厂提货、自送入仓、多供应商集货、起运操作和出口文件费用。'],
   ['海运拼箱','提供包装后的件数、外尺寸与总毛重，逐项确认计费体积或重量、最低收费和目的地拆箱仓。'],
   ['埃及到货费用','把拆箱、放货、仓储与清关、税费、送货分开。确认仓储起算时间和收货人承担的项目。'],
  ],
  documents: [
   ['进口商或报关行','确认谁在 Nafeza 申请 ACID，并提前交接进口方和货物资料。'],
   ['供应商或出口方','发票、装箱单与实物箱唛逐一核对，约定上传文件的人及审核职责。'],
   ['拼箱提单','确认主、分提单如何关联，签发前核对提单草稿上的 ACID 和双方识别信息。'],
  ],
 },
 es: {
  title: 'Flete marítimo de China a Egipto | LCL, El Cairo y ACID',
  intro: 'Compare el flete consolidado de China a Alejandría o El Dekheila y la entrega posterior en El Cairo. Acuerde con el importador el ACID en Nafeza y quién prepara los documentos antes de cargar.',
  places: ['Alejandría','El Dekheila','El Cairo'],
  routes: [
   ['Retiro en la terminal o bodega de desconsolidación','Confirme dónde se liberan los bultos y quién paga la manipulación, la liberación y el almacenaje.'],
   ['Entrega en una bodega de El Cairo','Envíe dirección completa, horario de recepción y condiciones de descarga. Cotice el camión como tramo posterior a la liberación.'],
  ],
  costs: [
   ['Recogida y consolidación en China','Separe recogida al proveedor, recepción en bodega, manipulación y documentos de exportación.'],
   ['Flete marítimo LCL','Indique bultos, medidas exteriores y peso bruto embalado. Pida la base de cobro, el mínimo y la bodega de destino.'],
   ['Cargos en Egipto','Compare desconsolidación, liberación y almacenaje por separado del despacho, los impuestos y el reparto. Confirme cuándo empieza el almacenaje.'],
  ],
  documents: [
   ['Importador o agente aduanal','Acuerde quién solicita el ACID en Nafeza y comparta con antelación los datos de la operación.'],
   ['Proveedor o exportador','Coteje factura, lista de empaque y etiquetas. Defina quién carga y revisa los documentos.'],
   ['Conocimiento de embarque','En LCL, compruebe la vinculación entre el conocimiento principal y el hijo y revise ACID e identificadores en el borrador.'],
  ],
 },
 fr: {
  title: 'Fret maritime de Chine vers l’Égypte | LCL, Le Caire et ACID',
  intro: 'Comparez le groupage de Chine vers Alexandrie ou El Dekheila et le camionnage après mainlevée vers Le Caire. Convenez avec l’importateur du numéro ACID dans Nafeza et des pièces avant chargement.',
  places: ['Alexandrie','El Dekheila','Le Caire'],
  routes: [
   ['Retrait au terminal ou au dépôt de dégroupage','Identifiez le lieu de remise, les frais de manutention et de mainlevée, et la partie qui les règle.'],
   ['Livraison dans un entrepôt au Caire','Précisez l’adresse, les heures de réception et les moyens de déchargement. Chiffrez le camion séparément après mainlevée.'],
  ],
  costs: [
   ['Collecte et groupage en Chine','Comparez enlèvement, réception au dépôt, manutention et pièces d’exportation.'],
   ['Fret de groupage LCL','Donnez le nombre de colis, les dimensions extérieures et le poids brut emballé. Demandez l’unité taxable, le minimum et le dépôt à destination.'],
   ['Frais à l’arrivée','Isolez dégroupage, remise et stockage, puis dédouanement, droits et camionnage. Vérifiez la date de début du stockage.'],
  ],
  documents: [
   ['Importateur ou déclarant','Désignez la personne qui demande l’ACID dans Nafeza et transmettez les données de la cargaison avant chargement.'],
   ['Fournisseur ou exportateur','Rapprochez facture, liste de colisage et marquage. Convenez de qui dépose les pièces et vérifie les parties.'],
   ['Connaissement de groupage','Vérifiez les références du connaissement maître et du connaissement maison, ainsi que l’ACID sur le projet.'],
  ],
 },
 ru: {
  title: 'Морские перевозки из Китая в Египет | LCL, Каир и ACID',
  intro: 'Сравните расчёт сборной морской отправки из Китая в Александрию или Эль-Дехейлу с доставкой в Каир после выпуска. До погрузки согласуйте с импортёром номер ACID в Nafeza и комплект документов.',
  places: ['Александрия','Эль-Дехейла','Каир'],
  routes: [
   ['Самовывоз с терминала или склада расконсолидации','Уточните место выдачи, расходы на обработку и выпуск, а также кто их оплачивает.'],
   ['Доставка до склада в Каире','Укажите точный адрес, часы приёмки и условия разгрузки. Автоплечо после выпуска рассчитайте отдельно.'],
  ],
  costs: [
   ['Забор и сборка груза в Китае','Разделите забор у поставщиков, приёмку на складе, обработку и экспортные документы.'],
   ['Морской фрахт LCL','Сообщите число мест, внешние размеры и вес брутто. Проверьте тарифную единицу, минимальный платёж и склад прибытия.'],
   ['Сборы в Египте','Отдельно проверьте расконсолидацию, выдачу и хранение, оформление, пошлины и автомобильную доставку. Уточните начало платного хранения.'],
  ],
  documents: [
   ['Египетский импортёр или брокер','Согласуйте, кто запрашивает ACID в Nafeza, и заранее передайте данные отправки.'],
   ['Китайский поставщик или экспортёр','Сверьте инвойс, упаковочный лист и маркировку мест. Определите, кто загружает и проверяет документы.'],
   ['Коносамент сборного груза','Уточните увязку мастер- и хаус-коносаментов. Проверьте ACID и реквизиты сторон в проекте коносамента.'],
  ],
 },
 pt: {
  title: 'Frete marítimo da China para o Egito | LCL, Cairo e ACID',
  intro: 'Compare o frete consolidado da China para Alexandria ou El Dekheila com a entrega no Cairo após a liberação. Antes do embarque, defina com o importador o ACID no Nafeza e a responsabilidade pelos documentos.',
  places: ['Alexandria','El Dekheila','Cairo'],
  routes: [
   ['Retirada no terminal ou armazém de desconsolidação','Confirme o local de entrega, as taxas de movimentação e liberação e quem paga cada valor.'],
   ['Entrega em armazém no Cairo','Informe endereço completo, horário de recebimento e condições de descarga. Cote o trecho rodoviário após a liberação separadamente.'],
  ],
  costs: [
   ['Coleta e consolidação na China','Separe coleta nos fornecedores, recebimento no depósito, movimentação e documentação de exportação.'],
   ['Frete marítimo LCL','Forneça volumes, dimensões externas e peso bruto embalado. Confirme a unidade tarifária, o mínimo e o armazém de destino.'],
   ['Despesas no Egito','Separe desconsolidação, liberação e armazenagem do desembaraço, dos tributos e da entrega. Confira quando começa a armazenagem.'],
  ],
  documents: [
   ['Importador ou despachante','Combine quem solicita o ACID no Nafeza e envie os dados da carga com antecedência.'],
   ['Fornecedor ou exportador','Confira fatura, lista de embalagem e etiquetas. Defina quem transmite e revisa os documentos.'],
   ['Conhecimento de embarque','Confira como os conhecimentos master e house se vinculam, o ACID e os dados das partes na minuta.'],
  ],
 },
 tr: {
  title: 'Çin’den Mısır’a deniz taşımacılığı | LCL, Kahire ve ACID',
  intro: 'Çin’den İskenderiye veya El Dekheila’ya parsiyel navlunu ve yük serbest kaldıktan sonra Kahire teslimini ayrı ayrı karşılaştırın. Yükleme öncesinde ithalatçıyla Nafeza’daki ACID numarasını ve belge akışını netleştirin.',
  places: ['İskenderiye','El Dekheila','Kahire'],
  routes: [
   ['Terminalden veya ayrıştırma deposundan teslim alma','Yükün nerede teslim edileceğini, elleçleme ve teslim masraflarını kimin ödeyeceğini teyit edin.'],
   ['Kahire’de depoya teslim','Tam adresi, kabul saatini ve boşaltma koşullarını iletin. Serbest bırakma sonrası kara taşımasını ayrı fiyatlandırın.'],
  ],
  costs: [
   ['Çin’de alım ve konsolidasyon','Tedarikçiden alımı, depo kabulünü, elleçlemeyi ve ihracat belgelerini ayrı kalemlerde karşılaştırın.'],
   ['LCL deniz navlunu','Paket sayısı, dış ölçüler ve brüt ağırlığı bildirin. Fiyatlandırma birimini, asgari tutarı ve varış deposunu netleştirin.'],
   ['Mısır’daki masraflar','Ayrıştırma, teslim ve depolamayı gümrükleme, vergiler ve son teslimattan ayırın. Ücretli depolamanın başlangıcını sorun.'],
  ],
  documents: [
   ['İthalatçı veya müşavir','Nafeza üzerinden ACID talebini kimin yapacağını belirleyin ve gönderi bilgilerini erken iletin.'],
   ['Tedarikçi veya ihracatçı','Fatura, çeki listesi ve koli işaretlerini eşleştirin. Belgeleri kimin yükleyip kontrol edeceğini belirleyin.'],
   ['Konsolide yük konşimentosu','Ana ve ara konşimento referanslarının bağlantısını, taslaktaki ACID’yi ve taraf bilgilerini doğrulayın.'],
  ],
 },
};
