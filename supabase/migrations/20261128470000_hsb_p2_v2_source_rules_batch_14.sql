-- Registers 50 source-bounded HSB criteria on inactive draft rubrics only.
begin;
do $$
declare
  updated_rows integer;
  eligible_rules integer;
  patches jsonb := $rules$
[
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q2-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "melissa-cerebrum",
          "aliases": [
            "Melissa's memory difficulty points to the cerebrum",
            "cerebrum"
          ]
        },
        {
          "id": "father-cerebellum",
          "aliases": [
            "her father's balance difficulty points to the cerebellum",
            "cerebellum"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source vignette maps memory to the cerebrum and balance to the cerebellum; answers must match the correct person."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q2-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "thyroxine-slow-growth",
          "aliases": [
            "low thyroxine can slow physical growth",
            "slower physical growth",
            "short stature from reduced growth"
          ]
        },
        {
          "id": "thyroxine-development",
          "aliases": [
            "low thyroxine can delay normal mental development",
            "slower mental development",
            "delayed cognitive development"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The two requested comparisons are slower physical growth and delayed mental development from insufficient childhood thyroxine."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q4-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "resuscitation-open-airway",
          "aliases": [
            "head tilt and chin lift open the airway by moving the tongue forward",
            "tilting the head and lifting the jaw keeps the airway open"
          ]
        },
        {
          "id": "resuscitation-chest-compressions",
          "aliases": [
            "chest compressions circulate blood when the heart is not pumping effectively",
            "pressing the chest helps move blood around the body"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Head tilt/chin lift opens the airway; chest compressions support circulation. This scoring rule does not replace current first-aid guidance."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q5-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "balanced-nutrients",
          "aliases": [
            "a balanced diet provides all essential nutrients",
            "provides energy and essential nutrients"
          ]
        },
        {
          "id": "balanced-proportions",
          "aliases": [
            "the nutrients are supplied in appropriate proportions for the person's needs",
            "nutrients are in the right proportions for the person's needs"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response must state that a balanced diet supplies essential nutrients/energy in suitable proportions for the person's needs."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q9-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "sterilisation-autoclave",
          "aliases": [
            "autoclaving",
            "steam under pressure",
            "moist heat under pressure"
          ]
        },
        {
          "id": "sterilisation-dry-heat",
          "aliases": [
            "dry heat sterilisation",
            "dry heat sterilization",
            "hot-air oven"
          ]
        },
        {
          "id": "sterilisation-irradiation",
          "aliases": [
            "irradiation",
            "gamma irradiation"
          ]
        },
        {
          "id": "sterilisation-filtration",
          "aliases": [
            "filtration of a heat-sensitive liquid",
            "membrane filtration"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Accept two distinct appropriate sterilisation methods listed in the authored source guidance; food-specific and context-dependent answers stay provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q1-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "food-chain-feeding",
          "aliases": [
            "a food chain shows feeding relationships between organisms",
            "shows which organisms eat other organisms"
          ]
        },
        {
          "id": "food-chain-flow",
          "aliases": [
            "arrows show transfer from the organism eaten to the consumer",
            "arrows point from food to the organism that eats it",
            "shows energy transfer from food to consumer"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source defines a food chain through feeding relationships and correctly directed transfer arrows."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q1-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "aquatic-chain",
          "aliases": [
            "phytoplankton to zooplankton to small fish",
            "phytoplankton → zooplankton → small fish"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "One checked aquatic food chain earns the two marks; other scientifically valid chains remain for human review."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q7-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "pregnancy-avoid-alcohol",
          "aliases": [
            "avoid alcohol throughout pregnancy",
            "do not drink alcohol during pregnancy"
          ]
        },
        {
          "id": "pregnancy-fetal-risk",
          "aliases": [
            "alcohol can harm fetal growth and brain development",
            "prenatal alcohol can harm the developing baby"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Advise avoiding alcohol during pregnancy because it can harm fetal development; use nonjudgmental, supportive language."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q11-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "shared-living-feature",
          "aliases": [
            "both plants and animals carry out cellular respiration",
            "cellular respiration is common to plants and animals"
          ]
        },
        {
          "id": "distinct-living-feature",
          "aliases": [
            "plants photosynthesise whereas animals do not",
            "photosynthesis is a plant feature not shared by animals"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "This checked pair gives one shared feature and one school-level distinguishing feature; other correct pairs remain for human review."
    }
  },
  {
    "paper_id": "hsb-2007-jan-p2",
    "criterion_id": "hsb-2007-jan-p2-q1-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "cabbage-food-chain",
          "aliases": [
            "cabbage to caterpillar to chicken to human",
            "cabbage → caterpillar → chicken → human"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The exact four-level example starts with cabbage and ends with a human, with arrows from food to consumer. Other valid chains remain for human review."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q5-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "dengue-acquisition",
          "aliases": [
            "an infected female aedes mosquito acquires dengue virus while feeding on an infected person",
            "female aedes mosquito picks up dengue virus from an infected person"
          ]
        },
        {
          "id": "dengue-transmission",
          "aliases": [
            "the infected mosquito passes virus to another person during a later bite",
            "the mosquito transmits dengue virus when it bites another person"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Transmission requires an infected female Aedes mosquito and a subsequent bite that transfers dengue virus; other medically sound wording remains provisional."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q4-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "tonsil-immune-cells",
          "aliases": [
            "tonsils contain immune cells that detect pathogens entering through the mouth or nose",
            "tonsils contain lymphocytes that encounter pathogens"
          ]
        },
        {
          "id": "tonsil-immune-response",
          "aliases": [
            "they help initiate an immune response",
            "they help the body respond to infection"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source answer identifies immune cells in the tonsils and their role in initiating a response; tonsil removal does not eliminate immunity."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q6-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "co2-detection",
          "aliases": [
            "rising carbon dioxide lowers blood ph and chemoreceptors detect the change",
            "chemoreceptors detect increased carbon dioxide or lower blood ph"
          ]
        },
        {
          "id": "co2-response",
          "aliases": [
            "respiratory centres increase breathing to remove more carbon dioxide",
            "breathing rate and depth increase to exhale more carbon dioxide"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The negative feedback response detects rising CO₂/lower pH and increases ventilation to restore levels toward normal."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q7-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "first-intercourse-pregnancy",
          "aliases": [
            "pregnancy can occur the first time if sperm reach an egg during the fertile window",
            "a female can become pregnant during first intercourse if it coincides with ovulation"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "A first sexual encounter can result in pregnancy if sperm reach an egg during the fertile window; prior intercourse is not required."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q3-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "synapse-gap",
          "aliases": [
            "neurones are separated by a small synaptic cleft",
            "there is a small gap between adjacent neurones"
          ]
        },
        {
          "id": "synapse-chemical",
          "aliases": [
            "neurotransmitters carry the signal chemically across the cleft",
            "a neurotransmitter crosses the gap to pass the signal"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "A synapse has a cleft between cells and uses neurotransmitters to pass the signal across that gap."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q3-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "spontaneous-signal",
          "aliases": [
            "spontaneous release can trigger an unintended nerve signal",
            "it may cause an impulse when no stimulus was intended"
          ]
        },
        {
          "id": "spontaneous-response",
          "aliases": [
            "this can produce an abnormal or inappropriate response",
            "the next cell may be stimulated or inhibited inappropriately"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The effect depends on transmitter and receptor; only unintended signalling and its resulting inappropriate response are keyed."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q6-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "excess-glucose-glycogen",
          "aliases": [
            "excess glucose is stored as glycogen in the liver or muscles",
            "the liver and muscles store excess glucose as glycogen"
          ]
        },
        {
          "id": "excess-glucose-fat",
          "aliases": [
            "surplus energy from glucose can be converted to fat",
            "excess glucose may be converted to fat"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Accept the distinct fates of excess glucose: glycogen storage and conversion of surplus energy to fat."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q5-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "nutrient-carbohydrate",
          "aliases": [
            "carbohydrates provide energy for respiration",
            "carbohydrates are an energy source"
          ]
        },
        {
          "id": "nutrient-fat",
          "aliases": [
            "fats store energy and help insulate the body",
            "fat stores energy and provides insulation"
          ]
        },
        {
          "id": "nutrient-protein",
          "aliases": [
            "proteins are needed for growth and repair of tissues",
            "protein supports growth and tissue repair"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The three field-matched functions are carbohydrate for energy, fat for energy storage/insulation and protein for growth/repair. Misplaced fields are not inferred."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q10-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "osmosis-water",
          "aliases": [
            "osmosis is movement of water molecules",
            "water moves by osmosis"
          ]
        },
        {
          "id": "osmosis-membrane",
          "aliases": [
            "through a partially permeable membrane",
            "across a selectively permeable membrane"
          ]
        },
        {
          "id": "osmosis-gradient",
          "aliases": [
            "from a dilute solution with higher water potential to a more concentrated solution with lower water potential",
            "from higher to lower water potential"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The answer must include water, a partially permeable membrane and movement down a water-potential gradient."
    }
  },
  {
    "paper_id": "hsb-2005-mj-p2",
    "criterion_id": "hsb-2005-mj-p2-q8-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2005-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "eye-colour-parents",
          "aliases": [
            "the homozygous brown-eyed male is BB",
            "male genotype BB"
          ]
        },
        {
          "id": "eye-colour-cross",
          "aliases": [
            "the homozygous blue-eyed female is bb",
            "female genotype bb"
          ]
        },
        {
          "id": "eye-colour-offspring",
          "aliases": [
            "all offspring are Bb and have the dominant brown-eye phenotype",
            "all offspring have genotype Bb and the dominant brown phenotype"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The exam uses a simplified dominance model; score only the genotype cross and resulting phenotype supported by the stated assumptions."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q1-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "energy-respiration",
          "aliases": [
            "organisms use much of the energy in respiration",
            "energy is used in respiration"
          ]
        },
        {
          "id": "energy-heat",
          "aliases": [
            "energy is lost as heat to the surroundings",
            "heat is lost to the environment"
          ]
        },
        {
          "id": "energy-waste",
          "aliases": [
            "some biomass is uneaten or lost in waste",
            "energy remains in uneaten parts or waste"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The three distinct energy losses are respiration, heat and uneaten/waste material; unlisted valid pathways remain for human review."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q1-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "pesticide-lion",
          "aliases": [
            "the lion has the highest pesticide accumulation",
            "lion"
          ]
        },
        {
          "id": "pesticide-biomagnification",
          "aliases": [
            "persistent pesticide concentration increases at higher trophic levels",
            "pesticide biomagnifies up the food chain"
          ]
        },
        {
          "id": "pesticide-prey",
          "aliases": [
            "the lion eats contaminated foxes that accumulated pesticide from chickens",
            "the lion accumulates pesticide from its contaminated prey"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "For the stated chain, the lion is the highest consumer and receives accumulated pesticide through prey; other scientifically correct accounts remain provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q2-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "bone-cells",
          "aliases": [
            "bone contains living cells",
            "bone has living cells"
          ]
        },
        {
          "id": "bone-blood",
          "aliases": [
            "bone has a blood supply",
            "blood vessels supply bone tissue"
          ]
        },
        {
          "id": "bone-repair",
          "aliases": [
            "living bone can grow and repair itself",
            "bone can heal after injury"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Bone is living tissue because it contains living cells, receives blood and can grow/repair."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q6-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "sweat-temperature",
          "aliases": [
            "the hypothalamus detects a rise in body temperature",
            "the brain detects that the body is too warm"
          ]
        },
        {
          "id": "sweat-secretion",
          "aliases": [
            "sweat glands secrete sweat into ducts",
            "sweat is produced by sweat glands and enters a duct"
          ]
        },
        {
          "id": "sweat-pore",
          "aliases": [
            "sweat travels along the duct and leaves through a skin pore",
            "the duct carries sweat to a pore on the skin surface"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source pathway is temperature detection, sweat-gland secretion and movement through ducts to a skin pore."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q7-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "alcohol-driving-judgement",
          "aliases": [
            "alcohol impairs judgement and decision making",
            "poor judgement after drinking"
          ]
        },
        {
          "id": "alcohol-driving-coordination",
          "aliases": [
            "alcohol impairs coordination and balance",
            "poor coordination after drinking"
          ]
        },
        {
          "id": "alcohol-driving-reaction",
          "aliases": [
            "alcohol slows reaction time and reflexes",
            "slower reactions after drinking"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Award the three distinct effects on judgement, coordination and reaction time; avoid diagnosing the individual in the vignette."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q12-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "near-point-age",
          "aliases": [
            "younger students generally have more flexible lenses than an older adult",
            "a younger lens is more elastic"
          ]
        },
        {
          "id": "near-point-accommodation",
          "aliases": [
            "their ciliary muscles can increase lens curvature more for near vision",
            "they accommodate more strongly for close objects"
          ]
        },
        {
          "id": "near-point-focus",
          "aliases": [
            "this allows near objects to focus on the retina at a shorter distance",
            "their near point is closer"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The comparison is age-related accommodation: greater lens flexibility allows a closer near point; this is a general explanation, not an individual diagnosis."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q13-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "hiv-entry-sex",
          "aliases": [
            "hiv can enter through mucous membranes during sexual contact",
            "infected sexual fluids can expose mucous membranes to hiv"
          ]
        },
        {
          "id": "hiv-entry-blood",
          "aliases": [
            "hiv can enter directly through infected blood or shared injecting equipment",
            "infected blood entering the bloodstream can transmit hiv"
          ]
        },
        {
          "id": "hiv-entry-cuts",
          "aliases": [
            "the virus can enter through an open cut or broken skin exposed to infected blood",
            "broken skin exposed to infected blood can allow entry"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source answer concerns entry through mucous membranes or direct blood exposure; casual contact is not transmission."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q1-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "respiration-glucose",
          "aliases": [
            "glucose is broken down during cellular respiration",
            "cells break down glucose"
          ]
        },
        {
          "id": "respiration-oxygen",
          "aliases": [
            "aerobic respiration uses oxygen",
            "oxygen is used in aerobic respiration"
          ]
        },
        {
          "id": "respiration-energy",
          "aliases": [
            "energy is released for muscle contraction",
            "respiration releases energy for movement"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The answer must identify cellular respiration, oxygen use for aerobic respiration and energy release for movement."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q3-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "wound-clot",
          "aliases": [
            "blood clotting seals the wound and limits entry of microbes",
            "a clot closes the wound"
          ]
        },
        {
          "id": "wound-phagocyte",
          "aliases": [
            "white blood cells engulf and destroy microbes",
            "phagocytes destroy invading microorganisms"
          ]
        },
        {
          "id": "wound-antibodies",
          "aliases": [
            "antibodies or other immune responses help remove pathogens",
            "the immune system attacks pathogens"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The credited defences are clotting, phagocytosis and immune response; unfamiliar correct mechanisms remain for human review."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q11-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "homeothermy-definition",
          "aliases": [
            "homeothermy is maintaining a relatively constant internal body temperature",
            "keeping internal body temperature stable"
          ]
        },
        {
          "id": "homeothermy-organ",
          "aliases": [
            "the hypothalamus is the main control centre",
            "hypothalamus"
          ]
        },
        {
          "id": "homeothermy-feedback",
          "aliases": [
            "it coordinates negative feedback responses to temperature change",
            "it coordinates cooling and warming responses"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response defines temperature regulation and identifies the hypothalamus; the control role is stated as the third point."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q12-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "food-chain-order",
          "aliases": [
            "water weed to tadpole to small fish to big fish",
            "water weed → tadpole → small fish → big fish"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The supplied organisms form one correct sequence from producer to top consumer; alternate orders are not accepted for this fixed set."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q12-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "river-fertilizer",
          "aliases": [
            "fertiliser from crops washes into the river",
            "fertilizer runoff enters the river"
          ]
        },
        {
          "id": "river-algae",
          "aliases": [
            "nutrients cause rapid algal growth or an algal bloom",
            "excess nutrients cause eutrophication and algal growth"
          ]
        },
        {
          "id": "river-oxygen",
          "aliases": [
            "decomposers use dissolved oxygen and fish and other organisms may die",
            "decomposition reduces oxygen and aquatic life dies"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source pathway is nutrient runoff, algal bloom/eutrophication and oxygen depletion that harms aquatic life."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q13-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "canning-heat",
          "aliases": [
            "heat destroys spoilage microorganisms in the tuna",
            "heating kills bacteria and other spoilage microbes"
          ]
        },
        {
          "id": "canning-seal",
          "aliases": [
            "the can is sealed to prevent microorganisms entering again",
            "an airtight seal prevents recontamination"
          ]
        },
        {
          "id": "canning-storage",
          "aliases": [
            "the sealed product remains protected during storage",
            "the sealed can keeps the food sterile until opened"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Canning preserves food by heat treatment and a sealed container that prevents recontamination; exact process details remain provisional."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q3-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "blink-detection",
          "aliases": [
            "light or an approaching object is detected by receptors in the eye",
            "the retina detects the stimulus"
          ]
        },
        {
          "id": "blink-cns",
          "aliases": [
            "a sensory signal is processed by the central nervous system",
            "the signal reaches the brain"
          ]
        },
        {
          "id": "blink-motor",
          "aliases": [
            "a motor signal makes the eyelid muscles close the eye",
            "motor neurones activate the eyelid muscles"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response sequence is stimulus detection, central processing and motor activation of the eyelid muscles."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q5-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "asthma-inflammation",
          "aliases": [
            "airway lining becomes inflamed and swollen",
            "inflammation narrows the airways"
          ]
        },
        {
          "id": "asthma-muscle",
          "aliases": [
            "smooth muscle around the bronchi contracts",
            "bronchial muscles constrict"
          ]
        },
        {
          "id": "asthma-mucus",
          "aliases": [
            "extra mucus and narrowing restrict airflow",
            "mucus and narrowed airways make breathing difficult"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source mechanism is inflammation, bronchial muscle constriction and mucus/narrowed airflow; medically accurate alternatives remain provisional."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q6-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "urine-sweat-water",
          "aliases": [
            "sweating causes water loss from the body",
            "the athlete loses water through sweat"
          ]
        },
        {
          "id": "urine-adh",
          "aliases": [
            "the pituitary releases more antidiuretic hormone",
            "adh secretion increases"
          ]
        },
        {
          "id": "urine-reabsorb",
          "aliases": [
            "kidneys reabsorb more water and produce less urine",
            "more water is reabsorbed so urine volume falls"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response links sweat-related water loss to increased ADH and greater kidney water reabsorption, reducing urine volume."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q8-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "dimples-autosomal",
          "aliases": [
            "the dimples gene is on an autosome rather than a sex chromosome",
            "dimples are controlled by an autosomal gene"
          ]
        },
        {
          "id": "dimples-sex",
          "aliases": [
            "sex is determined by the sex chromosomes",
            "gender in the simplified genetics model depends on x and y chromosomes"
          ]
        },
        {
          "id": "dimples-independent",
          "aliases": [
            "the two traits are inherited independently in this model",
            "the dimples allele does not determine whether a person is male or female"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The school-level answer distinguishes an autosomal trait from sex-chromosome inheritance; the wording avoids conflating biological sex with gender."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q9-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "aids-prevention-sex",
          "aliases": [
            "use condoms correctly to reduce sexual transmission of hiv",
            "condom use reduces hiv transmission"
          ]
        },
        {
          "id": "aids-prevention-blood",
          "aliases": [
            "do not share needles or injecting equipment",
            "use sterile injecting equipment"
          ]
        },
        {
          "id": "tb-prevention",
          "aliases": [
            "identify and treat tuberculosis cases and follow public health advice",
            "screening and treatment help control tuberculosis"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Two HIV-prevention measures and one TB-control measure are required. Other appropriate public-health measures remain for human review."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q9-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "hiv-immunity",
          "aliases": [
            "hiv damages immune cells and weakens immune defence",
            "hiv weakens the immune system"
          ]
        },
        {
          "id": "tb-reactivation",
          "aliases": [
            "weakened immunity can allow latent tuberculosis to become active",
            "latent tb may reactivate when immunity is low"
          ]
        },
        {
          "id": "tb-opportunistic",
          "aliases": [
            "people with hiv are more vulnerable to tuberculosis infection and disease",
            "tuberculosis is an opportunistic infection in people with hiv"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "HIV-related immune suppression increases susceptibility to TB and can permit latent TB reactivation."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q6-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "calcium-rickets",
          "aliases": [
            "calcium deficiency in childhood can cause weak bones or rickets",
            "poor mineralisation can cause rickets in children"
          ]
        },
        {
          "id": "calcium-osteoporosis",
          "aliases": [
            "long-term inadequate calcium can contribute to low bone density and osteoporosis",
            "bones may become weak and brittle"
          ]
        },
        {
          "id": "calcium-teeth",
          "aliases": [
            "teeth may be affected because calcium is needed for mineralised tissues",
            "poor calcium intake can weaken developing teeth"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response should describe long-term skeletal effects. Unlisted physiologically valid effects remain for human review."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q12-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "bone-support",
          "aliases": [
            "bones support the body",
            "support"
          ]
        },
        {
          "id": "bone-protection",
          "aliases": [
            "bones protect internal organs",
            "protection of organs"
          ]
        },
        {
          "id": "cartilage-joints",
          "aliases": [
            "cartilage cushions joints and reduces friction between bones",
            "cartilage reduces friction at joints"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The requested points are two valid bone functions and one cartilage function; other correct bone functions remain for human review."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q12-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "cartilage-friction",
          "aliases": [
            "without cartilage the bones rub together",
            "bone surfaces rub without cartilage"
          ]
        },
        {
          "id": "cartilage-pain",
          "aliases": [
            "friction and inflammation cause pain",
            "the joint becomes painful"
          ]
        },
        {
          "id": "cartilage-movement",
          "aliases": [
            "pain and damage restrict knee movement",
            "movement becomes difficult or limited"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The consequences are bone-on-bone friction, pain and restricted movement; alternative clinically accurate wording remains provisional."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q12-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "shoulder-muscle",
          "aliases": [
            "muscles that move the lower arm attach to bones at the shoulder",
            "upper-arm muscles attach near the shoulder"
          ]
        },
        {
          "id": "shoulder-contraction",
          "aliases": [
            "muscle contraction pulls on bones to move the arm",
            "muscles pull on bones to produce movement"
          ]
        },
        {
          "id": "shoulder-break",
          "aliases": [
            "a broken shoulder bone disrupts attachment or leverage and limits lower-arm movement",
            "the fracture interferes with the movement chain of the arm"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The answer links muscle attachment and contraction through the shoulder/arm bones to reduced movement after fracture."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q13-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "lepto-fever",
          "aliases": [
            "fever",
            "high temperature"
          ]
        },
        {
          "id": "lepto-headache",
          "aliases": [
            "headache",
            "head pain"
          ]
        },
        {
          "id": "lepto-muscle",
          "aliases": [
            "muscle aches or muscle pain",
            "muscle tenderness"
          ]
        },
        {
          "id": "lepto-chills",
          "aliases": [
            "chills",
            "chills or shivering"
          ]
        },
        {
          "id": "lepto-nausea",
          "aliases": [
            "nausea or vomiting",
            "vomiting"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Accept three distinct mild symptoms listed in the authored guide; clinical diagnosis requires a health professional."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q1-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "nitrification-ammonia",
          "aliases": [
            "nitrifying bacteria convert ammonia or ammonium into nitrite",
            "ammonia is oxidised to nitrite"
          ]
        },
        {
          "id": "nitrification-nitrate",
          "aliases": [
            "other nitrifying bacteria convert nitrite into nitrate",
            "nitrite is oxidised to nitrate"
          ]
        },
        {
          "id": "nitrification-uptake",
          "aliases": [
            "plants absorb nitrate ions from the soil",
            "plant roots take up nitrates"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The source pathway is ammonia/ammonium to nitrite to nitrate, followed by plant uptake; unfamiliar valid details remain provisional."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q2-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "pancreas-endocrine",
          "aliases": [
            "the pancreas releases hormones such as insulin directly into the blood",
            "insulin enters the bloodstream"
          ]
        },
        {
          "id": "pancreas-exocrine",
          "aliases": [
            "the pancreas secretes digestive enzymes through a duct",
            "digestive enzymes pass through the pancreatic duct"
          ]
        },
        {
          "id": "pancreas-dual",
          "aliases": [
            "it performs both endocrine and exocrine functions",
            "it is both an endocrine and an exocrine gland"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The pancreas has endocrine secretion into blood and exocrine secretion of digestive enzymes through a duct."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q2-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "insulin-uptake",
          "aliases": [
            "insulin causes body cells to take up more glucose",
            "insulin increases cellular glucose uptake"
          ]
        },
        {
          "id": "insulin-glycogen",
          "aliases": [
            "insulin stimulates the liver and muscles to store glucose as glycogen",
            "insulin promotes glycogen formation"
          ]
        },
        {
          "id": "insulin-lower",
          "aliases": [
            "blood glucose concentration falls toward normal",
            "blood sugar decreases"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The keyed sequence is increased glucose uptake/storage as glycogen followed by a fall in blood glucose."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q11-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "albinism-recessive",
          "aliases": [
            "albinism is caused by recessive alleles",
            "the albinism allele is recessive"
          ]
        },
        {
          "id": "albinism-melanin",
          "aliases": [
            "the condition results in little or no melanin production",
            "melanin is absent or greatly reduced"
          ]
        },
        {
          "id": "albinism-feature",
          "aliases": [
            "reduced melanin can cause very pale skin hair and eyes",
            "light skin and hair are characteristic"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The question's simple inheritance model is recessive and the condition involves reduced melanin; additional valid features remain for human review."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q14-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "atherosclerosis-cause",
          "aliases": [
            "a diet high in saturated fat can contribute to atherosclerosis",
            "smoking can increase atherosclerosis risk"
          ]
        },
        {
          "id": "atherosclerosis-plaque",
          "aliases": [
            "fatty plaques build up within artery walls",
            "atheroma forms inside arterial walls"
          ]
        },
        {
          "id": "atherosclerosis-narrow",
          "aliases": [
            "the artery lumen narrows and blood flow is restricted",
            "narrowed arteries restrict blood flow"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The figure item asks for a plausible cause and the effect of atherosclerotic plaque on an artery; other supported causes remain for review."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q14-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "definition-digestion",
          "aliases": [
            "digestion is the breakdown of large insoluble food molecules into small soluble molecules",
            "breaking food into small soluble molecules"
          ]
        },
        {
          "id": "definition-excretion",
          "aliases": [
            "excretion is removal of metabolic waste produced by the body",
            "removing metabolic wastes from the body"
          ]
        },
        {
          "id": "definition-egestion",
          "aliases": [
            "egestion is removal of undigested food from the alimentary canal",
            "passing undigested food out of the body"
          ]
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The three terms are distinguished as food breakdown, metabolic waste removal and undigested-food removal."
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
  if eligible_rules <> 50 then raise exception 'HSB batch 14 expected 50 eligible criteria, found %',eligible_rules; end if;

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
  if updated_rows <> 9 then raise exception 'HSB batch 14 expected to update 9 draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
