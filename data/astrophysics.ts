// Astrophysics and astroinformatics work, shown on /astrophysics.
// Keep every claim tied to a public source, a certificate, or the manuscript itself.

export type AstroLink = { label: string; href: string };

export type AstroEntry = {
  id: string;
  date: string;
  title: string;
  context: string;
  summary: string;
  points?: string[];
  links?: AstroLink[];
};

export const astrophysicsIntro =
  "I build machine learning for time-domain astronomy: classifiers for periodic variable stars (Cepheids, RR Lyrae, δ Scuti, eclipsing binaries, Miras) from OGLE, ZTF, Gaia, simulated Rubin/LSST light curves and real Rubin public alerts. I've worked with astroinformatics faculty at the Universidad Autónoma de San Luis Potosí (UASLP), with collaborators at UNAM's Instituto de Astronomía and the University of Pittsburgh, since 2026.";

export const astrophysicsEntries: AstroEntry[] = [
  {
    id: "paper",
    date: "Dec 2026",
    title:
      "Features, photometric bands and machine learning classifiers for periodic variable stars in ELAsTiCC",
    context:
      "First-author manuscript in preparation for MNRAS · E. Vizcaíno Alvarado, J. C. Cuevas-Tello, B. Cuevas-Otahola, C. Hernández, M. Wood-Vasey",
    summary:
      "Using simulated LSST light curves from the ELAsTiCC data set, the paper studies three choices that shape how conventional classifiers recognise Cepheids, δ Scuti, RR Lyrae and eclipsing binaries: the light-curve representation, the photometric bands, and the classifier.",
    points: [
      "With the first 50 r-band observations and splits that keep each simulation template together, seven statistical and periodic features raise the best balanced accuracy from 0.67 to 0.92.",
      "With complete light curves in all six bands and a period estimated from all of them, balanced accuracy reaches 0.995–0.998.",
      "Random forest, gradient boosting and an MLP reach 0.997; the period is the most important feature for all of them. Representation and bands matter more than the choice of classifier.",
    ],
  },
  {
    id: "lsst-latam",
    date: "Nov 2026",
    title: "Poster and flash talk at the 3rd LSST@LATAM Meeting",
    context: "IFT-UNESP / ICTP-SAIFR, São Paulo, Brazil · November 2–6, 2026",
    summary:
      "Presented “Scalable Multiclass Classification of Periodic Variable Stars in Preparation for Rubin LSST”, tested on real ZTF data and on public Rubin alerts from the Pitt-Google broker.",
    points: [
      "On real ZTF data, 90% of 394 new periodic stars got the correct type.",
      "A model trained on Rubin simulations raised false alarms for 3 in 4 non-periodic objects in real Rubin alerts. I traced it to a shortcut in the simulation (number of observations) and retrained on real alerts with injected periodic signals.",
      "With a threshold calibrated only on steady stars, false alarms fell to about 1 in 800 (0.13% of 54,453 objects) while still finding 42% of known periodic stars. Early results from three fields, not yet an independent test.",
    ],
    links: [{ label: "Poster (PDF)", href: "/astrophysics/lsst-latam-2026-poster.pdf" }],
  },
  {
    id: "hackathon",
    date: "Aug 2026",
    title: "1st place, advanced phase, Xólotl Hackathon",
    context:
      "CUDI Supercomputing Community · in person at UNAM's Instituto de Astronomía · August 22–23, 2026",
    summary:
      "A national hackathon on time-series classification of astronomical data in three phases: OGLE variable stars, multiband photometry with Gaia DR3 context, and Rubin/LSST alert data. I won the advanced phase, working with more than 5 million unlabelled objects. The prize funded my trip to CARLA 2026 in Córdoba, Argentina.",
    points: [
      "Phase 1 (OGLE, nine variable-star classes): on a held-out set of 99,924 objects, balanced accuracy 0.933 and macro F1 0.935.",
      "Advanced phase: classified Rubin/LSST-style light curves, flagged anomalies and reported confidence, then tested on 6,000 simulated curves from 600 unseen observing cadences.",
    ],
    links: [
      {
        label: "UASLP announcement",
        href: "https://wp.uaslp.mx/noticias/orgullouaslp/estudiante-gana-hackathon-de-datos-astronomicos-con-inteligencia-artificial/",
      },
      { label: "CUDI: winners", href: "https://cudi.edu.mx/noticias/ganadores-hackathon" },
      { label: "CUDI: award", href: "https://cudi.edu.mx/noticias/premiacion-hackathon" },
      {
        label: "El Sol de San Luis",
        href: "https://oem.com.mx/elsoldesanluis/ciencia-y-salud/estudiante-de-la-uaslp-gana-hackathon-de-astronomia-con-ia-32358513",
      },
      {
        label: "Plano Informativo",
        href: "https://planoinformativo.com/1172600/estudiante-de-la-uaslp-gana-hackathon-de-datos-astronomicos-con-ia",
      },
      {
        label: "RedCLARA",
        href: "https://www.redclara.net/es/noticiasyeventos/casos-y-voces/8892-pig-la-plataforma-que-une-a-las-universidades-para-democratizar-el-acceso-al-computo-cientifico",
      },
    ],
  },
  {
    id: "open-data",
    date: "2026",
    title: "Open data and tools for ELAsTiCC2 periodic variables",
    context: "Public dataset and preprocessing tool",
    summary:
      "Converted the LSST DESC ELAsTiCC2 training sample for Cepheids, δ Scuti, eclipsing binaries and RR Lyrae (164,152 objects) from FITS to Parquet, and published the processed light curves, features and template groups used in the paper.",
    links: [
      {
        label: "Dataset on Hugging Face",
        href: "https://huggingface.co/datasets/ErneVizcaino/elasticc2-periodic-variables",
      },
      {
        label: "elasticc-fits-to-parquet",
        href: "https://github.com/ernestovizcaino/elasticc-fits-to-parquet",
      },
    ],
  },
];
