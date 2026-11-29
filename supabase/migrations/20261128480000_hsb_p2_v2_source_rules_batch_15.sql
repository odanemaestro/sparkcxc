-- Registers 50 source-bounded HSB criteria on inactive draft rubrics only.
begin;
do $$
declare
  updated_rows integer;
  eligible_rules integer;
  patches jsonb := $rules$
[
  {
    "paper_id": "hsb-2020-mj-p2",
    "criterion_id": "hsb-2020-mj-p2-q4-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2020-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "thumb-cross-parents",
          "aliases": [
            "the cross is Hh by hh",
            "Hh × hh"
          ]
        },
        {
          "id": "thumb-cross-offspring",
          "aliases": [
            "offspring are half Hh straight thumb and half hh hitchhiker thumb",
            "50% Hh straight and 50% hh hitchhiker"
          ]
        },
        {
          "id": "thumb-probability",
          "aliases": [
            "the likelihood is 50 percent",
            "one half"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The paper's stated Hh × hh cross produces 50% Hh straight-thumb and 50% hh hitchhiker-thumb offspring."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q4-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "lung-label-a",
          "aliases": [
            "A is the bronchiole",
            "A bronchiole"
          ]
        },
        {
          "id": "lung-label-b",
          "aliases": [
            "B is the alveolar duct",
            "B alveolar duct"
          ]
        },
        {
          "id": "lung-label-c",
          "aliases": [
            "C is an alveolus or air sac",
            "C alveolus",
            "C air sac"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The archived crop and source guide identify A as bronchiole, B as alveolar duct and C as alveolus."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q5-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "balanced-lunch-choice",
          "aliases": [
            "Stella's lunch is the more balanced meal",
            "Stella"
          ]
        },
        {
          "id": "balanced-lunch-groups",
          "aliases": [
            "it contains protein starchy carbohydrate fruit vegetables and milk",
            "her meal includes protein carbohydrate fruit vegetables and milk"
          ]
        },
        {
          "id": "balanced-lunch-contrast",
          "aliases": [
            "David's meal has fewer fruit and vegetable choices and more sugary foods",
            "David's meal is less varied and includes soda and cake"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The supplied meals make Stella's the more balanced choice because it includes several food groups; this is a comparison of the listed meals only."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q11-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "obesity-pressure",
          "aliases": [
            "obesity can increase blood volume and the workload on the heart",
            "extra body mass makes the heart work harder"
          ]
        },
        {
          "id": "obesity-resistance",
          "aliases": [
            "fat deposits or vascular resistance can narrow vessels",
            "obesity is associated with increased vascular resistance"
          ]
        },
        {
          "id": "obesity-bp",
          "aliases": [
            "these changes can raise blood pressure",
            "blood pressure may increase"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The answer links increased cardiovascular workload/resistance with higher blood pressure; it does not diagnose an individual."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q2-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "long-bone-a",
          "aliases": [
            "A points to cancellous or spongy bone in the epiphysis",
            "A spongy bone"
          ]
        },
        {
          "id": "long-bone-b",
          "aliases": [
            "B points to compact bone in the shaft",
            "B compact bone"
          ]
        },
        {
          "id": "long-bone-c",
          "aliases": [
            "C points to the medullary cavity or marrow region",
            "C marrow cavity"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The cropped long-bone figure was inspected directly. These are the three marked shaft/end regions; unfamiliar regional terms remain for human review."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q8-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "landfill-disinfectant-beneficial",
          "aliases": [
            "disinfectant can kill beneficial decomposer organisms",
            "it kills decomposers that break down waste"
          ]
        },
        {
          "id": "landfill-disinfectant-contamination",
          "aliases": [
            "chemicals can contaminate soil or water",
            "runoff may pollute soil and groundwater"
          ]
        },
        {
          "id": "landfill-disinfectant-ineffective",
          "aliases": [
            "spraying does not remove the waste or control the source of the hazard",
            "it does not solve the underlying waste problem"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The historical item asks why spraying a landfill is inadvisable; key harms are non-target effects, contamination and failure to address the source."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q9-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "ors-water",
          "aliases": [
            "oral rehydration solution replaces water lost through diarrhoea",
            "ors replaces lost water"
          ]
        },
        {
          "id": "ors-electrolytes",
          "aliases": [
            "it replaces salts or electrolytes lost from the body",
            "ors replaces electrolytes"
          ]
        },
        {
          "id": "ors-dehydration",
          "aliases": [
            "it helps prevent or treat dehydration",
            "rehydration reduces dehydration risk"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source answer describes ORS as replacing fluid and electrolytes lost during diarrhoea to prevent or treat dehydration."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q11-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "plant-cell-wall",
          "aliases": [
            "a plant cell has a cellulose cell wall",
            "cellulose wall"
          ]
        },
        {
          "id": "plant-cell-membrane",
          "aliases": [
            "it has a cell membrane and cytoplasm",
            "cell membrane surrounds cytoplasm"
          ]
        },
        {
          "id": "plant-cell-nucleus",
          "aliases": [
            "it contains a nucleus and a large permanent vacuole",
            "nucleus and large permanent vacuole"
          ]
        },
        {
          "id": "plant-cell-chloroplast",
          "aliases": [
            "photosynthetic plant cells contain chloroplasts",
            "chloroplasts for photosynthesis"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Credit three distinct standard structures from the source list. Chloroplasts are described for photosynthetic plant cells, not every plant cell."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q13-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "aids-public-health",
          "aliases": [
            "hiv affects public health and community wellbeing",
            "reducing hiv transmission protects public health"
          ]
        },
        {
          "id": "aids-stigma",
          "aliases": [
            "people living with hiv should be protected from stigma and discrimination",
            "stigma and discrimination are concerns"
          ]
        },
        {
          "id": "aids-access",
          "aliases": [
            "testing treatment and support services should be accessible",
            "access to testing treatment and care matters"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response accepts public-health, stigma and access-to-care concerns without framing people living with HIV as a threat."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q1-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "iodine-exposed",
          "aliases": [
            "the green area exposed to light turns blue black with iodine",
            "the exposed green part turns blue-black"
          ]
        },
        {
          "id": "iodine-covered",
          "aliases": [
            "the foil-covered area remains brown or yellow",
            "covered parts do not turn blue-black"
          ]
        },
        {
          "id": "iodine-starch",
          "aliases": [
            "light-exposed parts made starch by photosynthesis",
            "light allows photosynthesis and starch formation"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The figure's exposed area is expected to test positive for starch; covered parts stay negative. The source's specific indicator test is preserved."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q1-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "marine-chain",
          "aliases": [
            "phytoplankton to zooplankton to small fish to dolphin",
            "phytoplankton → zooplankton → small fish → dolphin"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "This is one plausible four-organism marine chain containing a dolphin, with arrows from food to consumer. Other correct chains remain for review."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q3-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "nerve-structure-i",
          "aliases": [
            "Structure I is a neurone",
            "I neurone"
          ]
        },
        {
          "id": "nerve-structure-ii",
          "aliases": [
            "Structure II is a nerve",
            "II nerve"
          ]
        },
        {
          "id": "nerve-label-a",
          "aliases": [
            "A is the myelin sheath",
            "A myelin sheath"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source crop shows Structure I as a single neurone, Structure II as a nerve bundle and A on a myelin sheath segment."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q7-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "glucose-trend-rise",
          "aliases": [
            "blood glucose rises after breakfast",
            "glucose increases after the meal"
          ]
        },
        {
          "id": "glucose-trend-peak",
          "aliases": [
            "it reaches a peak during the two hour period",
            "the curve rises to a maximum"
          ]
        },
        {
          "id": "glucose-trend-fall",
          "aliases": [
            "it then falls toward the starting level",
            "after the peak glucose decreases toward its initial level"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source graph shows a post-meal rise, a peak, and a decline toward the starting range."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q2-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "gland-a",
          "aliases": [
            "A is the pituitary gland",
            "A pituitary"
          ]
        },
        {
          "id": "gland-b",
          "aliases": [
            "B is the thyroid gland",
            "B thyroid"
          ]
        },
        {
          "id": "gland-c",
          "aliases": [
            "C is an adrenal gland",
            "C adrenal gland"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The cropped endocrine figure shows A at the pituitary, B at the thyroid and C at an adrenal gland."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q2-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "dark-pupil",
          "aliases": [
            "the pupils dilate in dim light",
            "pupils widen"
          ]
        },
        {
          "id": "dark-rods",
          "aliases": [
            "rod cells are more sensitive than cones in low light",
            "rods function better than cones in dim light"
          ]
        },
        {
          "id": "dark-rhodopsin",
          "aliases": [
            "visual pigment regenerates and increases rod sensitivity",
            "rhodopsin regenerates in darkness"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Low-light adaptation involves pupil dilation and more sensitive rod cells. The related source item wrongly emphasizes cones, so no credit is given for that premise."
    }
  },
  {
    "paper_id": "hsb-2017-mj-p2",
    "criterion_id": "hsb-2017-mj-p2-q4-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2017-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "homeostasis-kidney",
          "aliases": [
            "the kidneys excrete urea",
            "kidney excretes urea"
          ]
        },
        {
          "id": "homeostasis-lung",
          "aliases": [
            "the lungs excrete carbon dioxide",
            "lungs excrete carbon dioxide"
          ]
        },
        {
          "id": "homeostasis-skin",
          "aliases": [
            "the skin excretes water and salts in sweat",
            "skin excretes sweat"
          ]
        },
        {
          "id": "homeostasis-organ-pair",
          "aliases": [
            "each excretory product is matched to the correct organ",
            "correct organ and excretory product pairs"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Two organs and the correct excretory product for each are required. Other correct organ/product pairs remain for human review."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q1-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "cholera-symptom-diarrhoea",
          "aliases": [
            "cholera can cause profuse watery diarrhoea",
            "watery diarrhoea"
          ]
        },
        {
          "id": "cholera-symptom-vomiting",
          "aliases": [
            "cholera can cause vomiting",
            "vomiting"
          ]
        },
        {
          "id": "cholera-control-water",
          "aliases": [
            "drink safely treated or boiled water",
            "use treated safe drinking water"
          ]
        },
        {
          "id": "cholera-control-sanitation",
          "aliases": [
            "wash hands and use safe sanitation",
            "handwashing and proper sanitation"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The item requests two signs and two controls. Other medically accurate symptoms or prevention measures stay for human review."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q4-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "emergency-call",
          "aliases": [
            "call emergency services",
            "get emergency help"
          ]
        },
        {
          "id": "emergency-cpr",
          "aliases": [
            "begin CPR if the person is unresponsive and not breathing normally",
            "start CPR when indicated"
          ]
        },
        {
          "id": "emergency-aed",
          "aliases": [
            "use an AED if one is available",
            "apply an AED if available"
          ]
        },
        {
          "id": "emergency-training",
          "aliases": [
            "follow current trained-rescuer or dispatcher instructions",
            "follow emergency dispatcher guidance"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The item involves restarting breathing in an emergency; score only current general first-aid actions and keep historical methods under review."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q8-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "sewage-screen",
          "aliases": [
            "screening removes large solids",
            "screen removes debris"
          ]
        },
        {
          "id": "sewage-settle",
          "aliases": [
            "sedimentation separates settleable solids",
            "solids settle out"
          ]
        },
        {
          "id": "sewage-biological",
          "aliases": [
            "microorganisms break down organic matter",
            "bacteria decompose sewage"
          ]
        },
        {
          "id": "sewage-final",
          "aliases": [
            "final treatment reduces suspended matter or pathogens before discharge",
            "final clarification or disinfection improves effluent"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Stages must match the labelled plant diagram; answers whose exact A/B/C position is uncertain remain provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q9-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "flood-contaminate",
          "aliases": [
            "floodwater can mix faeces with drinking water or food",
            "floods can contaminate water with faeces"
          ]
        },
        {
          "id": "cholera-germ",
          "aliases": [
            "vibrio cholerae in contaminated water can cause cholera",
            "Vibrio cholerae causes cholera"
          ]
        },
        {
          "id": "cholera-ingest",
          "aliases": [
            "people become infected by swallowing contaminated water or food",
            "contaminated water is ingested"
          ]
        },
        {
          "id": "cholera-outbreak",
          "aliases": [
            "many exposures can lead to a community outbreak",
            "shared contaminated supply can cause an outbreak"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Flooding can disrupt sanitation, contaminate supplies and expose people to cholera bacteria through ingestion."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q12-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "hyperopia-focus",
          "aliases": [
            "near images focus behind the retina in long sightedness",
            "near rays focus behind the retina"
          ]
        },
        {
          "id": "hyperopia-convex",
          "aliases": [
            "a convex lens adds converging power",
            "a converging lens corrects the focus"
          ]
        },
        {
          "id": "hyperopia-correction",
          "aliases": [
            "the lens brings the image onto the retina",
            "it focuses the image on the retina"
          ]
        },
        {
          "id": "hyperopia-professional",
          "aliases": [
            "an eye-care professional assesses the correction needed",
            "an optometrist or clinician determines the prescription"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source asks how long-sightedness is corrected; individual prescriptions require an eye-care professional."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q2-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "placenta-food",
          "aliases": [
            "nutrients diffuse or are transported from maternal to fetal blood across the placenta",
            "nutrients pass across placenta to fetal blood"
          ]
        },
        {
          "id": "placenta-oxygen",
          "aliases": [
            "oxygen passes from maternal blood to fetal blood",
            "oxygen diffuses to the fetus"
          ]
        },
        {
          "id": "placenta-waste",
          "aliases": [
            "carbon dioxide and fetal wastes pass back to maternal blood",
            "fetal wastes cross back to the mother"
          ]
        },
        {
          "id": "placenta-cord",
          "aliases": [
            "the umbilical cord carries fetal blood between fetus and placenta",
            "the cord connects fetal circulation with the placenta"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Maternal and fetal blood exchange gases and nutrients across the placenta without normally mixing directly."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q3-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "haemostasis-platelets",
          "aliases": [
            "platelets gather at the cut vessel",
            "platelets stick to the injury"
          ]
        },
        {
          "id": "haemostasis-fibrin",
          "aliases": [
            "clotting factors produce fibrin threads",
            "fibrin threads form"
          ]
        },
        {
          "id": "haemostasis-trap",
          "aliases": [
            "fibrin traps blood cells to form a clot",
            "blood cells are caught in the clot"
          ]
        },
        {
          "id": "haemostasis-seal",
          "aliases": [
            "the clot seals the vessel and limits blood loss",
            "the clot plugs the damaged vessel"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source sequence covers platelet response, fibrin formation, cell trapping and vessel sealing."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q8-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "photosynthesis-oxygen",
          "aliases": [
            "oxygen is produced during photosynthesis",
            "photosynthesis releases oxygen"
          ]
        },
        {
          "id": "photosynthesis-light",
          "aliases": [
            "light energy drives the reaction",
            "light is needed"
          ]
        },
        {
          "id": "photosynthesis-split",
          "aliases": [
            "water is split and oxygen gas is formed",
            "photolysis of water releases oxygen"
          ]
        },
        {
          "id": "photosynthesis-stomata",
          "aliases": [
            "oxygen diffuses out through stomata",
            "oxygen leaves through leaf pores"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Oxygen is produced when light-driven photosynthesis splits water; it exits the leaf through stomata."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q13-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "gut-flora",
          "aliases": [
            "antibiotics can reduce normal gut bacteria",
            "helpful intestinal bacteria may be killed"
          ]
        },
        {
          "id": "gut-effect",
          "aliases": [
            "this may cause diarrhoea or digestive upset",
            "normal digestion can be disturbed"
          ]
        },
        {
          "id": "resistance",
          "aliases": [
            "unnecessary antibiotic use selects resistant bacteria",
            "resistant bacteria may be selected"
          ]
        },
        {
          "id": "opportunists",
          "aliases": [
            "opportunistic microorganisms may then multiply",
            "other microbes can overgrow"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The expected answer describes disturbance of normal gut microbes and possible selection of resistance; effects vary by treatment."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q13-p7",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "doctor-need",
          "aliases": [
            "the doctor checks whether antibiotics are indicated",
            "clinician decides if antibiotics are appropriate"
          ]
        },
        {
          "id": "doctor-choice",
          "aliases": [
            "the doctor chooses an appropriate drug and duration",
            "prescriber selects the correct antibiotic"
          ]
        },
        {
          "id": "doctor-safety",
          "aliases": [
            "the doctor checks allergies interactions and medical history",
            "a clinician checks safety factors"
          ]
        },
        {
          "id": "doctor-resistance",
          "aliases": [
            "regulated use reduces harm and antibiotic resistance",
            "responsible use helps limit resistance"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Professional oversight ensures appropriate antibiotic use, safe selection and resistance stewardship."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q13-p8",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "lepto-definition",
          "aliases": [
            "leptospirosis is caused by leptospira bacteria",
            "Leptospira"
          ]
        },
        {
          "id": "lepto-reservoir",
          "aliases": [
            "infected animals such as rats carry the bacteria",
            "rats can be a reservoir"
          ]
        },
        {
          "id": "lepto-urine",
          "aliases": [
            "bacteria are shed in animal urine",
            "infected animals shed bacteria in urine"
          ]
        },
        {
          "id": "lepto-route",
          "aliases": [
            "people are exposed through contaminated water or soil entering cuts or mucous membranes",
            "urine contaminated water can infect through cuts"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source poster requires causative organism, reservoir, environmental shedding and human exposure route."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q14-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "dental-brush",
          "aliases": [
            "brush twice daily with fluoride toothpaste",
            "brush twice daily"
          ]
        },
        {
          "id": "dental-clean",
          "aliases": [
            "clean between teeth to remove plaque",
            "floss or clean between teeth"
          ]
        },
        {
          "id": "dental-sugar",
          "aliases": [
            "limit frequent sugary snacks and drinks",
            "reduce sugar frequency"
          ]
        },
        {
          "id": "dental-why",
          "aliases": [
            "fluoride strengthens enamel and cleaning removes plaque",
            "fluoride protects enamel and brushing removes plaque"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Two suitable practices and explanations earn credit; other valid prevention habits remain for human review."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q14-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "teeth-canine",
          "aliases": [
            "canines tear food",
            "canines help tear food"
          ]
        },
        {
          "id": "teeth-molar",
          "aliases": [
            "molars grind and crush food",
            "molars grind food"
          ]
        },
        {
          "id": "teeth-chewing",
          "aliases": [
            "missing teeth make chewing harder",
            "chewing becomes less efficient"
          ]
        },
        {
          "id": "teeth-choice",
          "aliases": [
            "food choices may be limited to easier-to-chew foods",
            "some foods become difficult to eat"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response links canine and molar functions to the effect of their absence on chewing."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q1-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "plant-dark",
          "aliases": [
            "destarch the plant in darkness first",
            "keep it dark to use stored starch"
          ]
        },
        {
          "id": "plant-foil",
          "aliases": [
            "cover part of a leaf with foil to block light",
            "foil blocks light from part of the leaf"
          ]
        },
        {
          "id": "plant-iodine",
          "aliases": [
            "remove the leaf and test it with iodine for starch",
            "iodine tests the leaf for starch"
          ]
        },
        {
          "id": "plant-result",
          "aliases": [
            "the exposed area turns blue black while covered areas remain brown",
            "only the light-exposed area turns blue-black"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "This is the source's controlled starch test; details involving heating ethanol must use a hot-water bath and approved supervision."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q3-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "knee-receptor",
          "aliases": [
            "stretch receptors in the quadriceps detect the tendon tap",
            "muscle spindle receptors detect the stretch"
          ]
        },
        {
          "id": "knee-sensory",
          "aliases": [
            "the sensory neurone carries an impulse to the spinal cord",
            "sensory impulse reaches spinal cord"
          ]
        },
        {
          "id": "knee-motor",
          "aliases": [
            "the motor neurone sends a signal to the quadriceps",
            "motor impulse returns to quadriceps"
          ]
        },
        {
          "id": "knee-contract",
          "aliases": [
            "the quadriceps contracts and the lower leg jerks",
            "the muscle contracts and extends the leg"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The knee-jerk explanation follows receptor, sensory neurone, motor neurone and muscle response."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q5-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "smoking-airways",
          "aliases": [
            "smoke irritates and narrows the airways",
            "airway inflammation narrows the passages"
          ]
        },
        {
          "id": "smoking-mucus",
          "aliases": [
            "smoking damages cilia and increases mucus",
            "mucus builds up when cilia are damaged"
          ]
        },
        {
          "id": "smoking-alveoli",
          "aliases": [
            "smoking damages alveoli and reduces gas exchange",
            "alveolar damage limits gas exchange"
          ]
        },
        {
          "id": "smoking-carbon-monoxide",
          "aliases": [
            "carbon monoxide reduces oxygen carried by haemoglobin",
            "carbon monoxide lowers blood oxygen transport"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source asks for respiratory mechanisms that can make breathing difficult; effects vary with the person and exposure."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q6-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "athlete-water-heat",
          "aliases": [
            "water absorbs heat from the body",
            "water carries heat"
          ]
        },
        {
          "id": "athlete-sweat",
          "aliases": [
            "water is secreted as sweat",
            "sweat reaches the skin"
          ]
        },
        {
          "id": "athlete-evaporation",
          "aliases": [
            "sweat evaporates and removes heat",
            "evaporation cools the body"
          ]
        },
        {
          "id": "athlete-temperature",
          "aliases": [
            "this helps maintain body temperature",
            "heat loss helps keep temperature near normal"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The process is sweat production and evaporation, which removes body heat during exercise."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q8-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "dimples-anita",
          "aliases": [
            "Anita's genotype is dd",
            "Anita is dd"
          ]
        },
        {
          "id": "dimples-parent",
          "aliases": [
            "each parent supplied a recessive d allele to Anita",
            "both parents passed d to Anita"
          ]
        },
        {
          "id": "dimples-sunita",
          "aliases": [
            "Sunita's genotype may be DD or Dd",
            "Sunita could be DD or Dd"
          ]
        },
        {
          "id": "dimples-insufficient",
          "aliases": [
            "the information does not determine Sunita's exact genotype",
            "Sunita's genotype cannot be known exactly"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source information only fixes Anita's genotype and leaves Sunita's dominant genotype underdetermined."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q1-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "fishing-ban-population",
          "aliases": [
            "a permanent ban can allow protected populations to recover",
            "whale dolphin or shark numbers may increase"
          ]
        },
        {
          "id": "fishing-ban-prey",
          "aliases": [
            "the numbers of prey species may change",
            "prey populations can be affected"
          ]
        },
        {
          "id": "fishing-ban-web",
          "aliases": [
            "predator and prey relationships can alter the food web",
            "the ecosystem food web may change"
          ]
        },
        {
          "id": "fishing-ban-context",
          "aliases": [
            "the direction and size of changes depend on species and other ecosystem pressures",
            "effects depend on the species and wider ecosystem"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Because the exact ecosystem response is context-dependent, award only these conditional effects; do not assert a fixed population outcome."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q13-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "lepto-rodent",
          "aliases": [
            "store food securely and control rodent access",
            "protect food from rodents"
          ]
        },
        {
          "id": "lepto-safety",
          "aliases": [
            "wear boots or gloves during clean-up",
            "wear protective boots and gloves"
          ]
        },
        {
          "id": "lepto-water",
          "aliases": [
            "avoid contact with contaminated floodwater",
            "avoid urine contaminated water"
          ]
        },
        {
          "id": "lepto-wounds",
          "aliases": [
            "cover cuts and protect drinking water",
            "cover wounds and water supplies"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "These are four distinct ways to reduce exposure to animal urine or contaminated floodwater."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q14-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "double-right",
          "aliases": [
            "the right side pumps deoxygenated blood to the lungs",
            "right side pumps to lungs"
          ]
        },
        {
          "id": "double-pulmonary",
          "aliases": [
            "the pulmonary circuit returns oxygenated blood to the left side",
            "pulmonary circulation oxygenates blood"
          ]
        },
        {
          "id": "double-left",
          "aliases": [
            "the left side pumps oxygenated blood to the body",
            "left side pumps to body"
          ]
        },
        {
          "id": "double-systemic",
          "aliases": [
            "the systemic circuit returns blood to the right side",
            "systemic circulation returns blood to heart"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The double pump drives pulmonary and systemic circulation in sequence."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q14-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "pacemaker-node",
          "aliases": [
            "the sinoatrial node initiates the heartbeat",
            "pacemaker starts the heartbeat"
          ]
        },
        {
          "id": "pulse-72",
          "aliases": [
            "72 beats per minute is the pulse rate",
            "pulse is 72 beats each minute"
          ]
        },
        {
          "id": "rate-activity",
          "aliases": [
            "activity or digestion may raise the rate after a meal",
            "activity can increase heart rate"
          ]
        },
        {
          "id": "rate-factors",
          "aliases": [
            "temperature and emotion can also affect heart rate",
            "heart rate varies with temperature or emotion"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The paper asks about the pacemaker, pulse count and plausible influences on heart rate."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q14-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "vasodilate",
          "aliases": [
            "warmth causes vasodilation of skin arterioles",
            "skin arterioles dilate when warm"
          ]
        },
        {
          "id": "lose-heat",
          "aliases": [
            "more surface blood flow increases heat loss",
            "more heat leaves the skin"
          ]
        },
        {
          "id": "vasoconstrict",
          "aliases": [
            "cold causes vasoconstriction of skin arterioles",
            "skin arterioles constrict when cold"
          ]
        },
        {
          "id": "retain-heat",
          "aliases": [
            "reduced surface flow conserves body heat",
            "less heat is lost in cold"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The answer contrasts increased surface flow and heat loss in warmth with reduced flow and heat conservation in cold."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q1-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "growth-spurt-timing",
          "aliases": [
            "the girl's growth spurt begins earlier",
            "girls enter the growth spurt earlier"
          ]
        },
        {
          "id": "growth-spurt-rate",
          "aliases": [
            "the girl's adolescent growth rate rises before the boy's",
            "the female growth curve rises sooner"
          ]
        },
        {
          "id": "growth-adult",
          "aliases": [
            "the boy's curve continues to increase later into adolescence",
            "the male growth spurt occurs later"
          ]
        },
        {
          "id": "growth-graph",
          "aliases": [
            "the graph is a general pattern and does not predict every individual's growth",
            "individual growth can differ from the plotted average"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The reasons must be supported by the graph's timing and growth pattern; the diagram is not an individual prediction."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q3-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "biceps-triceps",
          "aliases": [
            "the antagonistic muscles are biceps and triceps",
            "biceps and triceps"
          ]
        },
        {
          "id": "throw-triceps",
          "aliases": [
            "triceps contracts to extend the elbow",
            "triceps contracts"
          ]
        },
        {
          "id": "throw-biceps",
          "aliases": [
            "biceps relaxes during extension",
            "biceps relaxes"
          ]
        },
        {
          "id": "throw-reverse",
          "aliases": [
            "the muscles reverse roles when the elbow flexes",
            "biceps contracts while triceps relaxes for flexion"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The biceps and triceps act antagonistically to flex and extend the elbow."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q4-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "active-antigen",
          "aliases": [
            "vaccine antigen stimulates specific lymphocytes",
            "antigen triggers lymphocytes"
          ]
        },
        {
          "id": "active-antibody",
          "aliases": [
            "lymphocytes produce antibodies",
            "antibodies are produced"
          ]
        },
        {
          "id": "active-memory",
          "aliases": [
            "memory cells remain in the body",
            "memory cells are formed"
          ]
        },
        {
          "id": "active-response",
          "aliases": [
            "later exposure triggers a faster response",
            "memory cells respond faster later"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Vaccination stimulates active immunity through antibody and memory-cell production; protection is not immediate or absolute."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q9-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "sti-condoms",
          "aliases": [
            "use condoms correctly and consistently",
            "use condoms"
          ]
        },
        {
          "id": "sti-testing",
          "aliases": [
            "seek STI testing",
            "get tested for infections"
          ]
        },
        {
          "id": "sti-care",
          "aliases": [
            "seek professional treatment and follow the clinician's advice",
            "get prompt medical care"
          ]
        },
        {
          "id": "sti-partners",
          "aliases": [
            "partners may also need testing and treatment",
            "partners should be informed so they can seek care"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response gives respectful prevention and care advice. Other suitable alternatives stay for human review."
    }
  },
  {
    "paper_id": "hsb-2024-mj-p2",
    "criterion_id": "hsb-2024-mj-p2-q1-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2024-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "graph-title",
          "aliases": [
            "the graph has a clear title identifying the countries and diseases",
            "clear graph title"
          ]
        },
        {
          "id": "graph-axes",
          "aliases": [
            "both axes are labelled with the correct measure and units",
            "axes have correct labels and units"
          ]
        },
        {
          "id": "graph-scale",
          "aliases": [
            "the scale is even and appropriate for the data",
            "a consistent suitable scale"
          ]
        },
        {
          "id": "graph-bars",
          "aliases": [
            "the bars accurately represent all eight table values",
            "all eight values are plotted correctly"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source table is in hundreds; the printed caption's alternative denominator is flagged internally. Mark plot values against the table."
    }
  },
  {
    "paper_id": "hsb-2011-mj-p2",
    "criterion_id": "hsb-2011-mj-p2-q1-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "graph-tourists-title",
          "aliases": [
            "the graph has a clear title for the two countries and tourist arrivals",
            "clear title"
          ]
        },
        {
          "id": "graph-tourists-axes",
          "aliases": [
            "both axes are labelled and the vertical scale is in hundreds",
            "axes correctly labelled with vertical scale in hundreds"
          ]
        },
        {
          "id": "graph-tourists-x",
          "aliases": [
            "the country x series is plotted across all twelve months",
            "all twelve country x values are plotted"
          ]
        },
        {
          "id": "graph-tourists-scale",
          "aliases": [
            "a consistent scale and key distinguish the two countries",
            "even scale and clear key for both countries"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The plotted Country X sequence follows the paper's table; the criterion is source-bound to its stated scale and labels."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q7-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "height-nadia",
          "aliases": [
            "Nadia's genotype matches the two alleles shown for Nadia in the figure",
            "Nadia's genotype is transcribed correctly from the figure"
          ]
        },
        {
          "id": "height-nigel",
          "aliases": [
            "Nigel's genotype matches the two alleles shown for Nigel in the figure",
            "Nigel's genotype is transcribed correctly from the figure"
          ]
        },
        {
          "id": "height-nisha",
          "aliases": [
            "Nisha's genotype matches the two alleles shown for Nisha in the figure",
            "Nisha's genotype is transcribed correctly from the figure"
          ]
        },
        {
          "id": "height-nick",
          "aliases": [
            "Nick's genotype matches the two alleles shown for Nick in the figure",
            "Nick's genotype is transcribed correctly from the figure"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "This answer depends on the specific printed family cross. Text matching cannot verify transcription from the figure, so uncertain responses remain human-reviewed."
    }
  },
  {
    "paper_id": "hsb-2005-mj-p2",
    "criterion_id": "hsb-2005-mj-p2-q2-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2005-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "femur-cartilage",
          "aliases": [
            "cartilage covers the end of the bone at the joint",
            "cartilage on the bone end"
          ]
        },
        {
          "id": "femur-spongy",
          "aliases": [
            "cancellous bone is the spongy tissue in the epiphysis",
            "spongy bone inside the epiphysis"
          ]
        },
        {
          "id": "femur-compact",
          "aliases": [
            "compact bone is the dense outer wall of the shaft",
            "compact bone in the shaft wall"
          ]
        },
        {
          "id": "femur-marrow",
          "aliases": [
            "fatty marrow is in the medullary cavity",
            "fatty marrow in the central cavity"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The crop distinguishes joint cartilage, spongy epiphysis, dense shaft wall and the marrow cavity."
    }
  },
  {
    "paper_id": "hsb-2023-mj-p2",
    "criterion_id": "hsb-2023-mj-p2-q2-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2023-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "dalmatian-parents",
          "aliases": [
            "the cross is bb female by Bb male",
            "bb × Bb"
          ]
        },
        {
          "id": "dalmatian-gametes",
          "aliases": [
            "the female produces b gametes and the male produces B and b gametes",
            "female b; male B and b"
          ]
        },
        {
          "id": "dalmatian-genotypes",
          "aliases": [
            "offspring genotypes are Bb and bb in equal proportions",
            "half Bb and half bb"
          ]
        },
        {
          "id": "dalmatian-phenotypes",
          "aliases": [
            "half the offspring are black spotted and half brown spotted",
            "50 percent black spotted and 50 percent brown spotted"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source figure describes a bb × Bb cross; the offspring ratio is 1:1 for genotype and phenotype."
    }
  },
  {
    "paper_id": "hsb-2026-mj-p2",
    "criterion_id": "hsb-2026-mj-p2-q3-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2026-mj-p2",
      "expectedCount": 4,
      "accepted": [
        {
          "id": "purification-screen",
          "aliases": [
            "screening removes large suspended solids",
            "screening removes large debris"
          ]
        },
        {
          "id": "purification-settle",
          "aliases": [
            "sedimentation allows remaining solids to settle",
            "settling removes suspended particles"
          ]
        },
        {
          "id": "purification-filter",
          "aliases": [
            "filtration removes fine particles",
            "a filter removes smaller solids"
          ]
        },
        {
          "id": "purification-disinfect",
          "aliases": [
            "controlled disinfection kills or inactivates pathogens",
            "chlorination disinfects the water"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Award two valid treatment steps with their purposes; other source-supported methods remain for human review."
    }
  },
  {
    "paper_id": "hsb-2006-mj-p2",
    "criterion_id": "hsb-2006-mj-p2-q11-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2006-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "four-trophic-chain",
          "aliases": [
            "grass to grasshopper to frog to snake",
            "grass → grasshopper → frog → snake"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "This is one correct four-level example with a producer and arrows from food to consumer. Other valid chains remain for human review."
    }
  }
]
$rules$::jsonb;
begin
  with rules as (
    select * from jsonb_to_recordset(patches) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)
  ), eligible as (
    select count(*) as count
    from rules p
    join spark_grading_private.rubrics_v2 r on r.subject_id='human-and-social-biology'
      and r.paper_id=p.paper_id and r.rubric_version='hsb-p2-source-draft-v1'
      and not r.active and r.verification_status='draft'
      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')
    cross join lateral jsonb_array_elements(r.criteria) item(c)
    where item.c->>'id'=p.criterion_id
      and (item.c->'sourceMarking'->p.metadata_key) is null
      and (item.c->>'maxMarks')::integer=(p.metadata->>'expectedCount')::integer
  )
  select count into eligible_rules from eligible;
  if eligible_rules <> 50 then raise exception 'HSB batch 15 expected 50 eligible criteria, found %',eligible_rules; end if;

  with rules as (
    select * from jsonb_to_recordset(patches) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)
  ), candidates as (
    select r.paper_id,r.source_sha256,
      jsonb_agg(case when p.criterion_id is not null then
        jsonb_set(item.c,'{sourceMarking}',jsonb_set(coalesce(item.c->'sourceMarking','{}'::jsonb),array[p.metadata_key],p.metadata,true),true)
        else item.c end order by item.ordinality) as new_criteria
    from spark_grading_private.rubrics_v2 r
    cross join lateral jsonb_array_elements(r.criteria) with ordinality item(c,ordinality)
    left join rules p on p.paper_id=r.paper_id and p.criterion_id=item.c->>'id'
    where r.subject_id='human-and-social-biology' and r.rubric_version='hsb-p2-source-draft-v1'
      and not r.active and r.verification_status='draft'
      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')
      and exists (select 1 from rules target where target.paper_id=r.paper_id)
    group by r.paper_id,r.source_sha256
  )
  update spark_grading_private.rubrics_v2 r
  set criteria=c.new_criteria,source_sha256=encode(pg_catalog.sha256(convert_to(c.new_criteria::text,'UTF8')),'hex')
  from candidates c
  where r.subject_id='human-and-social-biology' and r.paper_id=c.paper_id
    and r.rubric_version='hsb-p2-source-draft-v1' and not r.active and r.verification_status='draft'
    and r.source_sha256=c.source_sha256;
  get diagnostics updated_rows = row_count;
  if updated_rows <> 15 then raise exception 'HSB batch 15 expected to update 15 draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
