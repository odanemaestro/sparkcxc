-- Registers 50 source-bounded HSB criteria on inactive draft rubrics only.
begin;
do $$
declare
  updated_rows integer;
  eligible_rules integer;
  patches jsonb := $rules$
[
  {
    "paper_id": "hsb-2005-mj-p2",
    "criterion_id": "hsb-2005-mj-p2-q12-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2005-mj-p2",
      "expectedCount": 7,
      "accepted": [
        {
          "id": "heart-diagram-fully-labelled",
          "aliases": [
            "A is the aorta B is the vena cava C is the pulmonary artery D is the pulmonary vein shade the left atrium and left ventricle label both atria and both ventricles",
            "label the four named heart vessels shade the oxygenated left side and identify atria and ventricles"
          ],
          "marks": 7
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar follows the archived heart crop and its marking guidance; alternative labels or drawings remain provisional."
    }
  },
  {
    "paper_id": "hsb-2005-mj-p2",
    "criterion_id": "hsb-2005-mj-p2-q13-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2005-mj-p2",
      "expectedCount": 15,
      "accepted": [
        {
          "id": "mitosis-complete-sequence",
          "aliases": [
            "prophase chromosomes condense and spindle forms metaphase chromosomes align at the equator anaphase sister chromatids separate and move to opposite poles telophase nuclei reform chromosomes decondense cytokinesis forms two genetically similar daughter cells with the same chromosome number dna replication occurs before mitosis in interphase",
            "mitosis proceeds through prophase metaphase anaphase and telophase followed by cytokinesis producing two genetically similar cells; dna replicates in interphase"
          ],
          "marks": 15
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact complete-response exemplar follows the paper-specific authored guide; partial diagrams and alternate wording remain provisional."
    }
  },
  {
    "paper_id": "hsb-2006-mj-p2",
    "criterion_id": "hsb-2006-mj-p2-q7-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2006-mj-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "dwarf-genetic-cross",
          "aliases": [
            "both tall parents can be heterozygous Tt; Tt crossed with Tt produces TT Tt Tt and tt; a child inheriting tt can be short because each parent passed on t",
            "a Tt by Tt cross can produce tt offspring even when both parents are tall"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar applies the explicitly stated simple recessive model; it does not imply all short stature is recessive."
    }
  },
  {
    "paper_id": "hsb-2006-mj-p2",
    "criterion_id": "hsb-2006-mj-p2-q11-p7",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2006-mj-p2",
      "expectedCount": 7,
      "accepted": [
        {
          "id": "energy-pyramid-explanation",
          "aliases": [
            "producers form the broad base and available energy decreases at higher levels; the cow is a primary consumer; respiration releases heat and energy is also lost in waste and uneaten material so only some energy transfers upward and energy is not recycled",
            "an energy pyramid has producers at the base and less energy at each higher trophic level because of respiration heat waste and uneaten biomass"
          ],
          "marks": 7
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar is tied to the cow energy-pyramid prompt; other valid diagrams stay provisional."
    }
  },
  {
    "paper_id": "hsb-2006-mj-p2",
    "criterion_id": "hsb-2006-mj-p2-q13-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2006-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "foetus-figure-labels",
          "aliases": [
            "umbilical cord connects foetus to placenta; placenta attaches to uterine wall; amniotic fluid surrounds foetus; foetus is the developing body; cervix is the lower neck of the uterus",
            "label the cord placenta fluid foetus and cervix at their correct positions in the supplied figure"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Figure-specific exemplar; labels in a different position remain provisional."
    }
  },
  {
    "paper_id": "hsb-2006-mj-p2",
    "criterion_id": "hsb-2006-mj-p2-q14-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2006-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "latrine-labels",
          "aliases": [
            "A cover B squatting plate C concrete base D pit E concrete lining",
            "the cover is at the top the squatting plate and base are above the pit and the lining follows the pit wall"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact letter mapping follows Latrine L in the archived figure."
    }
  },
  {
    "paper_id": "hsb-2007-jan-p2",
    "criterion_id": "hsb-2007-jan-p2-q3-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "reflex-arc-neurones",
          "aliases": [
            "sensory neurone carries impulses from receptor to spinal cord relay neurone connects within spinal cord motor neurone carries impulses to effector",
            "a reflex arc has sensory relay and motor neurones in that order from receptor to effector"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact response follows the supplied reflex-arc outline; other correct drawings remain provisional."
    }
  },
  {
    "paper_id": "hsb-2007-jan-p2",
    "criterion_id": "hsb-2007-jan-p2-q3-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-jan-p2",
      "expectedCount": 1,
      "accepted": [
        {
          "id": "motor-neurone-label",
          "aliases": [
            "M labels the motor neurone carrying impulses from spinal cord to effector",
            "label M on the neurone from spinal cord to effector"
          ],
          "marks": 1
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source-specific motor-neurone label."
    }
  },
  {
    "paper_id": "hsb-2007-jan-p2",
    "criterion_id": "hsb-2007-jan-p2-q8-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "colour-vision-cross",
          "aliases": [
            "father XN Y and heterozygous mother XN Xn; gametes XN and Y with XN and Xn produce XN XN XN Xn XN Y and Xn Y; Xn Y sons may be affected",
            "a normal father and carrier mother can have an affected son XnY and carrier daughter XNXn"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar follows the question's X-linked recessive model; each child outcome is a probability."
    }
  },
  {
    "paper_id": "hsb-2007-jan-p2",
    "criterion_id": "hsb-2007-jan-p2-q12-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "villus-labels",
          "aliases": [
            "a villus has a thin epithelial lining, peripheral blood capillaries and a central lacteal; label four distinct structures with clear leader lines",
            "draw a villus with an epithelial surface, blood capillaries and a central lymph lacteal and label four distinct parts"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Conservative exemplar follows the villus prompt; overlapping vessel labels and drawings remain provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q3-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "withdrawal-reflex",
          "aliases": [
            "heat pain receptors detect the hot pot; sensory neurone carries impulses to spinal cord; relay neurone passes impulses to motor neurone; motor neurone activates flexors and relaxes extensors so the hand withdraws",
            "skin receptors send impulses by sensory neurone to spinal cord then motor neurone activates arm muscles and withdraws the hand"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source-specific reflex sequence; other physiologically valid wording remains provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q7-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "alcohol-withdrawal-tremor",
          "aliases": [
            "shaky hands may be a withdrawal tremor after heavy regular alcohol use; he should seek medical help and not stop suddenly without medical advice if dependent",
            "tremor may occur during alcohol withdrawal and medical support is advised"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Health-sensitive exemplar is cautious and does not diagnose the person."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q10-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "right-heart-structure",
          "aliases": [
            "the thin walled right atrium receives blood from venae cavae and passes it through the tricuspid valve; the thicker muscular right ventricle pumps blood to lungs and is thinner than the left ventricle because lung resistance is lower",
            "the right atrium receives and passes blood onward while the muscular right ventricle pumps it to the lungs"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source-specific structure-function exemplar; unmatched alternatives remain provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q11-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 14,
      "accepted": [
        {
          "id": "plant-transport-processes",
          "aliases": [
            "diffusion moves gases into and out of cells; osmosis moves water into root hairs and supports turgor; active transport moves mineral ions into root hairs against a concentration gradient; these processes support plant growth",
            "diffusion exchanges gases osmosis supplies water and active transport absorbs mineral ions for plant growth"
          ],
          "marks": 14
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact consolidated exemplar follows the paper guide for diffusion, osmosis and active transport."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q12-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "eye-accommodation",
          "aliases": [
            "for near vision ciliary muscles contract ligaments slacken and lens thickens; for distant vision ciliary muscles relax ligaments tighten and lens flattens to focus light on retina",
            "near vision uses a thicker lens and distant vision a flatter lens through ciliary muscle and suspensory ligament adjustment"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar follows the source's near/far accommodation prompt."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q12-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "astigmatism",
          "aliases": [
            "astigmatism is uneven cornea or lens curvature causing light to focus differently in different meridians and blurred vision; cylindrical or toric lenses can correct it",
            "uneven corneal or lens curvature causes distorted focus and can be corrected by cylindrical lenses"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar states the condition and a standard correction; unfamiliar treatment wording remains provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q13-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 9,
      "accepted": [
        {
          "id": "hiv-progression",
          "aliases": [
            "HIV infects CD4 T cells and replicates; without effective treatment immune function declines and opportunistic infections or cancers may occur and meet AIDS criteria; antiretroviral therapy can suppress HIV and prevent progression",
            "HIV damages CD4 immune cells and untreated infection can progress to AIDS with opportunistic illness; ART can prevent progression"
          ],
          "marks": 9
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact health-science exemplar avoids implying progression is inevitable; alternative accurate wording remains provisional."
    }
  },
  {
    "paper_id": "hsb-2007-mj-p2",
    "criterion_id": "hsb-2007-mj-p2-q14-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2007-mj-p2",
      "expectedCount": 15,
      "accepted": [
        {
          "id": "activities-water-effects",
          "aliases": [
            "sewage adds pathogens and nutrients; fertiliser runoff causes eutrophication; industrial chemicals can poison water; erosion adds sediment; over extraction reduces water supply; explain each activity's distinct effect",
            "pollution and water use change water quality through sewage nutrients chemicals sediment and reduced supply"
          ],
          "marks": 15
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact consolidated exemplar covers distinct source-listed effects; activity-specific alternatives remain provisional."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q6-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "supervised-bacteria-test",
          "aliases": [
            "use an approved supervised laboratory water test with sealed materials; culture unknown water only in a controlled microbiology laboratory with trained supervision and safe disposal",
            "use a supervised approved water quality test and do not culture unknown water at home"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Safety-reviewed exemplar for the historical bacteria demonstration question."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q7-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "mitosis-order",
          "aliases": [
            "prophase metaphase anaphase telophase",
            "mitosis proceeds prophase then metaphase then anaphase then telophase"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The response identifies phase order; letter mapping on the historical figure remains provisional."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q11-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 10,
      "accepted": [
        {
          "id": "blood-glucose-feedback",
          "aliases": [
            "after a meal insulin from pancreatic beta cells promotes glucose uptake and glycogen storage; when glucose falls glucagon from alpha cells promotes liver glycogen breakdown and glucose release; negative feedback returns blood glucose toward normal",
            "insulin lowers blood glucose after meals while glucagon raises it between meals by negative feedback"
          ],
          "marks": 10
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact consolidated exemplar follows the source's insulin and glucagon answer guidance."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q12-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "weedicide-biomagnification",
          "aliases": [
            "weedicide enters producers at low concentration, passes to herbivores and then predators, and may become more concentrated at each higher trophic level when persistent",
            "a persistent weedicide can biomagnify from seaweed to consumers so concentration rises at higher trophic levels"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source-specific chain explanation; concentration data not stated by the paper remain provisional."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q12-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "seaweed-food-web",
          "aliases": [
            "seaweeds are producers and habitat; removing them reduces food and shelter for grazers and other sea life and disrupts the food web around coral reefs",
            "removing seaweed removes food and habitat and disrupts the marine food web"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar describes a plausible food-web effect without claiming all seaweed harms coral."
    }
  },
  {
    "paper_id": "hsb-2008-jan-p2",
    "criterion_id": "hsb-2008-jan-p2-q14-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-jan-p2",
      "expectedCount": 7,
      "accepted": [
        {
          "id": "tooth-decay",
          "aliases": [
            "plaque bacteria use fermentable sugars and produce acids; repeated acid attacks remove minerals from enamel and decay can spread into dentine and form a cavity",
            "bacteria in plaque make acid from sugars which demineralises enamel and causes a cavity"
          ],
          "marks": 7
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact source-science exemplar; other correct mechanisms remain provisional."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q7-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "fertilisation-sequence",
          "aliases": [
            "sperm are deposited in vagina and travel through cervix and uterus to an oviduct; near ovulation sperm may penetrate an egg and nuclei fuse to form a zygote which begins cell division",
            "sperm travel through the reproductive tract to an oviduct where one may fuse with an ovum forming a zygote"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar follows the source sequence; fertilisation is placed in an oviduct."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q10-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "sewage-oxygen-foodchain",
          "aliases": [
            "untreated sewage supplies organic matter and nutrients; decomposers use oxygen lowering dissolved oxygen; fish and invertebrates may die and food chains are disrupted",
            "sewage decomposition uses dissolved oxygen and harms aquatic organisms and food chains"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact response addresses dissolved oxygen and food-chain effects in the source prompt."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q11-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 10,
      "accepted": [
        {
          "id": "lung-gas-exchange",
          "aliases": [
            "ventilation brings air to alveoli; oxygen diffuses across thin moist walls into blood and binds haemoglobin; carbon dioxide diffuses from blood to alveoli to be exhaled; large surface area blood supply and ventilation maintain gradients",
            "alveolar gas exchange moves oxygen into blood and carbon dioxide out; thin walls large surface area and capillary blood support diffusion"
          ],
          "marks": 10
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact consolidated exemplar covers ventilation, blood role, and lung structure/function."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q11-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 8,
      "accepted": [
        {
          "id": "influenza-advice",
          "aliases": [
            "influenza is caused by a virus; symptoms can include cough muscle aches fatigue runny nose or chills; rest drink fluids and reduce contact while infectious; avoid sharing a glass because secretions can transmit infection",
            "flu is viral; rest hydration and staying home help, and sharing a glass can spread secretions"
          ],
          "marks": 8
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Health-safe exemplar; severe symptoms warrant clinical advice and antibiotics do not treat viral flu."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q12-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "stomach-bile",
          "aliases": [
            "hydrochloric acid provides acidic conditions and helps pepsin work; pepsin digests protein; rennin curdles milk in infants; bile is produced by liver and emulsifies fat",
            "acid supports pepsin, pepsin digests protein, infant rennin curdles milk, and liver bile emulsifies fat"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact source exemplar preserves the intended infant rennin/chymosin meaning and distinguishes bile from an enzyme."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q12-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 15,
      "accepted": [
        {
          "id": "constipation-explanation",
          "aliases": [
            "faeces are egested undigested food rather than metabolic waste; slow transit and excess water absorption can harden stool; effects include straining discomfort and bloating; fibre fluids activity and regular toilet habits may help",
            "constipation can follow slow colon transit and water absorption; fibre fluids activity and routine may help; faeces are egested not excreted"
          ],
          "marks": 15
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar covers definitions, cause, effects, and supportive measures; persistent symptoms need clinical advice."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q13-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 12,
      "accepted": [
        {
          "id": "glucose-regulation-meal",
          "aliases": [
            "after a carbohydrate meal glucose rises and beta cells release insulin so cells take up glucose and liver and muscle store glycogen; later alpha cells release glucagon prompting liver glycogen breakdown and glucose release; negative feedback maintains normal levels",
            "insulin lowers glucose after a meal and glucagon raises it later by negative feedback"
          ],
          "marks": 12
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar addresses both time periods and the negative feedback response."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q13-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "diabetes-definition-management",
          "aliases": [
            "diabetes mellitus is persistent high blood glucose from insufficient insulin production or action; symptoms include thirst and frequent urination; management depends on type and includes monitoring and clinician-prescribed nutrition activity or medicines",
            "diabetes is high blood glucose due to insulin production or action; care is individual and clinically guided"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact health-safe exemplar; symptoms alone do not diagnose diabetes."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q14-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "water-purification-pollution",
          "aliases": [
            "boil or disinfect or suitably filter household water; fertiliser and pesticide runoff animal waste industrial chemicals and sediment can pollute water",
            "boiling and approved disinfection purify water; agricultural runoff and industrial chemicals pollute it"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar gives home purification methods and source-supported pollution examples."
    }
  },
  {
    "paper_id": "hsb-2008-mj-p2",
    "criterion_id": "hsb-2008-mj-p2-q14-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2008-mj-p2",
      "expectedCount": 12,
      "accepted": [
        {
          "id": "waterborne-disease-treatment",
          "aliases": [
            "contaminated water can transmit cholera caused by Vibrio cholerae with watery diarrhoea and giardiasis caused by Giardia parasites; oral rehydration replaces fluid and severe illness needs urgent clinician-directed treatment",
            "cholera and giardiasis can spread through contaminated water; rehydration is important and specific treatment requires clinical diagnosis"
          ],
          "marks": 12
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact health-safe exemplar; treatments depend on diagnosis and are not self-prescription advice."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q2-p7",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "diabetes-care",
          "aliases": [
            "follow clinician advice on blood glucose monitoring and prescribed medicines or insulin",
            "use individual clinician-guided diabetes management and follow-up"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The prompt depends on the previously named disease; accept only a conservative clinician-guided management exemplar."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q4-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "blocked-vessel",
          "aliases": [
            "reduced coronary blood flow deprives heart muscle of oxygen and can impair contraction or cause angina or infarction; weaker pumping can reduce oxygen supply to the body causing fatigue or breathlessness",
            "blocked coronary vessels reduce oxygen to heart muscle and can impair pumping and body oxygen supply"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact pathophysiology exemplar; a vignette alone does not establish diagnosis."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q5-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "respiration-sprint",
          "aliases": [
            "aerobic respiration uses oxygen to break down glucose and produces carbon dioxide water and energy; anaerobic glycolysis releases extra energy without oxygen and produces lactate; both can occur during a sprint",
            "aerobic respiration uses oxygen while anaerobic glycolysis supplies energy without oxygen and produces lactate"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar reflects both pathways operating during intense exercise."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q8-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "mitosis-meiosis-differences",
          "aliases": [
            "mitosis has one division and produces two genetically similar diploid cells for growth; meiosis has two divisions and produces four genetically varied haploid gametes for sexual reproduction",
            "mitosis produces two similar diploid cells while meiosis produces four varied haploid gametes"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar gives distinct standard differences; other correct paired differences remain provisional."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q8-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "brown-eye-genotypes",
          "aliases": [
            "both brown eyed parents are Bb carriers; the blue eyed child is bb; each brown eyed child may be BB or Bb",
            "the parents are Bb and Bb and the blue eyed child is bb"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Uses the paper's simplified inheritance model; real eye colour is polygenic."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q9-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "dengue-vector",
          "aliases": [
            "an Aedes mosquito feeds on a person with dengue and acquires virus; virus replicates in the mosquito; after incubation an infectious mosquito transmits virus during a later bite",
            "an infected Aedes mosquito acquires dengue virus then passes it to another person in a later bite"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact transmission sequence; the vector transmits rather than creates the virus."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q10-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "sewage-treatment",
          "aliases": [
            "screening removes large solids; settling removes suspended solids; microorganisms break down organic matter; sludge settles and effluent may be disinfected before discharge",
            "sewage is screened settled biologically treated and disinfected before discharge"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact sequence follows standard treatment stages; discharged effluent is not necessarily drinkable."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q11-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 8,
      "accepted": [
        {
          "id": "population-policy",
          "aliases": [
            "voluntary population planning can improve access to education healthcare and resources; coercive control can violate rights and policies may cause ageing labour or unequal impacts",
            "discuss voluntary service and resource benefits alongside rights and demographic drawbacks"
          ],
          "marks": 8
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Balanced, rights-based exemplar; coercion is not endorsed."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q11-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 7,
      "accepted": [
        {
          "id": "menstrual-fertility",
          "aliases": [
            "the fertile window is around ovulation because an egg survives briefly and sperm can survive several days; contraceptive pills usually suppress ovulation; fertility varies after puberty and before menopause so pregnancy remains possible",
            "fertility is highest near ovulation, pills usually suppress ovulation, and age does not make pregnancy impossible before menopause"
          ],
          "marks": 7
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar corrects the prompt's absolute claims and avoids fixed-cycle certainty."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q12-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 9,
      "accepted": [
        {
          "id": "biceps-injury",
          "aliases": [
            "the biceps contracts and pulls the forearm through its tendon to flex the elbow while triceps relaxes; an injured biceps or tendon weakens this pull; tendons connect muscle to bone",
            "biceps contraction pulls via tendon on forearm to bend elbow, and injury weakens that action"
          ],
          "marks": 9
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact structure-function exemplar addresses muscles, tendon and bone without overgeneralising injury."
    }
  },
  {
    "paper_id": "hsb-2009-jan-p2",
    "criterion_id": "hsb-2009-jan-p2-q13-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-jan-p2",
      "expectedCount": 10,
      "accepted": [
        {
          "id": "flood-leptospirosis",
          "aliases": [
            "floods spread urine contaminated water or soil from infected animals; people contact it through cuts or mucous membranes; displaced rodents and cleanup increase exposure and infection risk",
            "floodwater contaminated with infected animal urine exposes people through broken skin or mucous membranes"
          ],
          "marks": 10
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact source-science exemplar explains exposure pathways without claiming every flood causes an outbreak."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q1-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "carbon-cycle-processes",
          "aliases": [
            "photosynthesis and respiration",
            "photosynthesis; respiration"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Accepts the two named carbon-cycle processes; letter mapping on the source figure remains provisional."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q3-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "anorexia-effects",
          "aliases": [
            "anorexia nervosa can cause severe malnutrition, weakness, low blood pressure or heart rhythm problems, menstrual disruption and bone loss",
            "effects can include malnutrition weakness heart complications and bone loss"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Health-sensitive exemplar avoids blame and diagnosis by appearance."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q5-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "gastroenteritis-blanks",
          "aliases": [
            "damage intestines bacterium",
            "damage to the walls of the stomach and intestines; typhoid is caused by a bacterium"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact source completion is preserved with a note that gastroenteritis has many causes."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q11-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 8,
      "accepted": [
        {
          "id": "haemophilia-cross",
          "aliases": [
            "carrier mother XH Xh and unaffected father XH Y produce daughters XH XH or XH Xh and sons XH Y or Xh Y; Xh Y son is affected",
            "the carrier mother can pass Xh to a son who inherits Y from the father and has XhY haemophilia"
          ],
          "marks": 8
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar follows the supplied X-linked recessive model."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q11-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "haemophilia-child",
          "aliases": [
            "John is affected if he is XhY because a son inheriting the mother's recessive Xh allele has haemophilia",
            "the son with XhY is affected because the Y chromosome has no corresponding normal allele"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source-specific answer depends on the referenced family diagram; unmatched child names remain provisional."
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
  if eligible_rules <> 50 then raise exception 'HSB batch 16 expected 50 eligible criteria, found %',eligible_rules; end if;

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
  if updated_rows <> 8 then raise exception 'HSB batch 16 expected to update 8 draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
