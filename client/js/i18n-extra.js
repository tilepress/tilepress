Object.assign(I18N, {
  es: {
    tabDrop: 'Enviar', tabP2p: 'P2P vivo', tabOpen: 'Abrir', clear: 'Limpiar',
    kicker: 'ZERO-KNOWLEDGE · AUTOEXPIRABLE · 15 MB MÁX',
    heroTitle: 'Envíalo una vez. Sin rastro.', pickTimeCallout: 'Elegir tiempo',
    heroSub: 'Notas cifradas, capturas y clips cortos — la clave queda en el fragmento de la URL y nunca toca el servidor.',
    msgLabel: 'MENSAJE', msgHint: 'Markdown · pega capturas con Ctrl+V',
    msgPh: 'Escribe una nota cifrada o suelta archivos...',
    attach: 'Adjuntar archivo', attachHint: 'Imágenes, video y archivos · 15 MB máx',
    passLabel: 'CONTRASEÑA', passPh: 'Bloqueo extra opcional',
    expLabel: 'EXPIRA', ttl5: '5 min', ttl15: '15 min', ttl30: '30 min', ttl60: '1 hora', ttl180: '3 horas', ttl1440: '24 horas',
    policyLabel: 'POLÍTICA', burnLabel: 'Destruir al leer',
    localNote: 'Cifrado localmente antes de subir', offlineNote: 'Modo sin conexión',
    offlineBtn: 'Código offline', genOfflineBtn: 'Generar código →', createBtn: 'Crear enlace →',
    copyLink: 'Copiar enlace', qrBtn: 'QR', dlTxt: 'Descargar .txt', dlMedia: 'Descargar', revokeBtn: 'Destruir', revokedToast: 'Enlace destruido', revokeErr: 'No se pudo destruir', expiresIn: 'quedan {t}', expiredTag: 'Expirado',
    proofToggle: 'Ver qué recibió el servidor',
    p2pTitle: 'Suelta un archivo para envío P2P directo',
    p2pSub: 'Sin límite de tamaño. De dispositivo a dispositivo con WebRTC DTLS — nunca se almacena. Mantén la pestaña abierta.',
    p2pIdle: 'Listo', p2pSave: 'Guardar archivo', p2pDiskBtn: 'Guardar directo', p2pStop: 'Detener',
    openLabel: 'ENLACE, ID O CÓDIGO OFFLINE', openHint: 'Ctrl+V o suelta archivo',
    openPh: 'Pega https://tilepress.app/#… o un código ~…',
    readPassLabel: 'CONTRASEÑA REQUERIDA', readPassPh: 'Introduce la contraseña',
    chooseFile: 'Elegir archivo', tryDemo: 'Ver demo', openBtn: 'Descifrar',
    decryptedBadge: 'Descifrado localmente', badgeBurnRam: 'Descifrado · borrado de RAM', badgeOffline: 'Descifrado offline',
    copyText: 'Copiar texto', close: 'Cerrar',
    ctaNote: 'Descifrado totalmente en tu navegador.', sendBack: 'Enviar una nota →',
    t1Title: '01 / Claves en el #hash', t1Desc: 'Los fragmentos nunca se envían por HTTP.',
    t2Title: '02 / Notas efímeras en RAM', t2Desc: 'Omiten el disco y se eliminan al abrirlas.',
    t3Title: '03 / Sin cuentas ni cookies', t3Desc: 'Cero rastreo, cero localStorage. Abre y envía.',
    footerLeft: 'TILEPRESS // TRANSFERENCIA CIFRADA ZERO-KNOWLEDGE',
    quotaUsed: '{n} archivo(s) · {used} / 15 MB ({free} libre)',
    errTooLarge: 'Archivo demasiado grande ({free} disponible)', sendViaP2p: 'Enviar por P2P vivo →', errPayloadLimit: 'El tamaño supera el límite de 15 MB',
    errWriteEmpty: 'Escribe un mensaje o adjunta archivos primero',
    errWrongPass: 'Contraseña incorrecta', errInvalidCode: 'Enlace o código no válido',
    errMissingKey: 'Falta la clave del enlace', errInvalidKey: 'Clave no válida',
    errNotFound: 'No encontrado, expirado o ya destruido',
    errRateLimit: 'Demasiadas solicitudes — espera un minuto', errRamFull: 'Memoria ocupada — reintenta pronto',
    errConn: 'Error de conexión', errCreateLink: 'No se pudo crear el enlace',
    errCreateCode: 'No se pudo generar el código', errReadFile: 'No se pudo leer el archivo',
    hintExistingCode: 'Parece un código cifrado — cambia a Abrir para descifrarlo.',
    burnFetchedPass: 'Nota efímera recibida — introduce la contraseña.', passRequiredMsg: 'Contraseña requerida.',
    burnGuardMsg: 'Nota de lectura única lista — pulsa «Descifrar» para verla y destruirla.',
    outBurnRam: 'Lectura única (RAM)', outPassLocked: 'Con contraseña', outAutoKey: 'Clave en #hash',
    outOfflineCode: 'Código offline', outFiles: '{n} archivo(s)',
    toastLinkCopied: 'Enlace copiado', toastLinkReady: 'Enlace listo', toastCodeCopied: 'Código copiado',
    toastCopied: 'Copiado', toastCopyErr: 'Error al copiar', toastCleared: 'Limpiado', toastAttached: '{n} archivo(s) adjunto(s)',
    p2pDiskActive: 'Escribiendo directo en disco', p2pSavedDisk: '¡Guardado directo en disco!',
    p2pSending: 'Enviando directamente…', p2pDelivered: '¡Entregado directamente!', p2pDoneToast: 'Transferencia completa',
    p2pOnlineOnly: 'P2P requiere modo en línea', p2pCreating: 'Creando canal…',
    p2pWaiting: 'Esperando al receptor…', p2pCopied: 'Enlace P2P copiado', p2pStreaming: 'Conectado — enviando',
    p2pFirewallErr: 'El firewall bloqueó P2P directo — usa Enviar para ≤ 15 MB',
    p2pDisconnected: 'Par desconectado', p2pTransferErr: 'Error de transferencia',
    p2pPreparing: 'Conectado — preparando archivo…', p2pChannelErr: 'Error de canal',
    p2pPeerJoined: 'Receptor unido — conectando…', p2pPeerClosed: 'El receptor cerró la conexión',
    p2pStartErr: 'No se pudo iniciar P2P', p2pConnecting: 'Conectando al emisor…',
    p2pJoining: 'Uniéndose al canal…', p2pReceiving: 'Recibiendo directamente…',
    p2pReadySave: '¡Recibido — listo para guardar!', p2pRoomNotFound: 'Sala no encontrada o expirada',
    p2pStoppedToast: 'Sesión P2P cerrada'
  },
  fr: {
    tabDrop: 'Déposer', tabP2p: 'P2P direct', tabOpen: 'Ouvrir', clear: 'Effacer',
    kicker: 'ZERO-KNOWLEDGE · EXPIRATION AUTO · 15 MO',
    heroTitle: 'Envoyez une fois. Sans trace.', pickTimeCallout: 'Choisir la durée',
    heroSub: 'Notes chiffrées, captures et courtes vidéos — la clé reste dans le fragment d’URL et ne touche jamais le serveur.',
    msgLabel: 'MESSAGE', msgHint: 'Markdown · collez des captures avec Ctrl+V',
    msgPh: 'Écrivez une note chiffrée ou déposez des fichiers...',
    attach: 'Joindre un fichier', attachHint: 'Images, vidéos & fichiers · 15 Mo max',
    passLabel: 'MOT DE PASSE', passPh: 'Verrou supplémentaire optionnel',
    expLabel: 'EXPIRE', ttl5: '5 min', ttl15: '15 min', ttl30: '30 min', ttl60: '1 heure', ttl180: '3 heures', ttl1440: '24 heures',
    policyLabel: 'RÈGLE', burnLabel: 'Détruire à la lecture',
    localNote: 'Chiffré localement avant envoi', offlineNote: 'Mode hors ligne',
    offlineBtn: 'Code hors ligne', genOfflineBtn: 'Générer le code →', createBtn: 'Créer le lien →',
    copyLink: 'Copier le lien', qrBtn: 'QR', dlTxt: 'Télécharger .txt', dlMedia: 'Télécharger', revokeBtn: 'Détruire', revokedToast: 'Lien détruit', revokeErr: 'Impossible de détruire', expiresIn: '{t} rest.', expiredTag: 'Expiré',
    proofToggle: 'Voir ce que reçoit le serveur',
    p2pTitle: 'Déposez un fichier en transfert P2P direct',
    p2pSub: 'Sans limite de taille. Directement via WebRTC DTLS — jamais stocké en ligne. Gardez cet onglet ouvert.',
    p2pIdle: 'Prêt', p2pSave: 'Enregistrer', p2pDiskBtn: 'Écrire sur disque', p2pStop: 'Arrêter',
    openLabel: 'LIEN, ID OU CODE HORS LIGNE', openHint: 'Ctrl+V ou déposez un fichier',
    openPh: 'Collez https://tilepress.app/#… ou un code ~…',
    readPassLabel: 'MOT DE PASSE REQUIS', readPassPh: 'Entrez le mot de passe',
    chooseFile: 'Choisir un fichier', tryDemo: 'Tester la démo', openBtn: 'Déchiffrer',
    decryptedBadge: 'Déchiffré localement', badgeBurnRam: 'Déchiffré · effacé de la RAM', badgeOffline: 'Déchiffré hors ligne',
    copyText: 'Copier le texte', close: 'Fermer',
    ctaNote: 'Déchiffré entièrement dans votre navigateur.', sendBack: 'Envoyer une note →',
    t1Title: '01 / Clés dans le #hash', t1Desc: 'Les fragments ne transitent jamais par HTTP.',
    t2Title: '02 / Lecture unique en RAM', t2Desc: 'Aucune écriture disque, supprimé à la lecture.',
    t3Title: '03 / Sans compte ni cookie', t3Desc: 'Zéro suivi, zéro localStorage.',
    footerLeft: 'TILEPRESS // TRANSFERT CHIFFRÉ ZERO-KNOWLEDGE',
    quotaUsed: '{n} fichier(s) · {used} / 15 Mo ({free} libre)',
    errTooLarge: 'Fichier trop lourd ({free} restant)', sendViaP2p: 'Envoyer en P2P direct →', errPayloadLimit: 'La taille dépasse la limite de 15 Mo',
    errWriteEmpty: 'Écrivez un message ou joignez un média',
    errWrongPass: 'Mot de passe incorrect', errInvalidCode: 'Lien ou code invalide',
    errMissingKey: 'Clé manquante dans le lien', errInvalidKey: 'Clé invalide',
    errNotFound: 'Introuvable, expiré ou déjà détruit',
    errRateLimit: 'Trop de requêtes — patientez une minute', errRamFull: 'Mémoire saturée — réessayez bientôt',
    errConn: 'Erreur de connexion', errCreateLink: 'Impossible de créer le lien',
    errCreateCode: 'Impossible de générer le code', errReadFile: 'Lecture du fichier impossible',
    hintExistingCode: 'Code détecté — passez sur Ouvrir pour le déchiffrer.',
    burnFetchedPass: 'Note unique récupérée — entrez le mot de passe.', passRequiredMsg: 'Mot de passe requis.',
    burnGuardMsg: 'Note à lecture unique prête — cliquez sur « Déchiffrer » pour l’ouvrir et la détruire.',
    outBurnRam: 'Lecture unique (RAM)', outPassLocked: 'Protégé par mot de passe', outAutoKey: 'Clé dans #hash',
    outOfflineCode: 'Code hors ligne', outFiles: '{n} fichier(s)',
    toastLinkCopied: 'Lien copié', toastLinkReady: 'Lien prêt', toastCodeCopied: 'Code copié',
    toastCopied: 'Copié', toastCopyErr: 'Échec de copie', toastCleared: 'Effacé', toastAttached: '{n} fichier(s) joint(s)',
    p2pDiskActive: 'Écriture directe sur disque', p2pSavedDisk: 'Enregistré sur le disque !',
    p2pSending: 'Envoi direct…', p2pDelivered: 'Transféré directement !', p2pDoneToast: 'Transfert terminé',
    p2pOnlineOnly: 'Le P2P nécessite une connexion', p2pCreating: 'Création du canal…',
    p2pWaiting: 'En attente du destinataire…', p2pCopied: 'Lien P2P copié', p2pStreaming: 'Connecté — transfert',
    p2pFirewallErr: 'Pare-feu bloquant le P2P direct — utilisez Déposer (≤ 15 Mo)',
    p2pDisconnected: 'Pair déconnecté', p2pTransferErr: 'Échec du transfert',
    p2pPreparing: 'Connecté — préparation…', p2pChannelErr: 'Erreur de canal',
    p2pPeerJoined: 'Destinataire joint — connexion…', p2pPeerClosed: 'Connexion fermée par le pair',
    p2pStartErr: 'Impossible de lancer le P2P', p2pConnecting: 'Connexion à l’émetteur…',
    p2pJoining: 'Connexion au canal…', p2pReceiving: 'Réception directe…',
    p2pReadySave: 'Reçu — prêt à enregistrer !', p2pRoomNotFound: 'Salon introuvable ou expiré',
    p2pStoppedToast: 'Session P2P fermée'
  },
  pt: {
    tabDrop: 'Enviar', tabP2p: 'P2P ao vivo', tabOpen: 'Abrir', clear: 'Limpar',
    kicker: 'ZERO-KNOWLEDGE · AUTOEXPIRA · 15 MB MÁX',
    heroTitle: 'Envie uma vez. Sem rastros.', pickTimeCallout: 'Escolher tempo',
    heroSub: 'Notas criptografadas, capturas e vídeos curtos — a chave fica no fragmento da URL e nunca chega ao servidor.',
    msgLabel: 'MENSAGEM', msgHint: 'Markdown · cole capturas com Ctrl+V',
    msgPh: 'Escreva uma nota criptografada ou solte arquivos...',
    attach: 'Anexar arquivo', attachHint: 'Imagens, vídeo e arquivos · 15 MB máx',
    passLabel: 'SENHA', passPh: 'Trava extra opcional',
    expLabel: 'EXPIRA', ttl5: '5 min', ttl15: '15 min', ttl30: '30 min', ttl60: '1 hora', ttl180: '3 horas', ttl1440: '24 horas',
    policyLabel: 'POLÍTICA', burnLabel: 'Apagar ao ler',
    localNote: 'Criptografado localmente antes do envio', offlineNote: 'Modo offline',
    offlineBtn: 'Código offline', genOfflineBtn: 'Gerar código →', createBtn: 'Criar link →',
    copyLink: 'Copiar link', qrBtn: 'QR', dlTxt: 'Baixar .txt', dlMedia: 'Baixar', revokeBtn: 'Destruir', revokedToast: 'Link destruído', revokeErr: 'Falha ao destruir', expiresIn: 'restam {t}', expiredTag: 'Expirado',
    proofToggle: 'Ver o que o servidor recebeu',
    p2pTitle: 'Solte um arquivo para P2P direto',
    p2pSub: 'Sem limite de tamanho. Via WebRTC DTLS — nunca armazenado online. Mantenha esta aba aberta.',
    p2pIdle: 'Pronto', p2pSave: 'Salvar arquivo', p2pDiskBtn: 'Gravar no disco', p2pStop: 'Parar',
    openLabel: 'LINK, ID OU CÓDIGO OFFLINE', openHint: 'Ctrl+V ou solte arquivo',
    openPh: 'Cole https://tilepress.app/#… ou um código ~…',
    readPassLabel: 'SENHA NECESSÁRIA', readPassPh: 'Digite a senha',
    chooseFile: 'Escolher arquivo', tryDemo: 'Ver demo', openBtn: 'Descriptografar',
    decryptedBadge: 'Descriptografado localmente', badgeBurnRam: 'Descriptografado · apagado da RAM', badgeOffline: 'Descriptografado offline',
    copyText: 'Copiar texto', close: 'Fechar',
    ctaNote: 'Descriptografado totalmente no navegador.', sendBack: 'Enviar uma nota →',
    t1Title: '01 / Chaves no #hash', t1Desc: 'Fragmentos nunca trafegam por HTTP.',
    t2Title: '02 / Notas efêmeras em RAM', t2Desc: 'Não tocam o disco e somem ao abrir.',
    t3Title: '03 / Sem contas ou cookies', t3Desc: 'Zero rastreamento, zero localStorage.',
    footerLeft: 'TILEPRESS // TRANSFERÊNCIA ZERO-KNOWLEDGE',
    quotaUsed: '{n} arquivo(s) · {used} / 15 MB ({free} livre)',
    errTooLarge: 'Arquivo muito grande ({free} restante)', sendViaP2p: 'Enviar via P2P ao vivo →', errPayloadLimit: 'O total excede o limite de 15 MB',
    errWriteEmpty: 'Escreva uma mensagem ou anexe mídia primeiro',
    errWrongPass: 'Senha incorreta', errInvalidCode: 'Link ou código inválido',
    errMissingKey: 'Chave ausente no link', errInvalidKey: 'Chave inválida',
    errNotFound: 'Não encontrado, expirado ou já apagado',
    errRateLimit: 'Muitas requisições — aguarde um minuto', errRamFull: 'Memória ocupada — tente novamente',
    errConn: 'Erro de conexão', errCreateLink: 'Não foi possível criar o link',
    errCreateCode: 'Não foi possível gerar o código', errReadFile: 'Erro ao ler arquivo',
    hintExistingCode: 'Parece um código existente — mude para Abrir para descriptografar.',
    burnFetchedPass: 'Nota única recebida — digite a senha.', passRequiredMsg: 'Senha necessária.',
    burnGuardMsg: 'Nota de leitura única pronta — clique em "Descriptografar" para abrir e apagar.',
    outBurnRam: 'Leitura única (RAM)', outPassLocked: 'Protegido por senha', outAutoKey: 'Chave no #hash',
    outOfflineCode: 'Código offline', outFiles: '{n} arquivo(s)',
    toastLinkCopied: 'Link copiado', toastLinkReady: 'Link pronto', toastCodeCopied: 'Código copiado',
    toastCopied: 'Copiado', toastCopyErr: 'Falha ao copiar', toastCleared: 'Limpo', toastAttached: '{n} arquivo(s) anexado(s)',
    p2pDiskActive: 'Gravando direto no disco', p2pSavedDisk: 'Salvo direto no disco!',
    p2pSending: 'Enviando diretamente…', p2pDelivered: 'Entregue diretamente!', p2pDoneToast: 'Transferência concluída',
    p2pOnlineOnly: 'P2P requer modo online', p2pCreating: 'Criando canal…',
    p2pWaiting: 'Aguardando destinatário…', p2pCopied: 'Link P2P copiado', p2pStreaming: 'Conectado — enviando',
    p2pFirewallErr: 'Firewall bloqueou P2P direto — use Enviar para ≤ 15 MB',
    p2pDisconnected: 'Par desconectado', p2pTransferErr: 'Falha na transferência',
    p2pPreparing: 'Conectado — preparando arquivo…', p2pChannelErr: 'Erro de canal',
    p2pPeerJoined: 'Destinatário entrou — conectando…', p2pPeerClosed: 'Destinatário fechou a conexão',
    p2pStartErr: 'Não foi possível iniciar P2P', p2pConnecting: 'Conectando ao remetente…',
    p2pJoining: 'Entrando no canal…', p2pReceiving: 'Recebendo diretamente…',
    p2pReadySave: 'Recebido — pronto para salvar!', p2pRoomNotFound: 'Sala não encontrada ou expirada',
    p2pStoppedToast: 'Sessão P2P encerrada'
  },
  ru: {
    tabDrop: 'Отправить', tabP2p: 'Live P2P', tabOpen: 'Открыть', clear: 'Очистить',
    kicker: 'ZERO-KNOWLEDGE · АВТОУДАЛЕНИЕ · 15 МБ',
    heroTitle: 'Отправь раз. Без следов.', pickTimeCallout: 'Выбрать срок',
    heroSub: 'Зашифрованные заметки, скриншоты и короткие видео — ключ остаётся в #фрагменте ссылки и не попадает на сервер.',
    msgLabel: 'СООБЩЕНИЕ', msgHint: 'Markdown · скриншоты через Ctrl+V',
    msgPh: 'Напишите заметку или перетащите файлы...',
    attach: 'Прикрепить файл', attachHint: 'Фото, видео и файлы · до 15 МБ',
    passLabel: 'ПАРОЛЬ', passPh: 'Доп. защита (необязательно)',
    expLabel: 'СРОК', ttl5: '5 мин', ttl15: '15 мин', ttl30: '30 мин', ttl60: '1 час', ttl180: '3 часа', ttl1440: '24 часа',
    policyLabel: 'ПРАВИЛО', burnLabel: 'Удалить после чтения',
    localNote: 'Шифруется локально в браузере', offlineNote: 'Офлайн-режим',
    offlineBtn: 'Офлайн-код', genOfflineBtn: 'Создать код →', createBtn: 'Создать ссылку →',
    copyLink: 'Копировать', qrBtn: 'QR', dlTxt: 'Скачать .txt', dlMedia: 'Скачать', revokeBtn: 'Удалить', revokedToast: 'Ссылка удалена', revokeErr: 'Не удалось удалить', expiresIn: 'осталось {t}', expiredTag: 'Истекло',
    proofToggle: 'Что получил сервер?',
    p2pTitle: 'Перетащите файл для прямой P2P-передачи',
    p2pSub: 'Без лимита размера. Напрямую через WebRTC DTLS — ничего не хранится на сервере. Не закрывайте вкладку.',
    p2pIdle: 'Готово', p2pSave: 'Сохранить', p2pDiskBtn: 'Запись на диск', p2pStop: 'Стоп',
    openLabel: 'ССЫЛКА, ID ИЛИ ОФЛАЙН-КОД', openHint: 'Ctrl+V или файл',
    openPh: 'Вставьте https://tilepress.app/#… или код ~…',
    readPassLabel: 'НУЖЕН ПАРОЛЬ', readPassPh: 'Введите пароль',
    chooseFile: 'Выбрать файл', tryDemo: 'Демо', openBtn: 'Расшифровать',
    decryptedBadge: 'Расшифровано локально', badgeBurnRam: 'Расшифровано · удалено из RAM', badgeOffline: 'Расшифровано офлайн',
    copyText: 'Копировать текст', close: 'Закрыть',
    ctaNote: 'Расшифровано полностью в вашем браузере.', sendBack: 'Отправить заметку →',
    t1Title: '01 / Ключ в #hash', t1Desc: 'Фрагмент URL никогда не отправляется по HTTP.',
    t2Title: '02 / Одноразовые заметки в RAM', t2Desc: 'Не пишутся на диск и исчезают при открытии.',
    t3Title: '03 / Без аккаунтов и cookie', t3Desc: 'Ноль трекинга и localStorage.',
    footerLeft: 'TILEPRESS // ЗАШИФРОВАННАЯ ПЕРЕДАЧА',
    quotaUsed: '{n} файл(ов) · {used} / 15 МБ ({free} свободно)',
    errTooLarge: 'Файл слишком большой (осталось {free})', sendViaP2p: 'Отправить через Live P2P →', errPayloadLimit: 'Размер превышает лимит 15 МБ',
    errWriteEmpty: 'Сначала напишите сообщение или прикрепите файл',
    errWrongPass: 'Неверный пароль', errInvalidCode: 'Неверная ссылка или код',
    errMissingKey: 'В ссылке отсутствует ключ', errInvalidKey: 'Неверный ключ ссылки',
    errNotFound: 'Не найдено, истекло или уже удалено',
    errRateLimit: 'Слишком много запросов — подождите минуту', errRamFull: 'Память переполнена — повторите позже',
    errConn: 'Ошибка соединения', errCreateLink: 'Не удалось создать ссылку',
    errCreateCode: 'Не удалось создать код', errReadFile: 'Не удалось прочитать файл',
    hintExistingCode: 'Похоже на шифр-код — откройте вкладку «Открыть».',
    burnFetchedPass: 'Одноразовая заметка получена — введите пароль.', passRequiredMsg: 'Требуется пароль.',
    burnGuardMsg: 'Одноразовая заметка готова — нажмите «Расшифровать», чтобы открыть и удалить её.',
    outBurnRam: 'Одноразовая (RAM)', outPassLocked: 'Защищено паролем', outAutoKey: 'Ключ в #hash',
    outOfflineCode: 'Офлайн-код', outFiles: '{n} файл(ов)',
    toastLinkCopied: 'Ссылка скопирована', toastLinkReady: 'Ссылка готова', toastCodeCopied: 'Код скопирован',
    toastCopied: 'Скопировано', toastCopyErr: 'Ошибка копирования', toastCleared: 'Очищено', toastAttached: 'Прикреплено: {n}',
    p2pDiskActive: 'Прямая запись на диск', p2pSavedDisk: 'Сохранено прямо на диск!',
    p2pSending: 'Прямая отправка…', p2pDelivered: 'Доставлено напрямую!', p2pDoneToast: 'Передача завершена',
    p2pOnlineOnly: 'Live P2P требует онлайн-режима', p2pCreating: 'Создание канала…',
    p2pWaiting: 'Ожидание получателя…', p2pCopied: 'P2P-ссылка скопирована', p2pStreaming: 'Подключено — передача',
    p2pFirewallErr: 'Сеть блокирует прямой P2P — для ≤ 15 МБ используйте «Отправить»',
    p2pDisconnected: 'Пир отключился', p2pTransferErr: 'Ошибка передачи',
    p2pPreparing: 'Подключено — подготовка…', p2pChannelErr: 'Ошибка канала',
    p2pPeerJoined: 'Получатель подключился…', p2pPeerClosed: 'Получатель закрыл соединение',
    p2pStartErr: 'Не удалось запустить P2P', p2pConnecting: 'Подключение к отправителю…',
    p2pJoining: 'Вход в канал…', p2pReceiving: 'Прямой приём…',
    p2pReadySave: 'Получено — готово к сохранению!', p2pRoomNotFound: 'Комната не найдена или истекла',
    p2pStoppedToast: 'P2P-сессия закрыта'
  }
});

let currentLang = 'en';

function tr(key, vars = {}) {
  const dict = I18N[currentLang] || I18N.en;
  let str = dict[key] ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.split(`{${k}}`).join(String(v));
  }
  return str;
}

function detectLanguage() {
  const langs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];
  for (const l of langs) {
    const code = String(l).slice(0, 2).toLowerCase();
    if (I18N[code]) return code;
  }
  return 'en';
}

function getStampData(lang, ttlMinutes) {
  const m = String(ttlMinutes);
  const ringMap = {
    en: 'MAX 24 HOURS • LEAVE NO TRACE • BURN ON READ • ',
    tr: 'MAX 24 SAAT • İZ BIRAKMA • TEK OKUMA • ',
    de: 'MAX 24 STD • KEINE SPUREN • EINMAL LESEN • ',
    es: 'MÁX 24 HORAS • SIN RASTRO • UN USO • ',
    fr: 'MAX 24 HEURES • SANS TRACE • LECTURE UNIQUE • ',
    pt: 'MÁX 24 HORAS • SEM RASTROS • UM USO • ',
    ru: 'МАКС 24 ЧАСА • БЕЗ СЛЕДОВ • ОДНО ЧТЕНИЕ • '
  };
  const hintMap = {
    en: 'Pick time ↻', tr: 'Süre seç ↻', de: 'Zeit wählen ↻',
    es: 'Elegir plazo ↻', fr: 'Choisir durée ↻', pt: 'Escolher prazo ↻', ru: 'Выбрать срок ↻'
  };
  const parts = {
    en: { '5': ['5', 'MIN'], '15': ['15', 'MIN'], '30': ['30', 'MIN'], '60': ['1', 'HOUR'], '180': ['3', 'HOURS'], '1440': ['24', 'HOURS'] },
    tr: { '5': ['5', 'DK'], '15': ['15', 'DK'], '30': ['30', 'DK'], '60': ['1', 'SAAT'], '180': ['3', 'SAAT'], '1440': ['24', 'SAAT'] },
    de: { '5': ['5', 'MIN'], '15': ['15', 'MIN'], '30': ['30', 'MIN'], '60': ['1', 'STD'], '180': ['3', 'STD'], '1440': ['24', 'STD'] },
    es: { '5': ['5', 'MIN'], '15': ['15', 'MIN'], '30': ['30', 'MIN'], '60': ['1', 'HORA'], '180': ['3', 'HORAS'], '1440': ['24', 'HORAS'] },
    fr: { '5': ['5', 'MIN'], '15': ['15', 'MIN'], '30': ['30', 'MIN'], '60': ['1', 'HEURE'], '180': ['3', 'H'], '1440': ['24', 'H'] },
    pt: { '5': ['5', 'MIN'], '15': ['15', 'MIN'], '30': ['30', 'MIN'], '60': ['1', 'HORA'], '180': ['3', 'HORAS'], '1440': ['24', 'HORAS'] },
    ru: { '5': ['5', 'МИН'], '15': ['15', 'МИН'], '30': ['30', 'МИН'], '60': ['1', 'ЧАС'], '180': ['3', 'ЧАСА'], '1440': ['24', 'ЧАСА'] }
  }[lang] || { '5': ['5', 'MIN'], '15': ['15', 'MIN'], '30': ['30', 'MIN'], '60': ['1', 'HOUR'], '180': ['3', 'HOURS'], '1440': ['24', 'HOURS'] };
  const [num, unit] = parts[m] || parts['1440'];
  return { ring: ringMap[lang] || ringMap.en, num, unit, hint: hintMap[lang] || hintMap.en };
}

function applyLanguage(code) {
  const lang = I18N[code] ? code : 'en';
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const k = node.getAttribute('data-i18n');
    if (dict[k] !== undefined) node.textContent = isApple ? dict[k].replace(/Ctrl\+V/g, '⌘V') : dict[k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((node) => {
    const k = node.getAttribute('data-i18n-ph');
    if (dict[k] !== undefined) node.setAttribute('placeholder', dict[k]);
  });
  return lang;
}
