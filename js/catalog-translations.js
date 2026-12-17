const serviceCatalogTranslations = {
  ca: {
    photovoltaic: {
      summary: "Conèixer el servei d’energia",
      kicker: "Inspecció fotovoltaica amb dron",
      heading: "Diagnosi tècnica per prioritzar el manteniment",
      intro: "Inspeccionem plantes solars amb sensors tèrmics i RGB per detectar incidències, conèixer l’estat real dels actius i convertir la captura aèria en informació traçable per a operació i manteniment.",
      areas: [
        ["Termografia de mòduls", "Localització d’anomalies tèrmiques associades a pèrdues de rendiment.", "Punts calents i patrons anòmals;Mòduls, strings i connexions;Classificació i prioritat d’incidències"],
        ["Inspecció visual RGB", "Documentació d’alta resolució per avaluar danys visibles i el seu context.", "Trencaments, brutícia i ombres;Vegetació, tancaments i accessos;Evidències fotogràfiques georeferenciades"],
        ["Cartografia de planta", "Visió contínua de l’emplaçament per a inventari, obra civil i seguiment.", "Ortofoto tècnica i inventari;Drenatges, camins i erosió;Comparació entre campanyes"],
        ["Dades per a manteniment", "Resultats preparats per integrar-se en els processos del client.", "Mapes i fitxes d’incidències;Capes GIS i taules estructurades;Integració amb GMAO i sistemes interns"]
      ],
      process: ["Com treballem", "De la planificació a l’informe tècnic", "L’abast s’adapta a la mida de la planta i a l’objectiu de manteniment.", "Planificació: viabilitat UAS, abast, seguretat i pla de vol.;Captura: vols tèrmics i RGB amb control de qualitat en camp.;Lliurament: anàlisi, incidències georeferenciades i integració de dades."],
      columns: [
        ["Aplicacions", "Diagnosi de mòduls i strings;Control de vegetació i brutícia;Revisió de drenatges i obra civil;Seguiment periòdic d’actius"],
        ["Modalitats", "Inspecció tèrmica bàsica;Inspecció RGB i tèrmica;Servei integral amb cartografia;Campanyes periòdiques comparables"],
        ["Lliurables", "Informe tècnic i resum executiu;Ortofoto i mapa d’incidències;Fitxes amb imatge tèrmica i RGB;Capes GIS i dades per a GMAO"]
      ],
      closing: "Informació tècnica per localitzar pèrdues, ordenar actuacions i documentar l’estat de la planta.",
      cta: "Explica’ns el teu projecte"
    },
    industrial: {
      summary: "Conèixer la inspecció industrial",
      kicker: "Actius industrials i infraestructures",
      heading: "Inspecció traçable amb menys exposició del personal",
      intro: "Documentem instal·lacions, cobertes, estructures i equips de difícil accés mitjançant imatge RGB, termografia i cartografia, generant evidències localitzades per a manteniment, enginyeria i seguiment d’actius.",
      areas: [
        ["Inspecció visual RGB", "Documentació d’alta resolució de l’estat general i dels punts crítics.", "Corrosió, deformacions i trencaments;Cobertes, estructures i equips elevats;Fotografia i vídeo tècnic localitzat"],
        ["Termografia industrial", "Identificació d’anomalies tèrmiques i zones que requereixen revisió.", "Punts calents i contrastos anòmals;Equips elèctrics i processos tèrmics;Suport al manteniment predictiu"],
        ["Fotogrametria i cartografia", "Representació mètrica de l’actiu per mesurar, comparar i contextualitzar.", "Ortofotos i models tridimensionals;Mesuraments i aixecaments de suport;Seguiment temporal d’instal·lacions"],
        ["Gestió d’incidències", "Informació estructurada i compatible amb els sistemes tècnics del client.", "Fitxes i inventaris georeferenciats;Priorització i traçabilitat;Integració GIS, CAD i GMAO"]
      ],
      process: ["Com treballem", "Una operació adaptada a l’entorn industrial", "Coordinem el vol amb els requisits operatius, legals i preventius de la instal·lació.", "Planificació: emplaçament, riscos, permisos, HSE i pla de seguretat.;Inspecció: captura RGB, tèrmica i mètrica amb validació en planta.;Lliurament: processament, informe, fitxes d’incidència i integració corporativa."],
      columns: [
        ["Aplicacions", "Cobertes i estructures;Subestacions i actius energètics;Equips elevats i zones complexes;Comparació temporal d’actius"],
        ["Modalitats", "Inspecció documental i visual;RGB i tèrmica georeferenciada;Inspecció i cartografia integral;Seguiment recurrent"],
        ["Lliurables", "Informe i fitxes d’incidències;Inventari fotogràfic localitzat;Ortofotos i models 3D;Capes GIS, CAD i dades per a GMAO"]
      ],
      closing: "Evidències tècniques clares per inspeccionar actius complexos i planificar el manteniment amb més seguretat.",
      cta: "Explica’ns el teu projecte"
    },
    research: {
      summary: "Veure serveis i proves pilot",
      kicker: "Medi ambient · Visió artificial en fase pilot",
      heading: "On convé revisar el terreny primer?",
      intro: "Després d’una repoblació, una clariana pot ser un camí o una zona on les plantes no han arrelat. Analitzem una mostra de l’ortofoto després del vol i preparem un mapa perquè l’equip de camp comprovi què passa a cada punt.",
      areas: [
        ["Fauna i biodiversitat", "Revisem les imatges tèrmiques i contrastem les observacions per sector.", "Recomptes d’animals observats;Control de possibles duplicats;Identificació d’espècies només amb prou evidències"],
        ["Vigilància ambiental", "Estudiem si la imatge permet distingir residus visibles en superfície.", "Possibles acumulacions de residus;Brossa dispersa si hi ha prou detall;Comprovació dels indicis sobre el terreny"],
        ["Hàbitats i restauració", "Classifiquem la coberta visible per orientar el mostreig.", "Arbrat, matollar i vegetació herbàcia;Sòl nu i aigua;Comparació de campanyes d’escala i època similars"],
        ["Gestió forestal", "Localitzem capçades visibles i assenyalem possibles indicis de deteriorament.", "Centres aproximats de les capçades;Possible fusta morta dreta o caiguda;Cerca experimental de vesc"]
      ],
      process: ["Com treballem", "Primer, una parcel·la de prova", "Hem assajat les anàlisis en color amb una sola ortofoto d’exemple. Encara cal mesurar-ne la fiabilitat local. Les proves de vesc i residus no van donar deteccions. Això no en demostra l’absència.", "Revisem la data, la resolució i les coordenades de la imatge.;Un tècnic examina els indicis i tria també zones sense marques.;Acordem com comprovar els encerts i les omissions abans d’ampliar l’estudi."],
      columns: [
        ["Aplicacions", "Seguiment de fauna;Vigilància d’obres i riberes;Restauració d’hàbitats;Planificació forestal"],
        ["Modalitats", "Pilot amb la teva ortofoto;Captura tèrmica o en color;Inspecció puntual;Seguiment periòdic"],
        ["Lliurables segons el projecte", "Mapa de zones de revisió;Fitxes amb imatges i observacions;Capes GeoJSON o GeoTIFF amb dades georeferenciades;Informe de resultats i limitacions"]
      ],
      closing: "Explica’ns què vols comprovar, en quina zona i si ja tens imatges. Podem començar per valorar una mostra.",
      cta: "Consultar una zona d’estudi"
    }
  },
  en: {
    photovoltaic: {
      summary: "Explore our energy service",
      kicker: "Drone-based photovoltaic inspection",
      heading: "Technical diagnostics to prioritise maintenance",
      intro: "We inspect solar plants using thermal and RGB sensors to detect issues, understand the actual condition of assets and turn aerial capture into traceable information for operations and maintenance.",
      areas: [
        ["Module thermography", "Detection of thermal anomalies associated with performance losses.", "Hot spots and abnormal patterns;Modules, strings and connections;Incident classification and priority"],
        ["RGB visual inspection", "High-resolution documentation for assessing visible damage and context.", "Breakage, soiling and shading;Vegetation, fencing and access routes;Georeferenced photographic evidence"],
        ["Plant mapping", "Continuous site coverage for inventories, civil works and monitoring.", "Technical orthophoto and inventory;Drainage, roads and erosion;Comparison between surveys"],
        ["Maintenance data", "Results prepared for integration into the client’s workflows.", "Incident maps and records;GIS layers and structured tables;Integration with CMMS and internal systems"]
      ],
      process: ["How we work", "From planning to the technical report", "The scope is tailored to the plant size and maintenance objective.", "Planning: UAS feasibility, scope, safety and flight plan.;Capture: thermal and RGB flights with field quality control.;Delivery: analysis, georeferenced issues and data integration."],
      columns: [
        ["Applications", "Module and string diagnostics;Vegetation and soiling control;Drainage and civil works review;Periodic asset monitoring"],
        ["Service options", "Basic thermal inspection;RGB and thermal inspection;Comprehensive mapping service;Comparable periodic surveys"],
        ["Deliverables", "Technical report and executive summary;Orthophoto and incident map;Thermal and RGB incident records;GIS layers and CMMS-ready data"]
      ],
      closing: "Technical information to locate losses, prioritise work and document the condition of the plant.",
      cta: "Tell us about your project"
    },
    industrial: {
      summary: "Explore our industrial inspection service",
      kicker: "Industrial assets and infrastructure",
      heading: "Traceable inspection with reduced personnel exposure",
      intro: "We document facilities, roofs, structures and hard-to-access equipment using RGB imagery, thermography and mapping, producing localised evidence for maintenance, engineering and asset monitoring.",
      areas: [
        ["RGB visual inspection", "High-resolution documentation of general condition and critical points.", "Corrosion, deformation and breakage;Roofs, structures and elevated equipment;Localised technical photography and video"],
        ["Industrial thermography", "Identification of thermal anomalies and areas requiring review.", "Hot spots and abnormal contrasts;Electrical equipment and thermal processes;Support for predictive maintenance"],
        ["Photogrammetry and mapping", "Metric representation of assets for measurement, comparison and context.", "Orthophotos and three-dimensional models;Supporting measurements and surveys;Time-based facility monitoring"],
        ["Incident management", "Structured information compatible with the client’s technical systems.", "Georeferenced records and inventories;Prioritisation and traceability;GIS, CAD and CMMS integration"]
      ],
      process: ["How we work", "An operation tailored to the industrial environment", "We coordinate the flight with the facility’s operational, legal and safety requirements.", "Planning: site, risks, permits, HSE and safety plan.;Inspection: RGB, thermal and metric capture with on-site validation.;Delivery: processing, report, incident records and corporate integration."],
      columns: [
        ["Applications", "Roofs and structures;Substations and energy assets;Elevated equipment and complex areas;Time-based asset comparison"],
        ["Service options", "Documentary and visual inspection;Georeferenced RGB and thermal inspection;Comprehensive inspection and mapping;Recurring monitoring"],
        ["Deliverables", "Report and incident records;Localised photographic inventory;Orthophotos and 3D models;GIS/CAD layers and CMMS-ready data"]
      ],
      closing: "Clear technical evidence for inspecting complex assets and planning maintenance more safely.",
      cta: "Tell us about your project"
    },
    research: {
      summary: "Explore services and pilot studies",
      kicker: "Environment · Computer vision pilot",
      heading: "Which areas need a closer look?",
      intro: "A gap in a newly planted woodland could be a track or a patch where seedlings failed to take root. After the flight, we analyse a sample of the orthophoto and map areas for the field team to check.",
      areas: [
        ["Wildlife and biodiversity", "We review thermal images and cross-check sightings by sector.", "Counts of animals observed;Checks for repeated sightings;Species identification only where the evidence allows"],
        ["Environmental monitoring", "We test whether surface waste is visible at the available resolution.", "Possible waste piles;Scattered litter where detail permits;On-site checks of flagged areas"],
        ["Habitats and restoration", "We classify visible land cover to guide sampling.", "Trees, shrubs and grasses;Bare soil and water;Comparisons across surveys at similar scales and times of year"],
        ["Forest management", "We locate visible tree crowns and flag possible signs of decline.", "Approximate crown centres;Potential standing or fallen deadwood;Experimental screening for mistletoe"]
      ],
      process: ["Our approach", "Start with a test plot", "We tested the colour image analyses on a single sample orthophoto. Local reliability still needs to be measured. The mistletoe and waste tests returned no detections. This does not rule out their presence.", "We check the image date, resolution and coordinates.;A specialist reviews flagged areas and selects unmarked areas too.;We agree how to verify findings and check for missed features before expanding the survey."],
      columns: [
        ["Applications", "Wildlife monitoring;Construction sites and riverbanks;Habitat restoration;Forest planning"],
        ["Service options", "Pilot with your orthophoto;Thermal or colour imagery;One-off inspection;Periodic monitoring"],
        ["Project deliverables", "Map of areas to check;Observation sheets with images;GeoJSON or GeoTIFF layers from georeferenced data;Report on findings and limitations"]
      ],
      closing: "Tell us what you want to check, where the site is and whether you already have imagery. We can start by assessing a sample.",
      cta: "Discuss a survey area"
    }
  },
  fr: {
    photovoltaic: {
      summary: "Découvrir le service énergie",
      kicker: "Inspection photovoltaïque par drone",
      heading: "Un diagnostic technique pour prioriser la maintenance",
      intro: "Nous inspectons les centrales solaires avec des capteurs thermiques et RGB afin de détecter les incidents, connaître l’état réel des actifs et transformer l’acquisition aérienne en informations traçables pour l’exploitation et la maintenance.",
      areas: [
        ["Thermographie des modules", "Localisation des anomalies thermiques associées aux pertes de rendement.", "Points chauds et comportements anormaux;Modules, strings et connexions;Classification et priorité des incidents"],
        ["Inspection visuelle RGB", "Documentation haute résolution pour évaluer les dommages visibles et leur contexte.", "Casse, salissures et ombrage;Végétation, clôtures et accès;Preuves photographiques géoréférencées"],
        ["Cartographie de la centrale", "Vue continue du site pour l’inventaire, le génie civil et le suivi.", "Orthophoto technique et inventaire;Drainage, pistes et érosion;Comparaison entre campagnes"],
        ["Données de maintenance", "Résultats préparés pour s’intégrer aux processus du client.", "Cartes et fiches d’incidents;Couches SIG et tableaux structurés;Intégration GMAO et systèmes internes"]
      ],
      process: ["Notre méthode", "De la planification au rapport technique", "Le périmètre est adapté à la taille de la centrale et à l’objectif de maintenance.", "Planification : faisabilité UAS, périmètre, sécurité et plan de vol.;Acquisition : vols thermiques et RGB avec contrôle qualité sur site.;Livraison : analyse, incidents géoréférencés et intégration des données."],
      columns: [
        ["Applications", "Diagnostic des modules et strings;Contrôle de la végétation et des salissures;Vérification du drainage et du génie civil;Suivi périodique des actifs"],
        ["Modalités", "Inspection thermique de base;Inspection RGB et thermique;Service complet avec cartographie;Campagnes périodiques comparables"],
        ["Livrables", "Rapport technique et synthèse;Orthophoto et carte des incidents;Fiches avec images thermiques et RGB;Couches SIG et données pour GMAO"]
      ],
      closing: "Des informations techniques pour localiser les pertes, hiérarchiser les actions et documenter l’état de la centrale.",
      cta: "Parlez-nous de votre projet"
    },
    industrial: {
      summary: "Découvrir l’inspection industrielle",
      kicker: "Actifs industriels et infrastructures",
      heading: "Une inspection traçable avec moins d’exposition du personnel",
      intro: "Nous documentons les installations, toitures, structures et équipements difficiles d’accès grâce à l’imagerie RGB, la thermographie et la cartographie, en produisant des preuves localisées pour la maintenance, l’ingénierie et le suivi des actifs.",
      areas: [
        ["Inspection visuelle RGB", "Documentation haute résolution de l’état général et des points critiques.", "Corrosion, déformations et ruptures;Toitures, structures et équipements en hauteur;Photographies et vidéos techniques localisées"],
        ["Thermographie industrielle", "Identification des anomalies thermiques et des zones à contrôler.", "Points chauds et contrastes anormaux;Équipements électriques et processus thermiques;Appui à la maintenance prédictive"],
        ["Photogrammétrie et cartographie", "Représentation métrique de l’actif pour mesurer, comparer et contextualiser.", "Orthophotos et modèles tridimensionnels;Mesures et levés complémentaires;Suivi temporel des installations"],
        ["Gestion des incidents", "Informations structurées compatibles avec les systèmes techniques du client.", "Fiches et inventaires géoréférencés;Priorisation et traçabilité;Intégration SIG, CAO et GMAO"]
      ],
      process: ["Notre méthode", "Une opération adaptée à l’environnement industriel", "Nous coordonnons le vol avec les exigences opérationnelles, légales et préventives du site.", "Planification : site, risques, autorisations, HSE et plan de sécurité.;Inspection : acquisition RGB, thermique et métrique avec validation sur site.;Livraison : traitement, rapport, fiches d’incidents et intégration métier."],
      columns: [
        ["Applications", "Toitures et structures;Sous-stations et actifs énergétiques;Équipements en hauteur et zones complexes;Comparaison temporelle des actifs"],
        ["Modalités", "Inspection documentaire et visuelle;RGB et thermique géoréférencées;Inspection et cartographie complètes;Suivi récurrent"],
        ["Livrables", "Rapport et fiches d’incidents;Inventaire photographique localisé;Orthophotos et modèles 3D;Couches SIG/CAO et données GMAO"]
      ],
      closing: "Des preuves techniques claires pour inspecter les actifs complexes et planifier la maintenance avec davantage de sécurité.",
      cta: "Parlez-nous de votre projet"
    },
    research: {
      summary: "Découvrir les services et les essais pilotes",
      kicker: "Environnement · Vision par ordinateur en phase pilote",
      heading: "Où aller vérifier en priorité ?",
      intro: "Après un reboisement, une trouée peut correspondre à un chemin ou à une zone où les plants n’ont pas pris. Après le vol, nous analysons un extrait de l’orthophoto et cartographions les secteurs à vérifier sur le terrain.",
      areas: [
        ["Faune et biodiversité", "Nous examinons les images thermiques et recoupons les observations par secteur.", "Comptage des animaux observés;Vérification des doublons possibles;Identification des espèces si les indices le permettent"],
        ["Surveillance environnementale", "Nous évaluons si les déchets en surface se distinguent sur l’image.", "Amas potentiels de déchets;Déchets épars si la résolution le permet;Vérification des indices sur place"],
        ["Habitats et restauration", "Nous classons les types de couverture du sol pour guider les relevés.", "Arbres, arbustes et végétation herbacée;Sol nu et eau;Comparaison à échelle et saison similaires"],
        ["Gestion forestière", "Nous repérons les houppiers visibles et les signes possibles de dépérissement.", "Centres approximatifs des houppiers;Bois mort potentiel sur pied ou au sol;Recherche expérimentale de gui"]
      ],
      process: ["Notre méthode", "D’abord, une parcelle test", "Nous avons testé les analyses en couleur sur une seule orthophoto. Leur fiabilité locale reste à mesurer. Les essais sur le gui et les déchets n’ont donné aucune détection, ce qui ne prouve pas leur absence.", "Nous vérifions la date, la résolution et les coordonnées de l’image.;Un spécialiste examine les indices et sélectionne aussi des zones sans signalement.;Nous convenons d’une méthode pour vérifier les résultats et les omissions avant d’étendre l’étude."],
      columns: [
        ["Applications", "Suivi de la faune;Surveillance des chantiers et des berges;Restauration des habitats;Planification forestière"],
        ["Prestations", "Essai sur votre orthophoto;Prises de vues thermiques ou en couleur;Inspection ponctuelle;Suivi périodique"],
        ["Livrables selon le projet", "Carte des zones à vérifier;Fiches avec images et observations;Couches GeoJSON ou GeoTIFF issues de données géoréférencées;Rapport sur les résultats et leurs limites"]
      ],
      closing: "Précisez le secteur, ce que vous souhaitez vérifier et les images dont vous disposez. Nous pouvons commencer par examiner un extrait.",
      cta: "Parler de votre site"
    }
  },
  pt: {
    photovoltaic: {
      summary: "Conhecer o serviço de energia",
      kicker: "Inspeção fotovoltaica com drone",
      heading: "Diagnóstico técnico para priorizar a manutenção",
      intro: "Inspecionamos centrais solares com sensores térmicos e RGB para detetar incidências, conhecer o estado real dos ativos e transformar a aquisição aérea em informação rastreável para operação e manutenção.",
      areas: [
        ["Termografia de módulos", "Localização de anomalias térmicas associadas a perdas de rendimento.", "Pontos quentes e padrões anómalos;Módulos, strings e ligações;Classificação e prioridade das incidências"],
        ["Inspeção visual RGB", "Documentação de alta resolução para avaliar danos visíveis e o seu contexto.", "Quebras, sujidade e sombreamento;Vegetação, vedações e acessos;Evidências fotográficas georreferenciadas"],
        ["Cartografia da central", "Visão contínua do local para inventário, obra civil e monitorização.", "Ortofoto técnica e inventário;Drenagens, caminhos e erosão;Comparação entre campanhas"],
        ["Dados para manutenção", "Resultados preparados para integração nos processos do cliente.", "Mapas e fichas de incidências;Camadas SIG e tabelas estruturadas;Integração com GMAO e sistemas internos"]
      ],
      process: ["Como trabalhamos", "Do planeamento ao relatório técnico", "O âmbito é adaptado à dimensão da central e ao objetivo de manutenção.", "Planeamento: viabilidade UAS, âmbito, segurança e plano de voo.;Aquisição: voos térmicos e RGB com controlo de qualidade em campo.;Entrega: análise, incidências georreferenciadas e integração de dados."],
      columns: [
        ["Aplicações", "Diagnóstico de módulos e strings;Controlo de vegetação e sujidade;Revisão de drenagens e obra civil;Monitorização periódica de ativos"],
        ["Modalidades", "Inspeção térmica básica;Inspeção RGB e térmica;Serviço integral com cartografia;Campanhas periódicas comparáveis"],
        ["Entregáveis", "Relatório técnico e resumo executivo;Ortofoto e mapa de incidências;Fichas com imagem térmica e RGB;Camadas SIG e dados para GMAO"]
      ],
      closing: "Informação técnica para localizar perdas, ordenar intervenções e documentar o estado da central.",
      cta: "Conte-nos sobre o seu projeto"
    },
    industrial: {
      summary: "Conhecer a inspeção industrial",
      kicker: "Ativos industriais e infraestruturas",
      heading: "Inspeção rastreável com menor exposição do pessoal",
      intro: "Documentamos instalações, coberturas, estruturas e equipamentos de difícil acesso através de imagem RGB, termografia e cartografia, gerando evidências localizadas para manutenção, engenharia e monitorização de ativos.",
      areas: [
        ["Inspeção visual RGB", "Documentação de alta resolução do estado geral e dos pontos críticos.", "Corrosão, deformações e ruturas;Coberturas, estruturas e equipamentos elevados;Fotografia e vídeo técnico localizado"],
        ["Termografia industrial", "Identificação de anomalias térmicas e zonas que necessitam de revisão.", "Pontos quentes e contrastes anómalos;Equipamentos elétricos e processos térmicos;Apoio à manutenção preditiva"],
        ["Fotogrametria e cartografia", "Representação métrica do ativo para medir, comparar e contextualizar.", "Ortofotos e modelos tridimensionais;Medições e levantamentos de apoio;Monitorização temporal das instalações"],
        ["Gestão de incidências", "Informação estruturada e compatível com os sistemas técnicos do cliente.", "Fichas e inventários georreferenciados;Priorização e rastreabilidade;Integração SIG, CAD e GMAO"]
      ],
      process: ["Como trabalhamos", "Uma operação adaptada ao ambiente industrial", "Coordenamos o voo com os requisitos operacionais, legais e preventivos da instalação.", "Planeamento: local, riscos, licenças, HSE e plano de segurança.;Inspeção: aquisição RGB, térmica e métrica com validação na instalação.;Entrega: processamento, relatório, fichas de incidência e integração empresarial."],
      columns: [
        ["Aplicações", "Coberturas e estruturas;Subestações e ativos energéticos;Equipamentos elevados e zonas complexas;Comparação temporal de ativos"],
        ["Modalidades", "Inspeção documental e visual;RGB e térmica georreferenciada;Inspeção e cartografia integral;Monitorização recorrente"],
        ["Entregáveis", "Relatório e fichas de incidências;Inventário fotográfico localizado;Ortofotos e modelos 3D;Camadas SIG/CAD e dados para GMAO"]
      ],
      closing: "Evidências técnicas claras para inspecionar ativos complexos e planear a manutenção com maior segurança.",
      cta: "Conte-nos sobre o seu projeto"
    },
    research: {
      summary: "Ver serviços e ensaios piloto",
      kicker: "Ambiente · Visão computacional em fase piloto",
      heading: "Que zonas convém verificar primeiro?",
      intro: "Após uma reflorestação, uma clareira pode ser um caminho ou uma zona onde as plantas não enraizaram. Após o voo, analisamos uma amostra da ortofoto e preparamos um mapa para a equipa de campo verificar cada local.",
      areas: [
        ["Fauna e biodiversidade", "Revemos as imagens térmicas e cruzamos as observações por setor.", "Contagens de animais observados;Verificação de possíveis duplicações;Identificação de espécies apenas com evidência suficiente"],
        ["Vigilância ambiental", "Avaliamos se a imagem permite distinguir resíduos à superfície.", "Possíveis acumulações de resíduos;Lixo disperso se houver detalhe suficiente;Verificação dos indícios no terreno"],
        ["Habitats e recuperação", "Classificamos a cobertura do solo para orientar a amostragem.", "Árvores, arbustos e vegetação herbácea;Solo nu e água;Comparação de campanhas de escala e época semelhantes"],
        ["Gestão florestal", "Localizamos copas visíveis e assinalamos possíveis sinais de declínio.", "Centros aproximados das copas;Possível madeira morta em pé ou caída;Pesquisa experimental de visco"]
      ],
      process: ["Como trabalhamos", "Primeiro, uma parcela de ensaio", "Testámos as análises a cores numa única ortofoto de exemplo. Falta medir a fiabilidade local. Os ensaios de visco e resíduos não produziram deteções. Isto não prova a sua ausência.", "Verificamos a data, a resolução e as coordenadas da imagem.;Um técnico analisa os indícios e seleciona também áreas sem marcações.;Acordamos como verificar os resultados e as omissões antes de alargar o estudo."],
      columns: [
        ["Aplicações", "Monitorização da fauna;Vigilância de obras e margens;Recuperação de habitats;Planeamento florestal"],
        ["Modalidades", "Ensaio com a sua ortofoto;Captação térmica ou a cores;Inspeção pontual;Monitorização periódica"],
        ["Entregáveis consoante o projeto", "Mapa de zonas a verificar;Fichas com imagens e observações;Camadas GeoJSON ou GeoTIFF com dados georreferenciados;Relatório de resultados e limitações"]
      ],
      closing: "Indique o que pretende verificar, onde e se já dispõe de imagens. Podemos começar por avaliar uma amostra.",
      cta: "Analisar uma área de estudo"
    }
  }
};
