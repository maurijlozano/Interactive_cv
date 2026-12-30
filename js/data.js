// Datos verificados del CV de Mauricio Javier Lozano
// Fuentes: CURRICULUM MJL.doc.docx, ORCID (0000-0001-5253-7182) y OpenAlex

export const PROFILE = {
  name: "Mauricio Javier Lozano",
  shortName: "Dr. Mauricio J. Lozano",
  title: "Investigador Adjunto CONICET · Bioinformático · Docente UNLP",
  institution: "Instituto de Biotecnología y Biología Molecular (IBBM) — CONICET / FCE-UNLP",
  location: "La Plata, Buenos Aires, Argentina",
  email: "mjlozano@biol.unlp.edu.ar",
  orcid: "0000-0001-5253-7182",
  orcidUrl: "https://orcid.org/0000-0001-5253-7182",
  scholarUrl: "https://scholar.google.com/citations?user=dVO8BA4AAAAJ&hl=es",
  githubUrl: "https://github.com/maurijlozano",
  photo: "IMG_20260821_083652.jpg",
  metrics: {
    hIndex: 16,
    i10Index: 19,
    citationsOpenAlex: 561,
    citationsScholar: 578,
    totalPapers: 38,
    firstOrCorresponding: 14, // 9 autor responsable + 5 primer autor
    q1Count: 21,
    q2Count: 12,
    q3Count: 4,
    naCount: 1,
    booksCount: 1,
    chaptersCount: 3,
    preprintsCount: 10,
    conferencesCount: 88
  },
  researchLines: [
    {
      id: "genomes",
      title: "Genómica Microbiana y Plásmidos",
      subtitle: "Genomas multipartitos, moviloma y elementos transponibles (IS)",
      description: "Estudio de la estructura, plasticidad y evolución de genomas procariotas multipartitos, plásmidos crípticos y secuencias de inserción en bacterias del suelo y patógenos.",
      keywords: ["Sinorhizobium meliloti", "Plásmidos", "ISCompare", "Moviloma"]
    },
    {
      id: "codon",
      title: "Uso de Codones y Evolución Molecular",
      subtitle: "Selección traduccional, smORFs y proteínas desordenadas (IDPs)",
      description: "Análisis bioinformático del sesgo en el uso de codones sinónimos a lo largo del árbol de la vida procariota, virus (SARS-CoV-2, Arenavirus) y pequeños marcos de lectura abiertos (smORFs).",
      keywords: ["CUBES", "smORFs", "IDPs", "Evolución Viral"]
    },
    {
      id: "symbiosis",
      title: "Simbiosis Rizobio-Leguminosa",
      subtitle: "Colonización rizosférica, estrés ácido y biofertilizantes",
      description: "Identificación de determinantes genéticos para la supervivencia en inoculantes, respuesta adaptativa al estrés ácido (ATR) y competitividad en la nodulación de alfalfa y leguminosas.",
      keywords: ["RIVET", "STM-seq", "Estrés Ácido", "Bioinoculantes"]
    },
    {
      id: "tools",
      title: "Desarrollo de Software Bioinformático",
      subtitle: "Herramientas Open Source reproducibles para genómica comparativa",
      description: "Diseño e implementación de pipelines y notebooks en Python/Colab para detección de eventos de transposición (ISCompare), búsqueda de clústeres homólogos (Scan Cluster) y diseño de primers (ColabPCR).",
      keywords: ["Python", "HMMER", "Google Colab", "Open Source"]
    }
  ]
};

export const PUBLICATIONS = [
  // === AUTOR RESPONSABLE (9) ===
  {
    id: "pub-ar-1",
    year: 2021,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "Easy identification of insertion sequence mobilization events in related bacterial strains with ISCompare",
    authors: "E.G. Mogro, N. Ambrosis, M.J. Lozano",
    journal: "G3 Genes|Genomes|Genetics",
    details: "jkab181",
    doi: "10.1093/g3journal/jkab181",
    quartile: "Q2",
    citations: 11
  },
  {
    id: "pub-ar-2",
    year: 2022,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "Analysis of SARS-CoV-2 synonymous codon usage evolution throughout the COVID-19 pandemic",
    authors: "Ezequiel G. Mogro, Daniela Bottero, Mauricio J. Lozano",
    journal: "Virology",
    details: "Vol. 568, pp. 56–71",
    doi: "10.1016/j.virol.2022.01.011",
    quartile: "Q2",
    citations: 23
  },
  {
    id: "pub-ar-3",
    year: 2023,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "Identification of Ensifer meliloti genes required for survival during peat-based bioinoculant maturation by STM-seq",
    authors: "Mauricio J. Lozano, Ezequiel G. Mogro, M. Eugenia Salas, Sofía A. Erdozain, Nicolás E. Zuber, Anke Becker, Antonio Lagares",
    journal: "Journal of Biotechnology",
    details: "Vol. 362, pp. 12–23",
    doi: "10.1016/j.jbiotec.2022.12.004",
    quartile: "Q2",
    citations: 3
  },
  {
    id: "pub-ar-4",
    year: 2023,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "Improved detection and phylogenetic analysis of plant proteins containing LysM domains",
    authors: "D. Dallachiesa, O. M. Aguilar, M. J. Lozano",
    journal: "Functional Plant Biology",
    details: "PMID: 38007819",
    doi: "10.1071/FP23131",
    quartile: "Q1",
    citations: 1
  },
  {
    id: "pub-ar-5",
    year: 2024,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "Identification and functional analysis of recent IS transposition events in rhizobia",
    authors: "E. G. Mogro, W. O. Draghi, A. Lagares, Mauricio J. Lozano",
    journal: "Mobile DNA",
    details: "15, 17",
    doi: "10.1186/s13100-024-00327-8",
    quartile: "Q1",
    citations: 1
  },
  {
    id: "pub-ar-6",
    year: 2025,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "A study on the codon usage bias of arenavirus common genes",
    authors: "P. D. Thomas, M. F. Ferrer, M. J. Lozano, R. M. Gómez",
    journal: "Frontiers in Microbiology",
    details: "15:1490076",
    doi: "10.3389/fmicb.2024.1490076",
    quartile: "Q1",
    citations: 4
  },
  {
    id: "pub-ar-7",
    year: 2025,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "Comparative genetic analysis of pathogenic and attenuated strains of Junín virus",
    authors: "P. D. Thomas, M. F. Ferrer, M. J. Lozano et al.",
    journal: "Genetica",
    details: "153, 12",
    doi: "10.1007/s10709-025-00228-5",
    quartile: "Q2",
    citations: 0
  },
  {
    id: "pub-ar-8",
    year: 2025,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "A Survey of Annotated smORF-Encoded Polypeptides in Bacteria Interacting with Eukaryotic Hosts",
    authors: "Gonzalo Zapata, Ezequiel Mogro, Abril Pagnutti, Macarena Algañaras, Pilar Cañameras, Walter Draghi, Antonio Lagares, Daniela Bottero, Mauricio Lozano",
    journal: "PROTEOMICS",
    details: "pmic.202400464",
    doi: "10.1002/pmic.202400464",
    quartile: "Q1",
    citations: 1
  },
  {
    id: "pub-ar-9",
    year: 2026,
    role: "Autor responsable",
    roleKey: "corresponding",
    title: "ColabPCR: A Validated Google Colaboratory Notebook for Reproducible and Precise Primer Design",
    authors: "Mauricio J. Lozano*, Dardo Dallachiesa, Gernot Beihammer, Jennifer Schwestka, Julia Koenig-Beihammer, Eduardo José Peña",
    journal: "Computational Biology and Chemistry",
    details: "109035",
    doi: "10.1016/j.compbiolchem.2026.109035",
    quartile: "Q2",
    citations: 1
  },

  // === PRIMER AUTOR (5) ===
  {
    id: "pub-pa-1",
    year: 2011,
    role: "Primer autor",
    roleKey: "first",
    title: "Development of new positive-selection RIVET tools: detection of induced promoters by the excision-based transcriptional activation of an aacCI (GmR)-gfp fusion",
    authors: "Lozano M. J., Salas M. E., Giusti M. A., Draghi W. O., Torres Tejerizo G. A., Del Papa M. F., Martini M. C., Pistorio M., Lagares A.",
    journal: "Journal of Biotechnology",
    details: "155(2):147–155 (IF: 3.045)",
    doi: "10.1016/j.jbiotec.2011.06.014",
    quartile: "Q1",
    citations: 7
  },
  {
    id: "pub-pa-2",
    year: 2013,
    role: "Primer autor",
    roleKey: "first",
    title: "A novel tnpR-based transposable promoter-trap suitable for RIVET studies in different Gram negative bacteria",
    authors: "Mauricio J. Lozano, María Eugenia Salas, María de los Ángeles Giusti, María Carla Martini, José Luis López, Ileana Salto, María Florencia Del Papa, Mariano Pistorio, Antonio Lagares*",
    journal: "Journal of Microbiological Methods",
    details: "93(1):9–11 (IF: 2.045)",
    doi: "10.1016/j.mimet.2013.01.017",
    quartile: "Q2",
    citations: 3
  },
  {
    id: "pub-pa-3",
    year: 2020,
    role: "Primer autor",
    roleKey: "first",
    title: "Codon Usage Optimization in the Prokaryotic Tree of Life: How Synonymous Codons Are Differentially Selected in Sequence Domains with Different Expression Levels and Degrees of Conservation",
    authors: "J. L. López*, M. J. Lozano*, M. L. Fabre, A. Lagares",
    journal: "mBio",
    details: "Vol. 11, Issue 4, e00766-20 (Co-primer autor)",
    doi: "10.1128/mBio.00766-20",
    quartile: "Q1",
    citations: 23
  },
  {
    id: "pub-pa-4",
    year: 2021,
    role: "Primer autor",
    roleKey: "first",
    title: "Phylogenomic analysis supports the reclassification of Burkholderia novacaledonica as Caballeronia novacaledonica comb. nov.",
    authors: "Mauricio Javier Lozano, Ezequiel Gerardo Mogro, Walter Omar Draghi",
    journal: "Int J Syst Evol Microbiol",
    details: "71(6), PMID: 34165423",
    doi: "10.1099/ijsem.0.004843",
    quartile: "Q2",
    citations: 4
  },
  {
    id: "pub-pa-5",
    year: 2021,
    role: "Primer autor",
    roleKey: "first",
    title: "Comparative analysis of three Bradyrhizobium diazoefficiens genomes show specific mutations acquired during selection for a higher motility phenotype and adaptation to laboratory conditions",
    authors: "Mauricio Lozano, Miguel Redondo-Nieto, Daniel Garrido-Sanz, Elías Mongiardini, Juan Quelas, Florencia Mengucci, Carolina Dardis, Aníbal Lodeiro, María Althabegoiti",
    journal: "Microbiology Spectrum",
    details: "9(3):e0056921",
    doi: "10.1128/Spectrum.00569-21",
    quartile: "Q1",
    citations: 5
  },

  // === SEGUNDO / TERCER AUTOR (9) ===
  {
    id: "pub-st-1",
    year: 2013,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "Conjugal transfer of a Sinorhizobium meliloti cryptic plasmid evaluated during a field release and in soil microcosms",
    authors: "María de los Ángeles Giusti, Mauricio J. Lozano, Gonzalo A. Torres Tejerizo, María Carla Martini, María Eugenia Salas, José Luis López, Walter O. Draghi, María Florencia Del Papa, Mariano Pistorio, Antonio Lagares",
    journal: "European Journal of Soil Biology",
    details: "55:9–12 (IF: 1.578)",
    doi: "10.1016/j.ejsobi.2012.11.005",
    quartile: "Q3",
    citations: 5
  },
  {
    id: "pub-st-2",
    year: 2012,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "Genetic and functional characterization of a yet-unclassified rhizobial Dtr (DNA-transfer-and-replication) region from a ubiquitous plasmid conjugal system present in Sinorhizobium meliloti, in S. medicae, and in other nonrhizobial Gram-negative bacteria",
    authors: "María de los Ángeles Giusti, Mariano Pistorio, Mauricio J. Lozano et al.",
    journal: "Plasmid",
    details: "67(3):199–210 (IF: 1.516)",
    doi: "10.1016/j.plasmid.2011.12.010",
    quartile: "Q3",
    citations: 36
  },
  {
    id: "pub-st-3",
    year: 2016,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "Genomics of high molecular weight plasmids isolated from an on-farm biopurification system",
    authors: "María C. Martini, Daniel Wibberg, Mauricio Lozano et al.",
    journal: "Scientific Reports",
    details: "6:28284",
    doi: "10.1038/srep28284",
    quartile: "Q1",
    citations: 24
  },
  {
    id: "pub-st-4",
    year: 2017,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "Specificity traits consistent with legume-rhizobia coevolution displayed by Ensifer meliloti rhizosphere colonization",
    authors: "M. E. Salas, M. J. Lozano, J. L. López, W. O. Draghi et al.",
    journal: "Environmental Microbiology",
    details: "19:3423–3438",
    doi: "10.1111/1462-2920.13820",
    quartile: "Q1",
    citations: 40
  },
  {
    id: "pub-st-5",
    year: 2019,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "Codon usage heterogeneity in the multipartite prokaryote genome: Selection-based coding bias associated to gene location, expression level, and ancestry",
    authors: "J. L. López, M. J. Lozano, A. Lagares (Jr.), M. L. Fabre et al.",
    journal: "mBio",
    details: "10:1–20",
    doi: "10.1128/mBio.00505-19",
    quartile: "Q1",
    citations: 25
  },
  {
    id: "pub-st-6",
    year: 2021,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "BioF is a novel B2 metallo-β-lactamase from Pseudomonas sp. isolated from an on-farm biopurification system",
    authors: "Juan Hilario Cafiero, María Carla Martini, Mauricio Javier Lozano, Antonio Lagares, Carolina Vacca, Pablo Emiliano Tomatis*, María Florencia Del Papa*",
    journal: "Environmental Microbiology",
    details: "Epub 2021-11 / Vol. 2022",
    doi: "10.1111/1462-2920.15822",
    quartile: "Q1",
    citations: 3
  },
  {
    id: "pub-st-7",
    year: 2022,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "The phylogeny of the genus Azohydromonas supports its transfer to the family Comamonadaceae",
    authors: "Ezequiel Gerardo Mogro, Juan Hilario Cafiero, Mauricio Javier Lozano, Walter Omar Draghi",
    journal: "Int J Syst Evol Microbiol",
    details: "Vol. 72, Issue 2",
    doi: "10.1099/ijsem.0.005234",
    quartile: "Q2",
    citations: 2
  },
  {
    id: "pub-st-8",
    year: 2022,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "Acid-modulated phenotypes as desirable targets for biofertilizer formulations",
    authors: "W. O. Draghi, M. J. Lozano, E. G. Mogro, M. F. Del Papa, A. Lagares",
    journal: "Environmental Sustainability",
    details: "2022",
    doi: "10.1007/s42398-022-00249-2",
    quartile: "Q1",
    citations: 2
  },
  {
    id: "pub-st-9",
    year: 2024,
    role: "2do/3er autor",
    roleKey: "second_third",
    title: "Increased Oxidative Stress Tolerance by Cambialistic Superoxide Dismutase Overexpression in Mesorhizobium japonicum MAFF303099",
    authors: "P. Gonzalez, M. Lozano, R. Lascano, A. Lagares, M. Melchiorre",
    journal: "RIA",
    details: "2024",
    doi: "10.58149/mjr7-br92",
    quartile: "NA",
    citations: 0
  },

  // === COAUTOR (15) ===
  {
    id: "pub-co-1",
    year: 2007,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Identification and characterization of a nodH ortholog from the alfalfa-nodulating Or191-like rhizobia",
    authors: "M. F. Del Papa, M. Pistorio, W. O. Draghi, M. J. Lozano et al.",
    journal: "Molecular Plant-Microbe Interactions",
    details: "20:138–145 (IF: 4.010)",
    doi: "10.1094/MPMI-20-2-0138",
    quartile: "Q1",
    citations: 22
  },
  {
    id: "pub-co-2",
    year: 2008,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Conjugal properties of the Sinorhizobium meliloti plasmid mobilome",
    authors: "Mariano Pistorio, María A. Giusti, María F. Del Papa, Walter O. Draghi, Mauricio J. Lozano, Gonzalo Torres Tejerizo, Antonio Lagares",
    journal: "FEMS Microbiology Ecology",
    details: "65(3):372–382 (IF: 3.456)",
    doi: "10.1111/j.1574-6941.2008.00509.x",
    quartile: "Q1",
    citations: 31
  },
  {
    id: "pub-co-3",
    year: 2010,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Cultural conditions required for the induction of an adaptive acid-tolerance response (ATR) in Sinorhizobium meliloti and the question as to whether or not the ATR helps rhizobia improve their symbiosis with alfalfa at low pH",
    authors: "W. O. Draghi, M. F. Del Papa, M. Pistorio, M. Lozano et al.",
    journal: "FEMS Microbiology Letters",
    details: "302(2):123–130 (IF: 2.04)",
    doi: "10.1111/j.1574-6968.2009.01846.x",
    quartile: "Q2",
    citations: 23
  },
  {
    id: "pub-co-4",
    year: 2010,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Characterization of extrachromosomal replicons present in the extended host range Rhizobium sp. LPU83",
    authors: "G. A. Torres Tejerizo, M. F. Del Papa, M. A. Giusti, W. O. Draghi, M. J. Lozano, A. Lagares, M. Pistorio",
    journal: "Plasmid",
    details: "64(3):177–185 (IF: 1.798)",
    doi: "10.1016/j.plasmid.2010.07.004",
    quartile: "Q3",
    citations: 24
  },
  {
    id: "pub-co-5",
    year: 2011,
    role: "Coautor",
    roleKey: "coauthor",
    title: "The nodulation of alfalfa by the acid tolerant Rhizobium sp. LPU83 does not require sulfated forms of lipo-chitooligosaccharide nodulation signals",
    authors: "G. Torres Tejerizo, M. F. Del Papa, M. E. Soria-Diaz, W. Draghi, M. Lozano et al.",
    journal: "Journal of Bacteriology",
    details: "193(1):30–39 (IF: 3.726)",
    doi: "10.1128/JB.01009-10",
    quartile: "Q1",
    citations: 24
  },
  {
    id: "pub-co-6",
    year: 2011,
    role: "Coautor",
    roleKey: "coauthor",
    title: "First genomic analysis of the broad-host-range Rhizobium sp. LPU83 strain, a member of the low-genetic diversity Oregon-like Rhizobium sp. group",
    authors: "G. Torres Tejerizo, M. F. Del Papa, W. Draghi, C. Martini, E. Salas, I. Salto, M. Lozano et al.",
    journal: "Journal of Biotechnology",
    details: "155(1):3–10 (IF: 2.970)",
    doi: "10.1016/j.jbiotec.2011.01.011",
    quartile: "Q1",
    citations: 26
  },
  {
    id: "pub-co-7",
    year: 2013,
    role: "Coautor",
    roleKey: "coauthor",
    title: "rptA, a novel gene from Ensifer (Sinorhizobium) meliloti involved in conjugal transfer",
    authors: "Mariano Pistorio, Gonzalo A. Torres Tejerizo, María Florencia Del Papa, María de los Ángeles Giusti, Mauricio Lozano, Antonio Lagares",
    journal: "FEMS Microbiology Letters",
    details: "345(1):22–30",
    doi: "10.1111/1574-6968.12177",
    quartile: "Q2",
    citations: 18
  },
  {
    id: "pub-co-8",
    year: 2016,
    role: "Coautor",
    roleKey: "coauthor",
    title: "A consolidated analysis of the physiologic and molecular responses induced under acid stress in the legume-symbiont model-soil bacterium Sinorhizobium meliloti",
    authors: "Walter Draghi, María Del Papa, Christoph Hellweg, Steven Watt, Tony Watt, Aiko Barsch, Mauricio Lozano et al.",
    journal: "Scientific Reports",
    details: "6, 29278",
    doi: "10.1038/srep29278",
    quartile: "Q1",
    citations: 43
  },
  {
    id: "pub-co-9",
    year: 2017,
    role: "Coautor",
    roleKey: "coauthor",
    title: "A metabolomic approach to characterize the acid-tolerance response in Sinorhizobium meliloti",
    authors: "W. O. Draghi, M. F. Del Papa, A. Barsch, F. J. Albicoro, M. J. Lozano, A. Pühler, K. Niehaus, A. Lagares",
    journal: "Metabolomics",
    details: "13, 71",
    doi: "10.1007/s11306-017-1210-2",
    quartile: "Q2",
    citations: 22
  },
  {
    id: "pub-co-10",
    year: 2018,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Isolation, taxonomic analysis, and phenotypic characterization of bacterial endophytes present in alfalfa (Medicago sativa) seeds",
    authors: "J. L. López, F. Alvarez, A. Príncipe, M. E. Salas, M. J. Lozano, W. O. Draghi, E. Jofré, A. Lagares",
    journal: "Journal of Biotechnology",
    details: "267:55–62",
    doi: "10.1016/j.jbiotec.2017.12.020",
    quartile: "Q1",
    citations: 61
  },
  {
    id: "pub-co-11",
    year: 2021,
    role: "Coautor",
    roleKey: "coauthor",
    title: "The Two-Component System ActJK is Involved in Acid Stress Tolerance and Symbiosis in Sinorhizobium meliloti",
    authors: "Francisco J. Albicoro, Walter O. Draghi, María C. Martini, María E. Salas, Gonzalo A. Torres Tejerizo, Mauricio J. Lozano et al.",
    journal: "Journal of Biotechnology",
    details: "Vol. 329, pp. 80–91",
    doi: "10.1016/j.jbiotec.2021.01.006",
    quartile: "Q2",
    citations: 15
  },
  {
    id: "pub-co-12",
    year: 2022,
    role: "Coautor",
    roleKey: "coauthor",
    title: "ubiF is involved in acid stress tolerance and symbiotic competitiveness in Rhizobium favelukesii LPU83",
    authors: "María Carla Martini, Carolina Vacca, Gonzalo A. Torres Tejerizo, Walter O. Draghi, Mariano Pistorio, Mauricio J. Lozano, Antonio Lagares, María Florencia Del Papa",
    journal: "Brazilian Journal of Microbiology",
    details: "2022",
    doi: "10.1007/s42770-022-00780-8",
    quartile: "Q3",
    citations: 6
  },
  {
    id: "pub-co-13",
    year: 2023,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Genomic analysis of Sinorhizobium meliloti LPU63, an acid-tolerant and symbiotically efficient alfalfa nodulating rhizobia",
    authors: "Juan H. Cafiero, María Salvetti Casasco, Mauricio J. Lozano, Carolina Vacca, Silvina L. López García, Walter O. Draghi, Antonio Lagares, María F. Del Papa",
    journal: "Frontiers in Agronomy",
    details: "Vol. 5",
    doi: "10.3389/fagro.2023.1175524",
    quartile: "Q1",
    citations: 11
  },
  {
    id: "pub-co-14",
    year: 2023,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Diversity, Genomics and Symbiotic Characteristics of Sinorhizobia That Nodulate Desmanthus spp. in Northwest Argentina",
    authors: "Nicolás Emilio Zuber, Laura Viviana Fornasero, Sofía Agostina Erdozain Bagolín, Mauricio Javier Lozano, Juan Sanjuán, María Florencia Del Papa, Antonio Lagares",
    journal: "Biology",
    details: "12, 958",
    doi: "10.3390/biology12070958",
    quartile: "Q1",
    citations: 3
  },
  {
    id: "pub-co-15",
    year: 2026,
    role: "Coautor",
    roleKey: "coauthor",
    title: "Role of Tad Pili during the transition from Planktonic to Biofilm State in Bradyrhizobium diazoefficiens USDA 110",
    authors: "J. Iglesias, D. Colla, J. S. Serrangeli, M. J. Lozano, O. Falduti, D. Brignoli, I. Medici, M. J. Althabegoiti, A. R. Lodeiro, P. L. Abdian, N. Paczia, A. Becker, A. Soler-Bistué, J. Perez-Gimenez, E. J. Mongiardini",
    journal: "Journal of Bacteriology",
    details: "0:e00008-25",
    doi: "10.1128/jb.00008-25",
    quartile: "Q1",
    citations: 2
  }
];

export const BOOKS_AND_CHAPTERS = {
  books: [
    {
      year: 2022,
      title: "Trabajos prácticos Bioinformática 2021",
      authors: "Editado por Ferrelli, María Leticia; Lozano, Mauricio Javier; Parisi, Gustavo Daniel",
      publisher: "1a ed. — La Plata: Editorial Facultad de Ciencias Exactas (UNLP)",
      isbn: "ISBN 978-950-34-2180-2",
      doi: "10.35537/10915/145398"
    }
  ],
  chapters: [
    {
      year: 2010,
      title: "Horizontal Gene Transfer, Generalities and Lessons from Rhizobia",
      authors: "Torres Tejerizo G., Giusti M. A., Del Papa M. F., Lozano M. J., Draghi W. O., Jofre E., Lagares A., Pistorio M.",
      book: "Chapter 3 — Bacterial Populations: Basic and Applied Aspects of Their Structure and Evolution (Research Signpost)",
      editor: "Editor: Aníbal Lodeiro · pp. 37–59 · ISBN: 978-81-7895-486-8"
    },
    {
      year: 2013,
      title: "Aplicación de la tecnología RIVET (Recombination-based in vivo expression technology) a la caracterización molecular de la interacción simbiótica Sinorhizobium meliloti – Medicago spp.",
      authors: "Lozano M. J., Salas M. E., López J. L., Albicoro F. J., Del Papa M. F., Pistorio M., Lagares A.",
      book: "Microbiología Agrícola. Un aporte de la investigación en Argentina (2da Edición)",
      editor: "Editorial Universidad Nacional de Santiago del Estero · Editora: Ada Albanesi"
    },
    {
      year: 2015,
      title: "Búsqueda de nuevas enzimas con actividades de interés (¿por qué?, ¿para qué?, ¿cómo?): Minería de nuevas actividades naturales. Ingeniería de proteínas hacia la creación de enzimas de diseño",
      authors: "M. J. Lozano, A. Lagares",
      book: "Catálisis Enzimática, Fundamentos Químicos de la Vida (Libros de Cátedra, FCE-UNLP)",
      editor: "Coordinador: Aníbal R. Lodeiro · pp. 159–169"
    }
  ],
  preprints: [
    { year: 2026, title: "Scan Cluster: A versatile database-independent prediction tool for multi-genome identification of homologous gene clusters", authors: "Ezequiel G. Mogro, Abril L. Pagnutti, Gonzalo Zapata, Mauricio J. Lozano", doi: "10.64898/2026.04.29.721675", server: "bioRxiv" },
    { year: 2025, title: "ColabPCR: A validated Google Colaboratory Notebook for Reproducible and Precise Primer Design", authors: "Mauricio J. Lozano et al.", doi: "10.64898/2025.12.23.696274", server: "bioRxiv (Publicado 2026)" },
    { year: 2025, title: "Role of Tad Pili during the transition from Planktonic to Biofilm State in Bradyrhizobium diazoefficiens USDA 110", authors: "J. A. Iglesias et al.", doi: "10.1101/2025.01.14.633045", server: "bioRxiv (Publicado 2026)" },
    { year: 2025, title: "A Survey of Annotated smORF-Encoded Polypeptides in Bacteria Interacting with Eukaryotic Hosts", authors: "Gonzalo Zapata et al.", doi: "10.22541/au.173640902.21179073/v1", server: "Authorea (Publicado 2025)" },
    { year: 2024, title: "Identification and functional analysis of recent IS transposition events in rhizobia", authors: "Ezequiel G. Mogro et al.", doi: "10.1101/2024.03.21.586147", server: "bioRxiv (Publicado 2024)" },
    { year: 2023, title: "Improved detection and phylogenetic analysis of plant proteins containing LysM domains", authors: "Dardo Dallachiesa, O. Mario Aguilar, Mauricio J. Lozano", doi: "10.1101/2023.06.21.545963", server: "bioRxiv (Publicado 2023)" },
    { year: 2022, title: "Identification of Ensifer meliloti genes required for survival during peat-based bioinoculant maturation by STM-seq", authors: "Mauricio J. Lozano et al.", doi: "10.1101/2022.09.19.508585", server: "bioRxiv (Publicado 2023)" },
    { year: 2021, title: "Analysis of SARS-CoV-2 synonymous codon usage evolution throughout the COVID-19 pandemic", authors: "Ezequiel G. Mogro, Daniela Bottero, Mauricio J. Lozano", doi: "10.1101/2021.12.17.472912", server: "bioRxiv (Publicado 2022)" },
    { year: 2020, title: "Easy identification of insertion sequence mobilization events in related bacterial strains with ISCompare", authors: "E. G. Mogro, N. Ambrosis, M. J. Lozano", doi: "10.1101/2020.10.16.342287", server: "bioRxiv (Publicado 2021)" },
    { year: 2018, title: "Increased oxidative stress tolerance by Superoxide dismutase overexpression in Mesorhizobium loti", authors: "Pablo Javier Gonzalez, Mauricio Javier Lozano, Hernán Ramiro Lascano, Antonio Lagares, Mariana Noemí Melchiorre", doi: "10.1101/363556", server: "bioRxiv (Publicado en RIA 2024)" }
  ]
};

export const EDUCATION = {
  degrees: [
    {
      level: "Posgrado · Doctorado",
      title: "Doctor de la Facultad de Ciencias Exactas",
      institution: "Universidad Nacional de La Plata (UNLP)",
      date: "30/04/2010",
      grade: "Sobresaliente — 10 (Diez)",
      detail: "Tesis: “Desarrollo, construcción y validación de Herramientas RIVET (Recombination-Based In Vivo Expression Technology) para la identificación de genes de rizobio inducidos durante condiciones específicas de la vida libre, o la simbiosis”. Director: Dr. Antonio Lagares."
    },
    {
      level: "Grado Universitario",
      title: "Bioquímico (Plan 1980)",
      institution: "Facultad de Ciencias Exactas — UNLP",
      date: "18/05/2004",
      grade: "Promedio: 8,56 (sin aplazos) / 8,08 (con aplazos)",
      detail: "Promedio histórico Plan 80: 7,58 (sin aplazos). Duración: 7 años, 5 meses (histórica: 9 años, 3 meses)."
    }
  ],
  stays: [
    {
      period: "29/11/2022 – 01/03/2023",
      place: "EMBL-EBI (European Bioinformatics Institute), Hinxton, Reino Unido",
      lab: "Laboratorio del Dr. Alex Bateman · Proyecto Marie Curie RISE REFRACT",
      topic: "Caracterización de sesgos en el uso de codones de adhesinas fibrilares en bacterias."
    }
  ],
  fellowships: [
    { type: "Posdoctoral", org: "CONICET", period: "01/05/2010 – 01/12/2013", place: "IBBM, FCE-UNLP (por concurso)" },
    { type: "Doctoral", org: "CONICET", period: "01/04/2005 – 31/03/2010", place: "IBBM, FCE-UNLP (por concurso)" },
    { type: "Doctoral", org: "ANPCyT", period: "01/09/2004 – 31/03/2005", place: "IBBM, FCE-UNLP (por concurso)" },
    { type: "Viaje / Congreso", org: "MPMI-2014", period: "06–10/07/2014", place: "Rodas, Grecia (USD 1.000, por concurso)" },
    { type: "Viaje / Curso", org: "UNU-BioLAC / BioFag", period: "03–10/11/2009", place: "IVIC, Venezuela (por concurso)" }
  ],
  courses: [
    "“Bases moleculares de la interacción microorganismo-hospedador en sistemas vegetales y animales” (CABBIO, IBBM-UNLP, 2004, 80 hs)",
    "“Tópicos en espectrometría de masas” (Dra. Rosa Erra Balsels, Dpto. Química Orgánica, UBA, 60 hs)",
    "“La enseñanza de las Ciencias en la Universidad. Viejos y nuevos problemas” (Prof. Luciana Garatte, FCE-UNLP, 50 hs · Calif: 10)",
    "“Seminarios de biología molecular avanzada” (Dr. Aníbal Lodeiro, IBBM-UNLP, 48 hs · Calif: 9)",
    "“Microscopía electrónica de barrido de alto voltaje y presión variable” (CRIBABB, Bahía Blanca, 2006, 24 hs · Calif: 10)",
    "“El trabajo con material radiactivo y recomendaciones para la radioprotección” (Dra. Miriam R. Wald, 2007, 32 hs · Calif: 9)",
    "“Nuevas Biotecnologías Asociadas a la Producción de Biofertilizantes para la Agricultura” (IVIC, Venezuela, 2009, Beca UNU-BioLAC)"
  ]
};

export const TEACHING_AND_CAREER = {
  researcherCareer: {
    position: "Investigador Adjunto CONICET",
    entry: "Ingreso como Investigador Asistente: 09/08/2013 (Res. D Nº 2824 / Alta 1719/14)",
    promotion: "Promoción a Investigador Adjunto: Octubre 2023",
    place: "IBBM – CONICET – Facultad de Ciencias Exactas, UNLP",
    incentiveCategory: "Categoría Docente-Investigador: III (Ingreso 2011)"
  },
  undergrad: [
    { role: "Jefe de Trabajos Prácticos (JTP)", dept: "Área de Bioquímica y Biología Molecular, FCE-UNLP", period: "01/08/2012 – actualidad", detail: "Dedicación simple (con extensiones transitorias a semi-exclusiva 11/2012–05/2013 y exclusiva 06/2013–04/2014). Cargo vigente actual." },
    { role: "Ayudante Diplomado Ordinario", dept: "Área de Bioquímica y Biología Molecular, FCE-UNLP", period: "01/03/2009 – 2025", detail: "Con licencia desde 01/08/2012 por cargo de JTP; renuncia al cargo en 2025." },
    { role: "Ayudante Diplomado (Interino / Transitorio)", dept: "Área de Bioquímica y Biología Molecular, FCE-UNLP", period: "11/2006 – 03/2009", detail: "Sucesivas designaciones por orden de méritos (exp. 700-002336, 700-012104, 700-12436)." }
  ],
  postgrad: [
    { course: "Taller de Aplicaciones Avanzadas de Bioinformática", program: "Especialización en Bioinformática UNLP (FCE – Fac. Informática)", period: "2025 – actualidad", role: "Profesor" },
    { course: "Taller de Aplicaciones Básicas de Bioinformática", program: "Especialización en Bioinformática UNLP (FCE – Fac. Informática)", period: "2023 – actualidad", role: "Profesor (70 hs)" },
    { course: "Microomics: Uso de técnicas ómicas en microbiología molecular", program: "Universidad Nacional de Río Cuarto", period: "04–09/08/2019", role: "Docente de práctica (20 hs)" },
    { course: "Taller de análisis comparativo de genomas microbianos — Pangenómica y filoinformática", program: "FCE-UNLP (Prof. Pablo Vinuesa, UNAM / Dr. A. Lagares)", period: "02–06/07/2018", role: "Organizador y docente de práctica (20 hs)" },
    { course: "Aproximaciones multiómicas para el estudio de interacciones microorganismo-hospedador", program: "FCE-UNLP (Resp. Dr. A. Lagares)", period: "24–29/10/2016", role: "Organizador y docente teoría/práctica (8 hs)" }
  ]
};

export const HUMAN_RESOURCES = {
  phdTheses: [
    { student: "Mogro, Ezequiel G.", period: "2018 – 2024", role: "Director (codir. Walter O. Draghi)", title: "Mejoramiento de biofertilizantes para la agricultura: Estrategias para el mejoramiento de la supervivencia de Sinorhizobium meliloti en preparaciones de bioinoculantes y de su competitividad por la colonización temprana de raíces de Alfalfa", place: "IBBM – FCE-UNLP – CONICET" },
    { student: "Dallachiesa, Dardo", period: "2021 – 2026", role: "Codirector (Dir. O. Mario Aguilar)", title: "La asociación fijadora de nitrógeno en la diversidad de leguminosas de interés para la alimentación humana: Estudio in silico de genes simbióticos en poroto, lenteja y garbanzo", place: "IBBM – FCE-UNLP – CONICET" },
    { student: "Pagnutti, Abril", period: "2021 – en desarrollo", role: "Codirector (Dir. Antonio Lagares)", title: "Plasticidad estructural y expresión génica del plasmidoma críptico de Sinorhizobium meliloti simbionte de alfalfa: Caracterización evolutiva y funcional del compartimento genómico adaptativo", place: "IBBM – FCE-UNLP – CONICET" },
    { student: "Zapata, Gonzalo", period: "2023 – en desarrollo", role: "Director", title: "Identificación y caracterización de pequeños marcos de lectura abiertos (smORFs) en microorganismos asociados con huéspedes eucariontes", place: "IBBM – FCE-UNLP – CONICET" },
    { student: "Algañaras, Macarena", period: "2024 – 2026", role: "Codirector (Dir. Alejandra Bosch)", title: "Búsqueda a escala genómica de marcadores moleculares asociados a la adaptación y persistencia de organismos del Complejo Burkholderia cepacia en el tracto respiratorio de niñxs con fibrosis quística", place: "CINDEFI / IBBM – UNLP" },
    { student: "Molfesa Kaczoruk, Carlos Ulises", period: "2026 – en desarrollo", role: "Codirector (Dir. A. Lagares, W. O. Draghi)", title: "Reprogramación metabólica de fenotipos ATR(+) en Sinorhizobium meliloti, simbionte de alfalfa", place: "IBBM – FCE-UNLP – CONICET" }
  ],
  specializationWorks: [
    { student: "Algañaras, Macarena", period: "2025 – 2026", role: "Director", title: "PICCIS (Plasmid Identification Characterization Clusterization Interpretation Scoring): Una Herramienta Integral para el Análisis de Plásmidos Bacterianos" },
    { student: "Zapata, Gonzalo", period: "2025 – en desarrollo", role: "Director", title: "smORFeus, revelando información oculta en proteomas de B. pertussis" }
  ],
  undergradTheses: [
    { student: "Daiana Escanciano", period: "2014 – 2015", role: "Directora/Director", title: "Búsqueda e identificación de genes de Sinorhizobium meliloti expresados diferencialmente en condiciones de estrés abiótico por medio de la tecnología RIVET", grade: "Defensa 31/03/2015 · Calif: 10" },
    { student: "Mogro, Ezequiel G.", period: "2015 – 2017", role: "Director", title: "Caracterización fenotípica de mutantes de Sinorhizobium meliloti afectados en la colonización de raíces de Medicago sativa", grade: "IBBM – FCE-UNLP" },
    { student: "Juan Marcelo Devida", period: "2016 – 2017", role: "Codirector / Tutor", title: "Estudio sobre el rol de genes metabólicos de Sinorhizobium meliloti en la colonización rizosférica de su planta huésped Medicago sativa", grade: "Defensa 30/03/2017 · Calif: 10" },
    { student: "Macarena Alonso", period: "2018 – 2021", role: "Codirector", title: "Lic. en Biotecnología y Biología Molecular, FCE-UNLP", grade: "Calif: 10" },
    { student: "Abril Pagnutti", period: "2020 – 2021", role: "Codirector", title: "Lic. en Biotecnología y Biología Molecular, FCE-UNLP", grade: "Calif: 10" },
    { student: "Octavio Ellehoj", period: "2026", role: "Codirector (Dir. Bibiana Copotelli)", title: "Caracterización genómica y funcional de bacterias degradadoras de hidrocarburos y productoras de biosurfactantes aisladas de la Cuenca Petrolífera Neuquina", grade: "Calif: 10 (CINDEFI-UNLP)" }
  ],
  fellowshipsDirected: [
    { student: "Mogro, Ezequiel G.", period: "2024 – 2027", type: "Beca Postdoctoral CONICET", role: "Director", topic: "Desarrollo de recursos bioinformáticos para la búsqueda de genes involucrados en simbiosis y promoción del crecimiento vegetal." },
    { student: "Dallachiesa, Dardo", period: "2025 – 2027", type: "Beca Finalización Doctorado CONICET", role: "Director", topic: "Estudio in silico de genes simbióticos en poroto, lenteja y garbanzo." },
    { student: "Algañaras, Macarena", period: "2025 – 2027", type: "Beca Finalización Doctorado CONICET", role: "Codirector (Dir. A. Bosch)", topic: "Marcadores moleculares en Complejo Burkholderia cepacia en fibrosis quística." },
    { student: "Ellehoj, Octavio", period: "2025", type: "Beca de Entrenamiento CIC (BENTRE25)", role: "Codirector (Dir. B. Copotelli)", topic: "Biosurfactantes y Quorum Sensing en degradación de PAH." },
    { student: "Zapata, Gonzalo", period: "2023 – 2026", type: "Beca Doctoral PICT2021-0168", role: "Director", topic: "smORFs en microorganismos asociados con huéspedes eucariontes." },
    { student: "Zapata, Gonzalo", period: "2022 – 2023", type: "PIDEI 2022 (UNLP-Exactas)", role: "Director", topic: "Distribución de smORFs en Sinorhizobium, Bradyrhizobium y Rhizobium." },
    { student: "Pagnutti, Abril", period: "2021 – 2026", type: "Beca Doctoral CONICET", role: "Codirector (Dir. A. Lagares)", topic: "Plasticidad estructural y expresión génica del plasmidoma críptico de S. meliloti." },
    { student: "Mogro, Ezequiel G.", period: "2021 – 2023", type: "Beca Finalización Doctorado CONICET", role: "Director", topic: "Mejoramiento de biofertilizantes y competitividad temprana de S. meliloti." }
  ]
};

export const GRANTS = {
  director: [
    { code: "PICT-2021-GRF-TII-00168", title: "Identificación y caracterización de pequeños marcos de lectura abiertos (smORFs) en microorganismos asociados con huéspedes eucariontes", org: "ANPCyT — Equipo de Trabajo de Reciente Formación Trayecto II", duration: "4 años", amount: "ARS 4.546.080", role: "Director" },
    { code: "PICT-2016-0171", title: "Estrategias para el mejoramiento de la competitividad de Sinorhizobium meliloti por la colonización temprana de raíces de Alfalfa", org: "ANPCyT — Equipo de Trabajo de Reciente Formación", duration: "3 años", amount: "ARS 409.000", role: "Director" },
    { code: "PICT-2011-2500", title: "Aplicación de la tecnología RIVET a la caracterización molecular de la interacción simbiótica S. meliloti – Medicago spp.", org: "ANPCyT", duration: "2 años", amount: "ARS 50.000", role: "Director" },
    { code: "Subsidio Jóvenes Investigadores 2011", title: "Resolución Nº 1155", org: "UNLP", duration: "1 año", amount: "ARS 3.000", role: "Director" }
  ],
  coDirectorOrResponsible: [
    { code: "Proyecto 11/X1019", title: "Búsqueda y estudio de determinantes bacterianos involucrados en la simbiosis fijadora de nitrógeno con alfalfa mediante aproximaciones multiómicas", org: "UNLP (2024–2027)", role: "Codirector (Dir. G. A. Torres Tejerizo)", amount: "~ARS 3.500.000" },
    { code: "PICT 2021-0118 GRFTII", title: "Determinantes moleculares del fenotipo ácido-tolerante (ATR) de Sinorhizobium meliloti, simbionte de alfalfa", org: "ANPCyT (2023 · 4 años)", role: "Investigador del Grupo Responsable (Dir. W. Draghi)", amount: "ARS 4.329.600" },
    { code: "PIP 2021-2023 GI 11220200100616CO", title: "Rol de los lípidos de membrana en la defensa al estrés ácido de Sinorhizobium meliloti", org: "CONICET (2021–2023)", role: "Co-Titular (Dir. W. O. Draghi)", amount: "ARS 1.180.000" },
    { code: "P-UE 22920160100090CO", title: "Desarrollo de bioproductos para la promoción de la sanidad vegetal y humana", org: "CONICET (2017–2021)", role: "Investigador Responsable (Dir. A. Lagares)", amount: "ARS 5.000.000" },
    { code: "PICT 2016-0561", title: "Caracterización funcional y molecular de marcadores de adaptación y de tolerancia a la acidez en Sinorhizobium meliloti", org: "ANPCyT (2017–2020)", role: "Investigador del Grupo Responsable (Dir. W. Draghi)", amount: "—" },
    { code: "PIP 0420", title: "La simbiosis fijadora de nitrógeno S. meliloti-alfalfa: determinantes genéticos de competitividad temprana (STM y NGS)", org: "CONICET (2015–2017)", role: "Investigador Responsable (Dir. A. Lagares)", amount: "ARS 475.000" }
  ],
  internationalAndParticipant: [
    { code: "HORIZON-MSCA-2023-SE (101182949)", title: "IDPfun2 — Intrinsically Disordered Proteins", org: "Unión Europea (10/2024–10/2028) · Dir. Silvio Tosatto", role: "Investigador participante" },
    { code: "Marie Curie RISE — REFRACT", title: "Repeat protein Function Refinement, Annotation and Classification of Topologies", org: "Comisión Europea (4 años · € 2.3M)", role: "Investigador participante (Estadía EMBL-EBI)" },
    { code: "FP7 KBBE-2007-3-3-05", title: "Metagenomics for Bioexploration. Tools and Application", org: "Unión Europea (2009 · 5 años · € 5.999.991)", role: "Participante" },
    { code: "MinCyT–DAAD (DA/12/08)", title: "Uso de tecnologías de alta capacidad de procesamiento para identificación de genes de colonización temprana", org: "Cooperación Argentina–Alemania (2013–2014)", role: "Participante" },
    { code: "PICT 2019-01021 / PICT 2017-2022 / PICT 2015-2452 / PICT 2012-1719 / PICT 2008-0736 / PICT 2005-31937 / PICT 2000-9834", title: "Proyectos ANPCyT sobre microbiomas endofíticos, biofertilizantes, moviloma plasmídico y tolerancia ácida", org: "ANPCyT (Dir. A. Lagares)", role: "Participante" },
    { code: "UNLP (11/X872, 11/X855, PPID 14/X688, X568, 11/X449) & PIP 5701", title: "Proyectos acreditados UNLP y CONICET en simbiosis rizobio-leguminosa, microbiota de vid y plásmidos", org: "UNLP / CONICET", role: "Participante" }
  ]
};

export const MANAGEMENT = {
  university: [
    { role: "Miembro Titular del Comité de Gestión Académica", org: "Carrera de Especialización en Bioinformática, UNLP", period: "31/03/2022 – actualidad" },
    { role: "Miembro de Comisión Asesora Técnica (CAI)", org: "Depto. de Ciencias Biológicas, FCE-UNLP (evaluación de informes de mayor dedicación)", period: "2015 – 2020" },
    { role: "Consejero Alumno Titular", org: "Consejo Departamental del Depto. de Ciencias Biológicas, FCE-UNLP", period: "05/2002 – 07/2003" }
  ],
  events: [
    { role: "Miembro del Comité Técnico", event: "V Congreso Argentino de Microbiología Agraria y Ambiental (CAMAyA 2021), La Plata", detail: "Desarrollo de web del congreso, envío de resúmenes/pósters, plataforma online y salas." },
    { role: "Miembro del Comité Organizador", event: "Curso de Postgrado: Taller de análisis comparativo de genomas microbianos — Pangenómica y filoinformática", detail: "FCE-UNLP, 02–06/07/2018." },
    { role: "Miembro del Comité Organizador", event: "Curso de Postgrado: Aproximaciones multiómicas para el estudio de interacciones microorganismo-hospedador", detail: "FCE-UNLP, 24–29/10/2016." },
    { role: "Miembro del Comité Organizador", event: "Reunión Red AgroMicroBios (CYTED) y Taller AgroMicrobiología", detail: "La Plata, 20–23/10/2015." },
    { role: "Equipo de Soporte", event: "International Plasmid Biology Conference 2010", detail: "Bariloche, Argentina." }
  ],
  peerReview: [
    { year: "2026", journal: "MDPI Viruses (viruses-4172337)" },
    { year: "2025", journal: "Ecological Genetics and Genomics (EGG-D-25-00183)" },
    { year: "2024", journal: "Bioinformatics (BIOINF-2023-2432 & R1)" },
    { year: "2022", journal: "Wellcome Trust — Peer Review de Proyecto ID (226518/Z/22/Z)" },
    { year: "2022", journal: "MEEGID — Infection, Genetics and Evolution (MEEGID-D-22-00223)" },
    { year: "2022", journal: "MDPI Biology (biology-1717436)" },
    { year: "2019–2020", journal: "PLOS ONE (PONE-D-19-24359 & R1)" }
  ],
  juries: [
    { type: "Tesis Doctoral", detail: "Nahuel Escobedo (UNQ, Mayo 2026) — “Análisis de la diversidad conformacional en proteínas homoligoméricas”." },
    { type: "Tesis Doctoral", detail: "Guillermo Benitez (UNQ, Julio 2023) — “Desarrollo de métodos bioinformáticos para la caracterización estructural y funcional de proteínas ancestrales”." },
    { type: "Concursos Docentes", detail: "Jurado de Profesor Titular Ordinario (2020), JTP y AD (2013) por claustro graduados, Profesor (claustro estudiantil), y Comisión Asesora Prof. Emérito Dr. Víctor Romanowski (FCE-UNLP)." },
    { type: "Trabajos Finales de Grado", detail: "Jurado de 5 trabajos finales de Lic. en Biotecnología y Biología Molecular (FCE-UNLP): V. Martínez (2016), R. González (2018), J. Galarza (2021), F. O. Musso (2023), J. Griffin (2025)." }
  ],
  societiesAndExtension: [
    "SAMIGE — Asociación Civil de Microbiología General (desde 2017)",
    "IS-MPMI — International Society for Molecular Plant-Microbe Interactions (2013–2016)",
    "Extensión UNLP: “Las infecciones hospitalarias: bases genéticas para el estudio epidemiológico” (2007–2009)",
    "Extensión UNLP: “Diabetes mellitus gestacional (DMG) en La Plata: detección precoz” (2003)"
  ]
};

export const SOFTWARE_TOOLS = [
  { name: "ISCompare", lang: "Python 3", desc: "Identificación de secuencias de inserción (IS) diferencialmente localizadas en genomas bacterianos completos o en borrador.", url: "https://github.com/maurijlozano/ISCompare" },
  { name: "ColabPCR", lang: "Google Colab / Python", desc: "Notebook validado para diseño reproducible y preciso de primers con Primer3, análisis off-target vía BLASTn y sitios de restricción.", url: "https://github.com/maurijlozano" },
  { name: "Scan Cluster", lang: "Python / HMMER / BLAST", desc: "Predicción independiente de base de datos para identificación multi-genoma de clústeres génicos homólogos.", url: "https://github.com/maurijlozano" },
  { name: "ArchMMer", lang: "Python / HMMER", desc: "Búsqueda de proteínas con arquitecturas de dominios definidas mediante InterPro (PFAM, CATH, TIGR, PANTHER) o HMMs propios.", url: "https://github.com/maurijlozano" },
  { name: "CUBES & CUBACR", lang: "Bioinformática / Scripts", desc: "Paquetes para el estudio evolutivo del sesgo de uso de codones (RSCU, análisis de correspondencia) en genomas núcleo y regiones conservadas/variables.", url: "https://github.com/maurijlozano" },
  { name: "STM-seq-count", lang: "Perl / NGS", desc: "Pipeline de conteo de etiquetas de transposones mini-Tn5 en librerías de secuenciación masiva (STM-NGS).", url: "https://github.com/maurijlozano" },
  { name: "DomPhy & JOBI", lang: "Colab / Jupyter", desc: "Notebooks para búsqueda, alineamiento y filogenia de dominios proteicos (DomPhy) y búsqueda de ortólogos por BLAST bidireccional + MCL (JOBI).", url: "https://github.com/maurijlozano" },
  { name: "Web & Traducción", lang: "Web / EnzLab", desc: "Desarrollo de web y base de datos AgroMicroBiosDB (UNLP) y traducción oficial al español del simulador de cinética enzimática EnzLab.", url: "https://agromicrobios.biol.unlp.edu.ar" }
];

export const AWARDS = [
  { year: 2016, title: "Premio al Mejor Póster", event: "III Taller Latinoamericano de PGPR — Pucón, Chile", work: "Identificación de determinantes genéticos involucrados en la supervivencia de Sinorhizobium meliloti durante la maduración de inoculantes comerciales." },
  { year: 2010, title: "Premio al Mejor Póster — Área Ecología y Evolución", event: "International Plasmid Biology Conference 2010 — Bariloche, Argentina", work: "Sequencing and analysis of pLPU83a, an accessory plasmid of a broad host range Rhizobium sp. LPU83." },
  { year: 2009, title: "4º Entrega Premios Bernardo Leicach – BIAGRO (1er Premio Cat. B)", event: "XXIV Reunión Latinoamericana de Rizobiología — La Habana, Cuba", work: "Factores de nodulación del Rhizobium sp. LPU83: estructura genética y química." }
];

// 88 Presentaciones en Congresos (CURRICULUM MJL.doc.docx)
export const CONFERENCES = [
  { n: 88, year: 2026, event: "XV CAB2C Congreso Argentino de Bioinformática y Biología Computacional", place: "CABA, Argentina", mode: "Póster", title: "Beyond Annotation: A Curated Proteomic and Bioinformatic Approach to Map the Small Protein Universe of Bordetella pertussis", authors: "Zapata G, Bottero D, Hozbor D, Lozano M" },
  { n: 87, year: 2026, event: "XV CAB2C Congreso Argentino de Bioinformática y Biología Computacional", place: "CABA, Argentina", mode: "Póster", title: "The Evolution of Disorder: From Prokaryotes to Eukaryotes in Universally Conserved Proteins", authors: "Zapata G, Erdős G, Dosztányi Z, Lagares A, Lozano M" },
  { n: 86, year: 2026, event: "XV CAB2C Congreso Argentino de Bioinformática y Biología Computacional", place: "CABA, Argentina", mode: "Charla corta", title: "Protein intrinsic disorder is associated with replicon location in the multipartite prokaryotic genome of Sinorhizobium meliloti", authors: "Pagnutti AL, Zapata G, Erdozain Bagolín SA, Fornasari MS, Parisi GD, Andrade MA, Lozano MJ, Lagares A" },
  { n: 85, year: 2026, event: "XV CAB2C Congreso Argentino de Bioinformática y Biología Computacional", place: "CABA, Argentina", mode: "Póster", title: "Comparative Evaluation of Pathway Topology Analysis Methods for Reactome, with a Focus on Intrinsically Disordered Proteins", authors: "Algañaras M, Gong C, Hermjakob H, Lozano MJ, Bosch A, Ragueneau E" },
  { n: 84, year: 2026, event: "VIII Congreso Argentino de Fibrosis Quística", place: "Argentina", mode: "Actas", title: "Caracterización Integral de la fisiopatología de la mucosa rectal en personas con Fibrosis Quística homocigotas ΔF508", authors: "Algañarás M, Lozano MJ, Ragueneau E, Hermjakob H, Bosch A" },
  { n: 83, year: 2026, event: "Congreso de la Sociedad Argentina de Microbiología General (SAMIGE)", place: "Argentina", mode: "Actas", title: "PICCIS (Plasmid Identification, Characterization, Clusterization, Interpretation, and Scoring): a comprehensive tool for bacterial plasmids", authors: "Algañarás M, Lozano MJ, Bosch A" },
  { n: 82, year: 2026, event: "16th International Association for Plant Biotechnology Congress", place: "Saskatoon, Canadá", mode: "Congreso", title: "Optimizing recombinant protein production in Daucus carota suspension cultures: the role of host-specific genetic elements", authors: "Peña EJ, Dallachiesa D, Beihammer G, Schwestka J, Koenig-Beihammer J, Marmisolle F, Lozano MJ" },
  { n: 81, year: 2025, event: "XXXII Reunión Latinoamericana de Rizobiología (RELAR)", place: "La Plata, Argentina", mode: "Congreso", title: "Identificación de clusters de genes asociados a simbiosis y fijación de nitrógeno en cepas de rizobios mediante Scan Cluster", authors: "Mogro EG, Zapata G, Pagnutti AL, Dallachiesa D, Lozano MJ" },
  { n: 80, year: 2025, event: "VI Congreso Nacional de Ciencia y Tecnología Ambiental", place: "Mar del Plata, Argentina", mode: "Póster", title: "Análisis genómico y funcional de un aislado ambiental productor de biosurfactantes, Pseudomonas aeruginosa VM4", authors: "Ellehoj O, Macchi M, Lozano MJ, Coppotelli BM" },
  { n: 79, year: 2025, event: "IDPfun2 and IDP2Biomed Conference", place: "Padua, Italia", mode: "Póster", title: "Topology-Driven Pathway Analysis in Reactome: Expanding Tools for IDP Research", authors: "Algañaras M, Gong C, Hermjakob H, Lozano MJ, Bosch A, Ragueneau E" },
  { n: 78, year: 2025, event: "1st IDPfun2 Conference", place: "CABA, Argentina", mode: "Póster", title: "Prokaryotic IDPs and Genetic Language: Adaptive Strategies for Evolution and Function", authors: "Pagnutti AL, Lozano MJ, Lagares A" },
  { n: 77, year: 2025, event: "1st IDPfun2 Conference", place: "CABA, Argentina", mode: "Póster", title: "Disorder Prediction in Burkholderia contaminans Proteins Using Computational Methods", authors: "Algañarás M, Lozano MJ, Bosch A" },
  { n: 76, year: 2025, event: "1st IDPfun2 Conference", place: "CABA, Argentina", mode: "Póster", title: "Structural Traits of smORF-Encoded Peptides: Disorder Propensity and secondary structure", authors: "Zapata G, Lozano MJ" },
  { n: 75, year: 2024, event: "XIV Congreso Argentino de Bioinformática y Biología Computacional (CAB2C)", place: "La Plata, Argentina", mode: "Póster", title: "A study on the codon usage bias of arenavirus common genes", authors: "Thomas PD, Ferrer MF, Lozano MJ, Gómez RM" },
  { n: 74, year: 2024, event: "CAAM 2024 — Congreso Asociación Argentina de Microbiología", place: "Buenos Aires, Argentina", mode: "Póster", title: "Sistema flagelar de Bradyrhizobium elkanii", authors: "Llanos F, Lozano M, Balda R, Sandoval T, Lodeiro A, Althabegoiti MJ" },
  { n: 73, year: 2024, event: "CAAM 2024 — Congreso Asociación Argentina de Microbiología", place: "Buenos Aires, Argentina", mode: "Póster", title: "Perspectiva genómica de la persistencia de Burkholderia contaminans en una infección pulmonar crónica en fibrosis quística", authors: "Algañarás M, Lozano M, Bosch A" },
  { n: 72, year: 2024, event: "CAAM 2024 — Congreso Asociación Argentina de Microbiología", place: "Buenos Aires, Argentina", mode: "Póster", title: "Relevamiento de smORFs conservados evolutivamente en el pangenoma de bacterias asociadas a huéspedes eucariotas", authors: "Zapata G, Lozano MJ" },
  { n: 71, year: 2024, event: "VII Congreso Argentino de Fibrosis Quística", place: "Córdoba, Argentina", mode: "Congreso", title: "Relevancia de los plásmidos en la evolución y adaptación de Burkholderia contaminans en infección pulmonar crónica en fibrosis quística", authors: "Algañarás M, Lozano M, León B, Yantorno O, Cardona S, Bosch A" },
  { n: 70, year: 2023, event: "XVIII Congreso SAMIGE", place: "Chapadmalal, Argentina", mode: "Congreso", title: "Plasmid diversity and functional insights in Burkholderia contaminans isolates from clinical and environmental niches", authors: "Algañarás M, Leon B, Yantorno O, Lozano MJ, Bosch A" },
  { n: 69, year: 2023, event: "ISME LAT 2023", place: "Bernal, Argentina", mode: "Congreso", title: "Exploring Phenotypic and Genomic Adaptation Strategies of Burkholderia contaminans for Persistence in Hemodialysis Unit Water Tanks", authors: "Figoli CB, Algañarás M, Leon B, Leguizamón M, Lozano MJ, Yantorno O, Serra DO, Bosch A" },
  { n: 68, year: 2023, event: "ISME LAT 2023", place: "Bernal, Argentina", mode: "Congreso", title: "Evidence of fitness cost upon plasmid acquisition in Sinorhizobium meliloti", authors: "Pagnutti AL, Erdozain Bagolín SA, Lozano MJ, Lagares A" },
  { n: 67, year: 2023, event: "ISME LAT 2023", place: "Bernal, Argentina", mode: "Congreso", title: "Estrategias para el mejoramiento de la competitividad de Sinorhizobium meliloti por la colonización temprana de raíces de alfalfa", authors: "Mogro EG, Draghi WO, Lozano MJ" },
  { n: 66, year: 2023, event: "INCREASE Annual Meeting", place: "Gatersleben, Alemania", mode: "Oral", title: "Improved detection and phylogenetic analysis of plant LysM domain containing proteins", authors: "Dallachiesa D, Aguilar OM, Lozano MJ" },
  { n: 65, year: 2022, event: "Congreso SAIB 2022", place: "Mendoza, Argentina", mode: "Congreso", title: "Phylogenetic analysis of early symbiotic genes from bean, lentil and chickpea", authors: "Dallachiesa D, Lozano MJ, Aguilar OM" },
  { n: 64, year: 2022, event: "Congreso SAIB 2022", place: "Mendoza, Argentina", mode: "Congreso", title: "Bioinformatic analysis of LysM domains from plant receptor kinases", authors: "Dallachiesa D, Aguilar OM, Lozano MJ" },
  { n: 63, year: 2021, event: "XIV Congreso SAMIGE", place: "Buenos Aires, Argentina", mode: "Congreso", title: "Cambios genéticos que sustentan el fenotipo de movilidad aumentada en Bradyrhizobium diazoefficiens", authors: "Althabegoiti MJ, Lozano MJ, Alvarez F, Dardis C, López Guerra G, Mongiardini E, Quelas JI, Lodeiro A" },
  { n: 62, year: 2021, event: "Congreso Conjunto SAIB-SAMIGE", place: "Virtual", mode: "Congreso", title: "The genetic language in prokaryotes. Evidences of an ancestral search for more efficient and accurate textual forms", authors: "López JL, Lozano MJ, Pagnutti AL, Lagares A" },
  { n: 61, year: 2021, event: "V Congreso Argentino de Microbiología Agrícola y Ambiental (CAMAyA)", place: "Virtual — La Plata", mode: "Congreso", title: "Sesgo en el uso de codones del plasmidoma críptico de Sinorhizobium meliloti, simbionte de alfalfa", authors: "Pagnutti AL, Lozano MJ, Lagares A" },
  { n: 60, year: 2021, event: "V Congreso Argentino de Microbiología Agrícola y Ambiental (CAMAyA)", place: "Virtual — La Plata", mode: "Congreso", title: "Análisis de la colonización rizosférica y endofítica en el modelo Medicago sativa-Pantoea sp.", authors: "Erdozain Bagolín S, Zuber NE, Lozano MJ, López JL, Lagares A" },
  { n: 59, year: 2021, event: "V Congreso Argentino de Microbiología Agrícola y Ambiental (CAMAyA)", place: "Virtual — La Plata", mode: "Congreso", title: "Análisis del perfil de localización diferencial de secuencias de inserción en rizobios", authors: "Mogro EG, Lozano MJ" },
  { n: 58, year: 2021, event: "XXX Reunión Latinoamericana de Rhizobiología (RELAR)", place: "Virtual Internacional", mode: "Congreso", title: "Genome sequence of Sinorhizobium meliloti LPU63, an acid-tolerant and symbiotically efficient alfalfa-nodulating rhizobia", authors: "Cafiero JH, Salvetti M, Lozano M, Vacca C, Lagares A, Del Papa MF" },
  { n: 57, year: 2020, event: "ISME Unity in Diversity", place: "Virtual Internacional", mode: "Congreso", title: "ISCompare: a new tool for the identification of differentially located insertion sequences on bacteria", authors: "Mogro EG, Ambrosis NM, Lozano MJ" },
  { n: 56, year: 2020, event: "ISME Unity in Diversity", place: "Virtual Internacional", mode: "Congreso", title: "Detection and biochemical characterization of BioF, a novel B2 metallo-β-lactamase from Pseudomonas sp.", authors: "Cafiero JH, Vacca C, Lozano MJ, Martini MC, Lagares A, Tomatis PE, Del Papa MF" },
  { n: 55, year: 2020, event: "XV Congreso SAMIGE", place: "Virtual", mode: "Congreso", title: "Genome sequence, taxonomic position, and symbiotic genes of Ensifer spp. that nodulate Desmanthus virgatus in NW Argentina", authors: "Zuber N, Fornasero LV, Erdozain S, López JL, Lozano MJ, Del Papa MF, Lagares A" },
  { n: 54, year: 2020, event: "XV Congreso SAMIGE", place: "Virtual", mode: "Congreso", title: "From seed endophytes to plant microbiomes: Seed-Borne bacteria that colonize aerial tissues in alfalfa plants", authors: "Erdozain S, López JL, Zuber N, Pagnutti A, Lozano MJ, Lagares A" },
  { n: 53, year: 2020, event: "XV Congreso SAMIGE", place: "Virtual", mode: "Congreso", title: "A novel B2 Metallo-β-lactamase gene from Pseudomonas sp. isolated from an on-farm biopurification system", authors: "Cafiero JH, Vacca C, Lozano MJ, Martini MC, Lagares A, Tomatis PE, Del Papa MF" },
  { n: 52, year: 2019, event: "10CA2B2C", place: "Mendoza, Argentina", mode: "Congreso", title: "CUBES and CUBACR, script packages for the analysis of evolutionary traits of codon bias", authors: "Lozano MJ*, López JL, Fabre ML, Lagares A" },
  { n: 51, year: 2018, event: "IV Congreso Argentino de Microbiología Agrícola y Ambiental", place: "Mar del Plata, Argentina", mode: "Congreso", title: "Estudios bioinformáticos sobre SMc03140, un factor de transcripción involucrado en la colonización de la rizosfera", authors: "Salas E, Mogro EG, Lagares A, Lozano MJ" },
  { n: 50, year: 2018, event: "IV Congreso Argentino de Microbiología Agrícola y Ambiental", place: "Mar del Plata, Argentina", mode: "Congreso", title: "Análisis transcripcional del gen Smc03140 de S. meliloti, regulador negativo GntR", authors: "Salas E, Lozano MJ, Mogro EG, Becker A, Lagares A" },
  { n: 49, year: 2018, event: "IV Congreso Argentino de Microbiología Agrícola y Ambiental", place: "Mar del Plata, Argentina", mode: "Congreso", title: "La proteína SMc04042, requerida para colonización eficiente de rizosfera de alfalfa por E. meliloti", authors: "Mogro EG, Salas E, Lagares A, Lozano MJ*" },
  { n: 48, year: 2018, event: "IV Congreso Argentino de Microbiología Agrícola y Ambiental", place: "Mar del Plata, Argentina", mode: "Congreso", title: "Moviloma plasmídico de una bacteria de suelo: exploración del presente y recuerdos del pasado", authors: "López JL, Lozano MJ, Salas E, Mogro EG et al., Lagares A*" },
  { n: 47, year: 2017, event: "III IBEMPA / XXVIII RELAR / XVI SEFIN", place: "Lima, Perú", mode: "Oral", title: "¿Qué información podemos extraer del moviloma plasmídico de una bacteria de suelo?", authors: "López JL, Lozano MJ, Wibberg D, Blom J et al., Lagares A" },
  { n: 46, year: 2017, event: "20th International Congress on Nitrogen Fixation (ICNF)", place: "Granada, España", mode: "Oral", title: "Genome wide screening of Ensifer meliloti genes required for rhizosphere colonization", authors: "Salas ME, Lozano MJ, López JL, Draghi WO et al., Lagares A" },
  { n: 45, year: 2016, event: "III Taller Latinoamericano de PGPR", place: "Pucón, Chile", mode: "Congreso", title: "La microbiota bacteriana proveniente de semillas de alfalfa: diversidad y potencial bioinoculante", authors: "López JL, Alvarez F, Príncipe A, Oyuela M, Salas ME, Lozano MJ et al." },
  { n: 44, year: 2016, event: "III Taller Latinoamericano de PGPR", place: "Pucón, Chile", mode: "Póster (Premiado)", title: "Identificación de determinantes genéticos involucrados en la supervivencia de Sinorhizobium meliloti durante la maduración de inoculantes comerciales", authors: "Lozano MJ, Salas ME, Mogro E, Draghi W, Albicoro F, Nilsson J, Pistorio M, Del Papa MF, Becker A, Lagares A" },
  { n: 43, year: 2015, event: "Fourth Meeting of Biochemistry and Molecular Biology of Bacteria", place: "Puebla, México", mode: "Congreso", title: "Genome-wide identification of rhizobial genes associated to colonization of plant rhizospheres using STM and HTS", authors: "Salas ME, Lozano MJ, Lopez JL, Albicoro FJ et al., Lagares A" },
  { n: 42, year: 2015, event: "XI Congreso SAMIGE", place: "Córdoba, Argentina", mode: "Congreso", title: "Mutation of the response regulator raga in Ensifer meliloti negatively affects survival under low pH", authors: "Albicoro FJ, Martini MC, Nilsson J, Salas ME, Lopez JL, Lozano MJ et al." },
  { n: 41, year: 2015, event: "XI Congreso SAMIGE", place: "Córdoba, Argentina", mode: "Congreso", title: "Use of RIVET for the identification of Sinorhizobium meliloti genes induced by sub-lethal H2O2", authors: "Escanciano D, Salas ME, Álvarez F, López JL, Draghi WO, Lagares A, Lozano MJ" },
  { n: 40, year: 2014, event: "II Latin American PGPR Workshop", place: "La Falda, Córdoba, Argentina", mode: "Congreso", title: "A remarkable bacterial diversity, including more than twenty distinct genera, is present within seeds of Medicago spp.", authors: "López JL, Príncipe A, Álvarez F, Salas ME, Lozano M et al." },
  { n: 39, year: 2014, event: "II Latin American PGPR Workshop", place: "La Falda, Córdoba, Argentina", mode: "Congreso", title: "Evaluation of two-component systems role in saline stress response in Sinorhizobium meliloti", authors: "Albicoro FJ, Martini MC, Nilsson J, Salas ME, López JL, Lozano MJ et al." },
  { n: 38, year: 2014, event: "XVI International Congress on Molecular Plant-Microbe Interactions (MPMI)", place: "Rodas, Grecia", mode: "Póster", title: "Identification of Sinorhizobium meliloti genes relevant for colonization of host plant roots during early symbiotic interaction", authors: "Lozano MJ, Salas ME, Parisi G, Lopez JL, Albicoro FJ et al., Lagares A" },
  { n: 37, year: 2014, event: "IV Jornadas Bonaerenses de Microbiología de Suelos", place: "Balcarce, Argentina", mode: "Oral", title: "Caracterización de la competitividad temprana de rizobios con tecnologías ómicas modernas", authors: "Salas ME, Lozano MJ, López JL, Giusti MA et al., Lagares A" },
  { n: 36, year: 2013, event: "XIII Congreso Argentino de Microbiología", place: "CABA, Argentina", mode: "Congreso", title: "Aislamiento y caracterización de plásmidos aislados de Acinetobacter spp. multiresistentes a antibióticos", authors: "Salto I, Torres Tejerizo GA, Martini MC, Lopez JL, Albicoro F, Salas ME, Lozano MJ et al." },
  { n: 35, year: 2013, event: "XXVI RELAR y II IBEMPA", place: "Sevilla, España", mode: "Congreso", title: "Caracterización genómica del moviloma plasmídico de la bacteria simbiótica Sinorhizobium meliloti", authors: "López JL, Wibberg D, Giusti MA, Martini MC, Torres Tejerizo G, Lozano MJ et al." },
  { n: 34, year: 2012, event: "International Plasmid Biology Conference 2012", place: "Santander, España", mode: "Congreso", title: "Deep sequencing of the cryptic plasmid mobilome in the symbiotic bacterium Sinorhizobium meliloti", authors: "López JL, Giusti MA, Martini MC, Torres Tejerizo GA, Lozano MJ et al." },
  { n: 33, year: 2012, event: "14th International Symposium on Microbial Ecology (ISME14)", place: "Copenhague, Dinamarca", mode: "Congreso", title: "Plasmid isolation and characterization from a biofilter system used for pesticide removal", authors: "Del Papa MF, Martini MC, Salas ME, Lopez JL, Salto I, Giusti MA, Lozano MJ et al." },
  { n: 32, year: 2012, event: "VIII Congreso SAMIGE", place: "Mar del Plata, Argentina", mode: "Póster", title: "Isolation and characterization of bacterial isolates recovered from surface sterilized alfalfa seeds", authors: "López JL, Giusti MA, Martini MC, Salas ME, Lozano MJ, Del Papa MF, Pistorio M, Lagares A" },
  { n: 31, year: 2012, event: "VIII Congreso SAMIGE", place: "Mar del Plata, Argentina", mode: "Oral", title: "From time to time the same questions: 'Who' are Rhizobia?, What do they do?, How actively they evolve?", authors: "Lagares A, Del Papa MF, Pistorio M, Draghi WO, Lozano MJ, Giusti MA, Torres Tejerizo GA, Salas ME" },
  { n: 30, year: 2011, event: "XXV RELAR y I Congreso Nacional PGPR", place: "Piriápolis, Uruguay", mode: "Póster", title: "Caracterización genómica y funcional de Rhizobium sp. LPU83", authors: "Torres Tejerizo G, Del Papa MF, Lozano M, Giusti MA, Martini MC, Salto I, Salas ME, Lagares A, Pistorio M" },
  { n: 29, year: 2011, event: "XXV RELAR y I Congreso Nacional PGPR", place: "Piriápolis, Uruguay", mode: "Póster", title: "Estudios de movilización del plásmido críptico pLPU88b de S. meliloti en suelo, campo y microcosmos", authors: "Giusti MA, Lozano M, Torres Tejerizo G, Martini MC, Salas ME, Pistorio M, Del Papa MF et al." },
  { n: 28, year: 2011, event: "XXV RELAR y I Congreso Nacional PGPR", place: "Piriápolis, Uruguay", mode: "Póster", title: "Construcción de herramientas RIVET para el estudio de expresión de genes durante la simbiosis S. meliloti-alfalfa", authors: "Salas ME, Lozano MJ, Martini C, López JL, Salto I, Torres Tejerizo G, Giusti MA, Del Papa F, Pistorio M, Lagares A" },
  { n: 27, year: 2011, event: "VII Congreso SAMIGE del Bicentenario", place: "Argentina", mode: "Congreso", title: "Genome sequencing of the broad-host-range Rhizobium sp. LPU83 and chromosomal phylogenetic relationships", authors: "Torres Tejerizo GA, Del Papa MF, Lozano MJ, Giusti MA, Martini C, Salas E, Salto IP, Lagares A, Pistorio M" },
  { n: 26, year: 2011, event: "VII Congreso SAMIGE del Bicentenario", place: "Argentina", mode: "Congreso", title: "Plasmid pSmeLPU88b is able to entry in Ensifer meliloti LPU26 when pSmeLPU26b is absent", authors: "Salto IP, Torres Tejerizo GA, Fondacaro LF, Giusti MA, Lozano MJ et al." },
  { n: 25, year: 2010, event: "International Plasmid Biology Conference 2010", place: "Bariloche, Argentina", mode: "Oral", title: "Sequencing approach and characterization of the broad-host-range Rhizobium sp. LPU83 plasmids", authors: "Torres Tejerizo G, Del Papa MF, Draghi W, Lozano M, Giusti MA, Martini C, Salas E, Salto I et al." },
  { n: 24, year: 2010, event: "International Plasmid Biology Conference 2010", place: "Bariloche, Argentina", mode: "Póster (Premiado)", title: "Sequencing and analysis of pLPU83a, an accessory plasmid of a broad-host-range Rhizobium sp. LPU83", authors: "Torres Tejerizo G, Del Papa MF, Draghi W, Lozano M, Giusti MA, Martini C, Salas E, Salto I et al." },
  { n: 23, year: 2010, event: "International Plasmid Biology Conference 2010", place: "Bariloche, Argentina", mode: "Oral", title: "The construction of new integrative and replicative plasmid-borne RIVET tools", authors: "Lozano MJ, Salas ME, Giusti MA, Martini MC, Torres Tejerizo GA, Pistorio M, Del Papa MF, Lagares A" },
  { n: 22, year: 2010, event: "International Plasmid Biology Conference 2010", place: "Bariloche, Argentina", mode: "Póster", title: "Characterization of the oriT region from a small cryptic plasmid from Sinorhizobium meliloti LPU88", authors: "Giusti MA, Pistorio M, Lozano M, Torres Tejerizo GA, Salas ME, Martini MC, Del Papa MF, Lagares A" },
  { n: 21, year: 2010, event: "XII Congreso Argentino de Microbiología", place: "Buenos Aires, Argentina", mode: "Oral", title: "Construcción de un nuevo transposón MiniTn5 portador de un origen de replicación bacteriano para estudios RIVET en rizobios", authors: "Salas ME, Lozano M, Martini C, Salto I, Torres Tejerizo G, Giusti A, Del Papa F, Pistorio M, Lagares A" },
  { n: 20, year: 2010, event: "XII Congreso Argentino de Microbiología", place: "Buenos Aires, Argentina", mode: "Póster", title: "Aislamiento y caracterización de un mutante sensible a la acidez de Rhizobium sp. LPU83", authors: "Martini MC, Salto IP, Salas ME, Torres Tejerizo GA, Giusti MA, Lozano MJ, Pistorio M, Lagares A, Del Papa MF" },
  { n: 19, year: 2010, event: "5th CeBiTec Symposium", place: "Bielefeld, Alemania", mode: "Oral", title: "The genome sequence of Rhizobium sp. LPU83, able to nodulate alfalfa, common bean and leucaena", authors: "Torres Tejerizo G, Wibberg D, Del Papa MF, Draghi W, Lozano M et al." },
  { n: 18, year: 2009, event: "II Jornadas Bonaerenses de Microbiología de Suelos", place: "Azul, Argentina", mode: "Congreso", title: "Adaptación de rizobios a los desafíos del ambiente y a los requerimientos de sus plantas hospedadoras", authors: "Draghi WO, Lozano MJ, Giusti MA, Torres Tejerizo GA, Del Papa MF, Pistorio M, Lagares A" },
  { n: 17, year: 2009, event: "XXIV Reunión Latinoamericana de Rizobiología (RELAR)", place: "La Habana, Cuba", mode: "Oral", title: "Bioquímica del crecimiento en acidez de un rizobio modelo: proteómica, transcriptómica y metabolómica", authors: "Draghi W, Del Papa MF, Pistorio M, Lozano MJ, Giusti MA, Torres Tejerizo GA et al." },
  { n: 16, year: 2009, event: "XXIV Reunión Latinoamericana de Rizobiología (RELAR)", place: "La Habana, Cuba", mode: "Oral (Premiado)", title: "Factores de nodulación del Rhizobium sp. LPU83: estructura genética y química", authors: "Torres Tejerizo G, Soria-Diaz ME, Del Papa MF, Lozano M, Giusti MA, Draghi W et al." },
  { n: 15, year: 2008, event: "International Plasmid Biology Conference 2008", place: "Gdansk, Polonia", mode: "Póster", title: "Characterization of extrachromosomal replicons present in the extended host range Or191-like strains", authors: "Torres Tejerizo G, Del Papa MF, Giusti MA, Lozano M, Draghi WO, Lagares A, Pistorio M" },
  { n: 14, year: 2008, event: "International Plasmid Biology Conference 2008", place: "Gdansk, Polonia", mode: "Póster", title: "The cryptic-plasmid mobilome in the N2-fixing soil-bacteria Sinorhizobium meliloti", authors: "Giusti MA, Torres Tejerizo G, Del Papa MF, Lozano M, Draghi WO, Pistorio M, Lagares A" },
  { n: 13, year: 2007, event: "XLIII Reunión Anual SAIB", place: "Mar del Plata, Argentina", mode: "Congreso", title: "Characterization of a Sinorhizobium meliloti acid sensitive mutant", authors: "Castellano L, Draghi WO, Lozano M, Giusti MA, Torres Tejerizo G, Pistorio M, Lagares A, Del Papa MF" },
  { n: 12, year: 2007, event: "XLIII Reunión Anual SAIB", place: "Mar del Plata, Argentina", mode: "Congreso", title: "A novel RIVET system suitable for the study of Plant-Bacteria Interactions", authors: "Lozano M, Giusti MA, Draghi WO, Torres Tejerizo G, Del Papa MF, Pistorio M, Lagares A" },
  { n: 11, year: 2007, event: "IV Congreso SAMIGE", place: "Buenos Aires, Argentina", mode: "Congreso", title: "Búsqueda proteómica y caracterización funcional de marcadores diferenciales de estrés ácido en S. meliloti", authors: "Draghi WO, Del Papa MF, Pistorio M, Lozano MJ, Giusti MA, Torres Tejerizo G, Lagares A" },
  { n: 10, year: 2007, event: "1st Annual Iberoamerican Proteomics Congress", place: "Pilar, Argentina", mode: "Oral", title: "Classical and omic approaches to the analysis of acid-stressed alfalfa-nodulating rhizobia", authors: "Draghi WO, Del Papa MF, Pistorio M, Molinari ML, Lozano M, Giusti MA et al." },
  { n: 9, year: 2007, event: "XXIII Reunión Latinoamericana de Rizobiología (RELAR)", place: "Los Cocos, Córdoba, Argentina", mode: "Póster", title: "Desarrollo de una herramienta molecular para detección de transferencia horizontal de plásmidos desde S. meliloti", authors: "Torres Tejerizo G, Giusti MA, Lozano M, Draghi W, Lagares A, Pistorio M" },
  { n: 8, year: 2007, event: "XXIII Reunión Latinoamericana de Rizobiología (RELAR)", place: "Los Cocos, Córdoba, Argentina", mode: "Oral", title: "Estudios clásicos y ómicos para la caracterización del estrés ácido en rizobios noduladores de alfalfa", authors: "Draghi W, Del Papa MF, Pistorio M, Lozano M, Giusti MA, Torres Tejerizo G et al." },
  { n: 7, year: 2007, event: "XXIII Reunión Latinoamericana de Rizobiología (RELAR)", place: "Los Cocos, Córdoba, Argentina", mode: "Póster", title: "Caracterización molecular de funciones de replicación en plásmidos crípticos de Sinorhizobium meliloti", authors: "Giusti MA, Pistorio M, Lozano M, Torres Tejerizo G, Draghi W, Lagares A" },
  { n: 6, year: 2006, event: "Plasmid Biology Conference 2006", place: "South Lake Tahoe, CA, USA", mode: "Congreso", title: "Isolation and characterization of Dtr elements from a mobilizable cryptic plasmid of S. meliloti", authors: "Giusti MA, Pistorio M, Lozano M, Torres Tejerizo G, Draghi WO, Lagares A" },
  { n: 5, year: 2006, event: "Plasmid Biology Conference 2006", place: "South Lake Tahoe, CA, USA", mode: "Congreso", title: "Isolation and characterization of replication elements of a small cryptic plasmid from S. meliloti", authors: "Pistorio M, Giusti MA, Lozano M, Torres Tejerizo G, Draghi W, Lagares A" },
  { n: 4, year: 2005, event: "XII International Congress on Molecular Plant-Microbe Interactions (MPMI)", place: "Mérida, México", mode: "Congreso", title: "Proteome analysis, acid tolerance and acid-adaptative response of Sinorhizobium meliloti growing in continuous and batch culture", authors: "Draghi W, Del Papa MF, Pistorio M, Lozano M, Boiardi JL, Watt S, Niehaus K, Pühler A, Lagares A" },
  { n: 3, year: 2006, event: "XLII Reunión Anual SAIB", place: "Rosario, Argentina", mode: "Congreso", title: "Metabolome analysis of acid grown Sinorhizobium meliloti", authors: "Draghi WO, Lozano M, Giusti MA, Pistorio M, Lagares A" },
  { n: 2, year: 2006, event: "XLII Reunión Anual SAIB", place: "Rosario, Argentina", mode: "Congreso", title: "Versatile RIVET variants for the identification of transiently expressed genes in bacteria", authors: "Lozano M, Giusti MA, Draghi WO, Torres Tejerizo G, Pistorio M, Lagares A" },
  { n: 1, year: 2005, event: "2do Congreso SAMIGE", place: "La Plata, Argentina", mode: "Oral", title: "Construcción de una biblioteca parcial del plásmido críptico movilizable pSmeLPU88b de S. meliloti", authors: "Pistorio M, Giusti MA, Lozano M, Molinari ML, Draghi W, Urbieta S, Lagares A" }
];
