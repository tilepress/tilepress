Object.assign(I18N, {
  es: {
    pageTitle: 'TilePress — Envíalo una vez. Sin rastro.',
    tabDrop: 'Enviar', tabP2p: 'Envío en vivo', tabOpen: 'Abrir enlace', clear: 'Limpiar',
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
    offlineBtn: 'Código offline', offlineSub: 'Para compartir sin internet', genOfflineBtn: 'Generar código →', createBtn: 'Crear enlace →',
    copyLink: 'Copiar enlace', qrBtn: 'QR', dlTxt: 'Descargar .txt', dlMedia: 'Descargar', revokeBtn: 'Eliminar enlace', revokeConfirm: '¿Confirmar?', burnSelfWarn: 'Enlace único: no lo abras tú — envíalo directo al destinatario.', revokedToast: 'Enlace eliminado', revokeErr: 'No se pudo eliminar', expiresIn: 'quedan {t}', expiredTag: 'Expirado',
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
    t1Title: '01 / Clave solo en el enlace', t1Desc: 'La clave nunca se envía al servidor.',
    t2Title: '02 / Se borra al abrirlo', t2Desc: 'Las notas únicas desaparecen al leerlas.',
    t3Title: '03 / Sin cuentas ni cookies', t3Desc: 'Sin registro ni rastreo. Escribe, envía y cierra.',
    howItWorks: '¿Cómo funciona? →', whyTitle: '¿Cuándo usar TilePress?',
    diagTitle: 'Cómo funciona TilePress', diagCloudTitle: 'Otras apps', diagCloudSub1: 'Guardado en sus servidores', diagCloudSub2: 'Queda en historial y backups', diagDirectSub1: 'Clave solo en el enlace', diagDirectSub2: 'Se borra al leer · o P2P directo', diagYou: 'TÚ', diagPeer: 'RECEPTOR',
    w1Title: 'Claves y contraseñas', w1Desc: 'Comparte accesos o claves API sin dejarlos en chats para siempre.',
    w2Title: 'PDFs y documentos privados', w2Desc: 'Se borran tras una sola lectura, fuera de copias de seguridad.',
    w3Title: 'PC ↔ Móvil al instante', w3Desc: 'Pasa un archivo por QR sin iniciar sesión en otro dispositivo.',
    w4Title: 'Sin número de teléfono', w4Desc: 'Envía a clientes con un enlace — sin cuenta ni app.',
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
    outBurnRam: 'Lectura única', outPassLocked: 'Con contraseña', outAutoKey: 'Clave en el enlace', outReadyTitle: 'Tu enlace está listo', newSendBtn: 'Enviar otro',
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
    p2pStoppedToast: 'Sesión P2P cerrada', p2pTabWarn: 'Mantén esta pestaña abierta — cerrarla detiene el envío.', p2pFallbackLabel: 'Usar enlace cifrado único si falla la conexión directa (≤ 15 MB)', p2pFallbackRunning: 'Directo bloqueado — creando enlace cifrado…', p2pFallbackDone: 'Directo bloqueado — ¡enlace cifrado listo!', p2pJoinLbl: '¿Tienes código?', p2pCodePh: 'ej. K8X2M1', p2pJoinBtn: 'Conectar', p2pCodeCaption: 'CÓDIGO'
  },
  fr: {
    pageTitle: 'TilePress — Envoyez une fois. Sans trace.',
    tabDrop: 'Envoyer', tabP2p: 'Envoi direct', tabOpen: 'Ouvrir le lien', clear: 'Effacer',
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
    offlineBtn: 'Code hors ligne', offlineSub: 'Partager sans internet', genOfflineBtn: 'Générer le code →', createBtn: 'Créer le lien →',
    copyLink: 'Copier le lien', qrBtn: 'QR', dlTxt: 'Télécharger .txt', dlMedia: 'Télécharger', revokeBtn: 'Supprimer le lien', revokeConfirm: 'Confirmer ?', burnSelfWarn: 'Lien unique : ne l’ouvrez pas vous-même, envoyez-le au destinataire.', revokedToast: 'Lien supprimé', revokeErr: 'Impossible de supprimer', expiresIn: '{t} rest.', expiredTag: 'Expiré',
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
    t1Title: '01 / Clé dans le lien', t1Desc: 'La clé n’est jamais envoyée au serveur.',
    t2Title: '02 / Effacé à la lecture', t2Desc: 'Les notes uniques disparaissent dès l’ouverture.',
    t3Title: '03 / Sans compte ni cookie', t3Desc: 'Aucun suivi. Écrivez, envoyez, fermez.',
    howItWorks: 'Comment ça marche ? →', whyTitle: 'Quand utiliser TilePress ?',
    diagTitle: 'Comment marche TilePress', diagCloudTitle: 'Autres outils', diagCloudSub1: 'Stocké sur leurs serveurs', diagCloudSub2: 'Reste dans les sauvegardes', diagDirectSub1: 'Clé dans le lien uniquement', diagDirectSub2: 'Effacé à la lecture · ou P2P direct', diagYou: 'VOUS', diagPeer: 'DESTINATAIRE',
    w1Title: 'Mots de passe & clés', w1Desc: 'Partagez vos accès sans les laisser dans l’historique de chat.',
    w2Title: 'PDF et documents privés', w2Desc: 'Supprimés dès la première lecture, absents des sauvegardes.',
    w3Title: 'PC ↔ Mobile par QR', w3Desc: 'Transférez un fichier sans vous connecter sur un autre appareil.',
    w4Title: 'Sans numéro de téléphone', w4Desc: 'Envoyez à un client via un simple lien, sans compte.',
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
    outBurnRam: 'Lecture unique', outPassLocked: 'Protégé par mot de passe', outAutoKey: 'Clé dans le lien', outReadyTitle: 'Votre lien est prêt', newSendBtn: 'Envoyer un autre',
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
    p2pStoppedToast: 'Session P2P fermée', p2pTabWarn: 'Gardez cet onglet ouvert — le fermer arrête le transfert.', p2pFallbackLabel: 'Utiliser un lien chiffré unique en cas d’échec direct (≤ 15 Mo)', p2pFallbackRunning: 'Direct bloqué — création du lien chiffré…', p2pFallbackDone: 'Direct bloqué — lien chiffré prêt !', p2pJoinLbl: 'Un code ?', p2pCodePh: 'ex. K8X2M1', p2pJoinBtn: 'Connecter', p2pCodeCaption: 'CODE'
  },
  pt: {
    pageTitle: 'TilePress — Envie uma vez. Sem rastros.',
    tabDrop: 'Enviar', tabP2p: 'Envio direto', tabOpen: 'Abrir link', clear: 'Limpar',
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
    offlineBtn: 'Código offline', offlineSub: 'Para compartilhar sem internet', genOfflineBtn: 'Gerar código →', createBtn: 'Criar link →',
    copyLink: 'Copiar link', qrBtn: 'QR', dlTxt: 'Baixar .txt', dlMedia: 'Baixar', revokeBtn: 'Excluir link', revokeConfirm: 'Confirmar?', burnSelfWarn: 'Link único: não abra você mesmo — envie direto ao destinatário.', revokedToast: 'Link excluído', revokeErr: 'Falha ao excluir', expiresIn: 'restam {t}', expiredTag: 'Expirado',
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
    t1Title: '01 / Chave só no link', t1Desc: 'A chave nunca é enviada ao servidor.',
    t2Title: '02 / Apagado ao abrir', t2Desc: 'Notas únicas somem após a primeira leitura.',
    t3Title: '03 / Sem contas ou cookies', t3Desc: 'Sem cadastro nem rastreamento.',
    howItWorks: 'Como funciona? →', whyTitle: 'Quando usar o TilePress?',
    diagTitle: 'Como o TilePress funciona', diagCloudTitle: 'Outras ferramentas', diagCloudSub1: 'Salvo nos servidores delas', diagCloudSub2: 'Fica em histórico e backups', diagDirectSub1: 'Chave só no link', diagDirectSub2: 'Apagado ao ler · ou P2P direto', diagYou: 'VOCÊ', diagPeer: 'DESTINO',
    w1Title: 'Senhas e chaves', w1Desc: 'Compartilhe acessos sem deixá-los no histórico de chat.',
    w2Title: 'PDFs e documentos privados', w2Desc: 'Apagados após uma leitura, fora dos backups.',
    w3Title: 'PC ↔ Celular por QR', w3Desc: 'Envie arquivos sem fazer login em outro dispositivo.',
    w4Title: 'Sem número de telefone', w4Desc: 'Envie para clientes com um link — sem conta nem app.',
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
    outBurnRam: 'Leitura única', outPassLocked: 'Protegido por senha', outAutoKey: 'Chave no link', outReadyTitle: 'Seu link está pronto', newSendBtn: 'Enviar outro',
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
    p2pStoppedToast: 'Sessão P2P encerrada', p2pTabWarn: 'Mantenha esta aba aberta — fechá-la interrompe o envio.', p2pFallbackLabel: 'Usar link criptografado único se falhar o envio direto (≤ 15 MB)', p2pFallbackRunning: 'Direto bloqueado — criando link criptografado…', p2pFallbackDone: 'Direto bloqueado — link criptografado pronto!', p2pJoinLbl: 'Tem código?', p2pCodePh: 'ex. K8X2M1', p2pJoinBtn: 'Conectar', p2pCodeCaption: 'CÓDIGO'
  },
  ru: {
    pageTitle: 'TilePress — Отправь раз. Без следов.',
    tabDrop: 'Отправить', tabP2p: 'Прямая передача', tabOpen: 'Открыть ссылку', clear: 'Очистить',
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
    offlineBtn: 'Офлайн-код', offlineSub: 'Для отправки без интернета', genOfflineBtn: 'Создать код →', createBtn: 'Создать ссылку →',
    copyLink: 'Копировать', qrBtn: 'QR', dlTxt: 'Скачать .txt', dlMedia: 'Скачать', revokeBtn: 'Удалить ссылку', revokeConfirm: 'Точно удалить?', burnSelfWarn: 'Одноразовая ссылка: не открывайте сами — сразу отправьте получателю.', revokedToast: 'Ссылка удалена', revokeErr: 'Не удалось удалить', expiresIn: 'осталось {t}', expiredTag: 'Истекло',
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
    t1Title: '01 / Ключ только в ссылке', t1Desc: 'Ключ никогда не отправляется на сервер.',
    t2Title: '02 / Удаляется после чтения', t2Desc: 'Одноразовые заметки исчезают сразу при открытии.',
    t3Title: '03 / Без аккаунтов и cookie', t3Desc: 'Без регистрации и отслеживания.',
    howItWorks: 'Как это работает? →', whyTitle: 'Когда нужен TilePress?',
    diagTitle: 'Как работает TilePress', diagCloudTitle: 'Другие сервисы', diagCloudSub1: 'Хранится на их серверах', diagCloudSub2: 'Остаётся в истории и бэкапах', diagDirectSub1: 'Ключ только в ссылке', diagDirectSub2: 'Удаляется при чтении · или P2P', diagYou: 'ВЫ', diagPeer: 'ПОЛУЧАТЕЛЬ',
    w1Title: 'Пароли и ключи', w1Desc: 'Передавайте доступы, не оставляя их в истории чатов.',
    w2Title: 'Личные PDF и документы', w2Desc: 'Удаляются после одного чтения и не попадают в бэкапы.',
    w3Title: 'ПК ↔ Телефон по QR', w3Desc: 'Передайте файл без входа в аккаунт на другом устройстве.',
    w4Title: 'Без номера телефона', w4Desc: 'Отправьте клиенту одной ссылкой — без регистрации и приложений.',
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
    outBurnRam: 'Одноразовая', outPassLocked: 'Защищено паролем', outAutoKey: 'Ключ в ссылке', outReadyTitle: 'Ссылка готова', newSendBtn: 'Отправить ещё',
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
    p2pStoppedToast: 'P2P-сессия закрыта', p2pTabWarn: 'Не закрывайте вкладку — иначе передача остановится.', p2pFallbackLabel: 'Использовать одноразовую ссылку при сбое прямой связи (≤ 15 МБ)', p2pFallbackRunning: 'Прямая связь заблокирована — создаём ссылку…', p2pFallbackDone: 'Прямая связь заблокирована — ссылка готова!', p2pJoinLbl: 'Есть код?', p2pCodePh: 'напр. K8X2M1', p2pJoinBtn: 'Войти', p2pCodeCaption: 'КОД ДОСТУПА'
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
  if (dict.pageTitle) document.title = dict.pageTitle;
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
