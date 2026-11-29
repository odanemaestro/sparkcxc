-- Registers 50 source-bounded HSB criteria on inactive draft rubrics only.
begin;
do $$
declare
  updated_rows integer;
  eligible_rules integer;
  patches jsonb := $rules$
[
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q11-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "haemophilia-sign-treatment",
          "aliases": [
            "a sign is prolonged bleeding or easy bruising; treatment may include clotting factor replacement prescribed by a clinician",
            "haemophilia can cause prolonged bleeding and is treated with clinician directed clotting factor replacement"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Health-sensitive, source-bounded symptom and treatment exemplar."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q12-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "microbe-terms",
          "aliases": [
            "sterilization destroys all microorganisms; pasteurization and sterilization by heat preserve milk; autoclaving sterilizes instruments; antibiotics act against bacteria",
            "sterilization removes microorganisms; pasteurization and sterilization are heat methods; antibiotics work against bacteria"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar covers the requested terms and methods; antibiotics do not treat viruses."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q12-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 10,
      "accepted": [
        {
          "id": "hygiene-advice",
          "aliases": [
            "good hygiene reduces infection and body odour; wash hands with soap after toilet and before food; bathe and wash skin regularly; clean hands remove pathogens and bathing removes sweat dirt and microbes",
            "handwashing and regular bathing reduce pathogens and support health and social comfort"
          ],
          "marks": 10
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar follows requested reasons and hygiene methods; other suitable actions remain provisional."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q13-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "water-treatment-stages",
          "aliases": [
            "screening, coagulation and flocculation, sedimentation, filtration; chlorination kills many disease-causing microorganisms; fluoride may reduce tooth decay",
            "screening coagulation sedimentation and filtration precede chlorination; fluoride helps prevent tooth decay"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar follows standard purification sequence and the paper's requested functions."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q13-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 15,
      "accepted": [
        {
          "id": "lifestyle-disease-report",
          "aliases": [
            "obesity can raise risk of type 2 diabetes and hypertension; school activity and healthy food choices support prevention; alcohol can damage liver brain and heart and impair judgement; alcoholism can harm families finances and work; gonorrhoea can cause discharge and painful urination; syphilis can cause sores and rash; both require clinician diagnosed antibiotic treatment",
            "obesity increases chronic disease risk; alcohol harms body and society; gonorrhoea and syphilis have signs and need medical treatment"
          ],
          "marks": 15
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact health-safe overview follows requested sections; symptoms are not diagnostic and treatment is clinician-directed."
    }
  },
  {
    "paper_id": "hsb-2009-mj-p2",
    "criterion_id": "hsb-2009-mj-p2-q14-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2009-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "heart-vessel-labels",
          "aliases": [
            "identify each of A B C D and E by matching its leader line to the named heart chamber or blood vessel in Figure 5",
            "match all five letters to the structures shown by the source figure leader lines"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Figure-specific closed exemplar; the learner's actual labels must be checked against the archived crop."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q1-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "mitosis-organelle",
          "aliases": [
            "nucleus",
            "the nucleus"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The cell figure's intended label is the nucleus; the wording does not imply mitosis starts inside a single organelle."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q2-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "eye-figure-labels",
          "aliases": [
            "identify A B and C using the leader lines in the supplied eye figure",
            "match A B and C to the eye parts shown in the source crop"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Figure-specific exemplar; other eye-diagram conventions are not substituted."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q2-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "dark-adaptation",
          "aliases": [
            "in darkness cones are less sensitive than rods and need time to adapt; rods become more effective in low light, so vision improves gradually",
            "cones are not sensitive enough in darkness and rod cells adapt to low light over time"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact answer reflects low-light adaptation; the source's emphasis on cones is corrected."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q3-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 1,
      "accepted": [
        {
          "id": "joint-location",
          "aliases": [
            "mark the location of the joint type identified in part b i on Figure 4",
            "place X at the matching joint on the supplied skeleton figure"
          ],
          "marks": 1
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source-figure placement exemplar; the actual X location must be compared with the paper crop."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q6-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "amylase-zero-ph",
          "aliases": [
            "pH 2 and pH 10",
            "2 and 10"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "The values are read from the source graph; values outside that plotted evidence remain provisional."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q7-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "male-reproductive-labels",
          "aliases": [
            "identify A B and C by the leader lines on Figure 7",
            "match each of A B and C to the corresponding structure in the supplied male reproductive diagram"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Figure-specific closed exemplar; label mappings must be checked against the archived crop."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q7-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "pill-rhythm-reliability",
          "aliases": [
            "the pill is more reliable when taken correctly because it usually suppresses ovulation; the rhythm method estimates fertile days which vary and may be miscalculated",
            "the pill usually suppresses ovulation while the rhythm method relies on variable cycle timing"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar compares method mechanisms without suggesting any method is perfectly effective."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q8-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "albinism-cross",
          "aliases": [
            "Aa crossed with Aa gives AA Aa Aa and aa; aa offspring can have albinism while AA and Aa are phenotypically normal in this model",
            "two carrier parents Aa can produce an aa albino child"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Uses the corrected recessive allele model and preserves the source wording issue in feedback."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q9-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "neonatal-herpes-effects",
          "aliases": [
            "newborn infection can cause skin eye or mouth sores and may spread to brain or other organs",
            "neonatal herpes can cause sores and serious organ or brain infection"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Health-sensitive, source-bounded possible effects; individual outcomes vary."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q11-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 12,
      "accepted": [
        {
          "id": "weight-bp-diabetes",
          "aliases": [
            "excess body mass can increase cardiac workload and vascular resistance; hypertension can damage heart arteries kidneys brain and eyes; excess adiposity can contribute to insulin resistance and type 2 diabetes but neither outcome is inevitable",
            "higher adiposity can contribute to hypertension and insulin resistance; persistent high blood pressure can damage organs"
          ],
          "marks": 12
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar is non-stigmatizing and avoids presenting risks as inevitable."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q12-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "reproduction-definitions",
          "aliases": [
            "fertilisation is fusion of male and female gamete nuclei; ovulation is release of an ovum from an ovary; sexual reproduction involves fusion of gametes",
            "fertilisation joins gametes, ovulation releases an ovum, and sexual reproduction involves gamete fusion"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar defines the three requested terms."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q12-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 9,
      "accepted": [
        {
          "id": "antenatal-advice",
          "aliases": [
            "eat a varied balanced diet with appropriate folate and iron advice from a health professional; attend antenatal visits, avoid alcohol and smoking, and seek care for concerns",
            "balanced nutrition, antenatal care, and avoiding alcohol and tobacco support a healthy pregnancy"
          ],
          "marks": 9
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Health-safe pregnancy exemplar; supplement and care advice should follow local clinical guidance."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q12-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "oral-health",
          "aliases": [
            "brush twice daily with fluoride toothpaste, clean between teeth, limit frequent sugary foods and drinks, and attend dental checks",
            "fluoride brushing, interdental cleaning, limiting sugar and dental visits help prevent cavities and gum disease"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact preventive oral-health response."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q13-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "housefly-life-cycle",
          "aliases": [
            "egg larva pupa adult; larva is the feeding stage and pupa is the nonfeeding stage",
            "housefly develops from egg to larva to pupa to adult; larva feeds and pupa does not"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact life-cycle sequence and feeding-stage distinction."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q13-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 9,
      "accepted": [
        {
          "id": "fungal-infections",
          "aliases": [
            "ringworm is a fungal infection often showing an itchy circular scaly rash; athlete's foot can cause itchy cracked skin between toes; avoid sharing towels and keep skin clean and dry; antifungal treatment can be used as advised",
            "ringworm and athlete's foot are fungal infections; hygiene and clinician-recommended antifungal treatment help control them"
          ],
          "marks": 9
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar distinguishes fungal conditions and recommends appropriate care without diagnosing an individual."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q14-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 7,
      "accepted": [
        {
          "id": "digestion-end-products",
          "aliases": [
            "glucose is used in respiration or stored as glycogen; amino acids build and repair proteins; fatty acids and glycerol can be used for energy or stored; absorbed nutrients travel in blood to cells",
            "digested nutrients are absorbed and used for energy growth repair or storage"
          ],
          "marks": 7
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar addresses nutrient end-products from the meal."
    }
  },
  {
    "paper_id": "hsb-2010-mj-p2",
    "criterion_id": "hsb-2010-mj-p2-q14-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2010-mj-p2",
      "expectedCount": 8,
      "accepted": [
        {
          "id": "skin-temperature-barrier",
          "aliases": [
            "skin helps cool the body by sweating and vasodilation and conserve heat by vasoconstriction; loss of skin weakens the protective barrier and increases pathogen entry and infection risk",
            "sweating and blood vessel changes regulate temperature while skin provides a barrier against pathogens"
          ],
          "marks": 8
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact response covers temperature regulation and barrier function after burns."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q2-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "hypothalamus-effects",
          "aliases": [
            "the hypothalamus helps regulate temperature hunger thirst and water balance; dysfunction can disturb one or more of these",
            "malfunction can disrupt temperature or water balance"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact example names established hypothalamic functions; other plausible effects remain provisional."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q6-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "birth-stages",
          "aliases": [
            "dilation opens the cervix; expulsion contractions deliver the baby; afterbirth contractions deliver the placenta and membranes",
            "the stages are cervical dilation, delivery of baby, and delivery of placenta"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact ordered summary of the three stages of birth."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q7-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "height-children",
          "aliases": [
            "identify one short child and one tall child from the supplied growth chart",
            "name the short and tall children shown in the source chart"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source-chart interpretation; names must be matched to the original plot."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q9-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "passive-immunity",
          "aliases": [
            "the injection supplies ready-made antibodies that act immediately against tetanus toxin but do not produce long lasting immune memory",
            "passive immunity gives ready-made antibodies for immediate but temporary protection"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact immunology exemplar distinguishes passive protection from lasting active immunity."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q11-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "diabetes-types",
          "aliases": [
            "diabetes mellitus is persistent high blood glucose caused by problems with insulin; the main types are type 1 and type 2; insulin deficiency causes the condition",
            "diabetes is high blood glucose related to insulin; types include type 1 and type 2"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar matches syllabus terminology; diabetes mechanisms differ by type."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q11-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "obesity-diabetes-graph",
          "aliases": [
            "read the 2005 diabetes percentage and obesity percentage from Figure 6; calculate diabetes change by subtracting its 1980 value from 2005; both obesity and diabetes show an overall increase",
            "report both 2005 values, the change since 1980, and compare the increasing trends shown in Figure 6"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Graph-specific response; numeric readings must be checked against the paper's original plotted data."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q11-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "obesity-factors",
          "aliases": [
            "factors can include energy-dense diets, sugary drinks, low physical activity and large portions; management includes balanced eating and regular activity",
            "diet and inactivity can contribute; lifestyle management includes balanced food and exercise"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact Caribbean-context exemplar; other evidence-based factors remain provisional."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q12-p1",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "landfill-process",
          "aliases": [
            "a landfill is a prepared lined site where waste is placed in layers and compacted then covered; other treatment activities include recycling and composting",
            "landfill waste is layered compacted and covered; recycling and composting are other activities"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact source-specific solid-waste answer."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q12-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 9,
      "accepted": [
        {
          "id": "waste-management",
          "aliases": [
            "incineration burns waste and reduces volume; recycling processes materials for reuse; composting decomposes organic waste into soil conditioner; advantages include reduced landfill demand, recovered materials and useful compost",
            "incineration reduces waste volume, recycling recovers materials and composting creates soil conditioner"
          ],
          "marks": 9
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar describes each process and a corresponding advantage."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q13-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 8,
      "accepted": [
        {
          "id": "urine-formation",
          "aliases": [
            "ultrafiltration at the glomerulus filters water and small solutes into the nephron; selective reabsorption returns glucose needed ions and most water to blood; remaining wastes form urine",
            "blood is ultrafiltered in the kidney and useful substances are selectively reabsorbed before urine remains"
          ],
          "marks": 8
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact nephron-process exemplar; the amount reabsorbed varies with body needs."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q14-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 9,
      "accepted": [
        {
          "id": "reproduction-semen",
          "aliases": [
            "sexual reproduction involves fusion of gametes and creates genetic variation; semen contains sperm mixed with fluids from reproductive glands; sperm are produced in testes and fluids are added as they pass ducts",
            "sexual reproduction combines gametes; semen forms as sperm from testes mix with glandular fluids"
          ],
          "marks": 9
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact exemplar covers definition, advantages, and semen formation in the requested scope."
    }
  },
  {
    "paper_id": "hsb-2011-jan-p2",
    "criterion_id": "hsb-2011-jan-p2-q14-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "teenage-pregnancy",
          "aliases": [
            "very young pregnancy can increase health risks and disrupt education or social support; spontaneous abortion is pregnancy loss before the fetus can survive independently",
            "early pregnancy can affect health and education; spontaneous abortion means miscarriage"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Sensitive, nonjudgmental exemplar; risks vary and loss should not be framed as blame."
    }
  },
  {
    "paper_id": "hsb-2011-mj-p2",
    "criterion_id": "hsb-2011-mj-p2-q1-p6",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2011-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "flu-country-trends",
          "aliases": [
            "describe the plotted rise and fall in Country X and Country Y and compare their patterns using values from the graph",
            "state each country's trend and compare the two plotted patterns"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Graph-reading response; exact trend values are checked against the source plot."
    }
  },
  {
    "paper_id": "hsb-2013-mj-p2",
    "criterion_id": "hsb-2013-mj-p2-q1-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2013-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "hiv-deaths-bar-graph",
          "aliases": [
            "give a suitable title and labelled axes, use an even scale and plot the four age-group values as separated bars",
            "title and label the graph, use an even scale, and plot four separate bars from Table 1"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Source graph construction exemplar; bar heights must match the supplied data."
    }
  },
  {
    "paper_id": "hsb-2013-mj-p2",
    "criterion_id": "hsb-2013-mj-p2-q5-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2013-mj-p2",
      "expectedCount": 13,
      "accepted": [
        {
          "id": "lepto-gastro-community",
          "aliases": [
            "leptospirosis is spread through water or soil contaminated by infected animal urine and can cause fever; prevent contact with contaminated water and control rodents; gastroenteritis can cause diarrhoea and vomiting and spread through unsafe food or water; use clean water sanitation handwashing and food hygiene; cover food and manage waste to reduce mechanical carriers",
            "distinguish urine-borne leptospirosis from food or waterborne gastroenteritis and give safe prevention actions for both"
          ],
          "marks": 13
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact Caribbean community-health exemplar distinguishes transmission routes and avoids blaming or stigmatizing affected people."
    }
  },
  {
    "paper_id": "hsb-2014-jan-p2",
    "criterion_id": "hsb-2014-jan-p2-q1-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2014-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "asthma-bar-graph",
          "aliases": [
            "include a title, label location and asthma cases, choose an even scale and draw separated bars matching Table 1",
            "label and scale the graph and plot each location's asthma count as a separate bar"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Graph construction response; verify all plotted heights against Table 1."
    }
  },
  {
    "paper_id": "hsb-2014-jan-p2",
    "criterion_id": "hsb-2014-jan-p2-q2-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2014-jan-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "nicotine-artery",
          "aliases": [
            "show a narrowed artery lumen with thicker fatty deposits and annotate that nicotine promotes vasoconstriction and raises cardiovascular risk",
            "draw a narrowed artery and explain nicotine can constrict vessels and increase cardiovascular risk"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Diagram exemplar captures the source contrast; drawing placement and annotation remain provisional."
    }
  },
  {
    "paper_id": "hsb-2014-jan-p2",
    "criterion_id": "hsb-2014-jan-p2-q6-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2014-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "colourblind-cross",
          "aliases": [
            "carrier female XRXr crossed with normal male XRY gives daughters XRXR and XRXr and sons XRY and XrY; the XrY son is colour blind",
            "a carrier mother and normal father can have an XrY colour blind son and an XRXr carrier daughter"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact X-linked inheritance exemplar follows the symbols given in the prompt."
    }
  },
  {
    "paper_id": "hsb-2014-mj-p2",
    "criterion_id": "hsb-2014-mj-p2-q1-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2014-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "caribbean-aids-bar-graph",
          "aliases": [
            "include a title and labelled country and deaths axes, use an even scale and plot separated bars for all seven countries",
            "label the graph, scale it evenly, and draw seven bars matching the AIDS-death data"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Graph construction exemplar; exact bar values must match Table 1."
    }
  },
  {
    "paper_id": "hsb-2016-mj-p2",
    "criterion_id": "hsb-2016-mj-p2-q1-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2016-mj-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "diet-disease-bar-graph",
          "aliases": [
            "draw a titled bar graph with an even scale, labelled axes, and separate bars showing the supplied disease counts for both countries",
            "label and scale the graph and plot separate bars for each country and disease from Table 1"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Graph construction exemplar; exact values must be checked against the historical table."
    }
  },
  {
    "paper_id": "hsb-2018-jan-p2",
    "criterion_id": "hsb-2018-jan-p2-q1-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2018-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "bmi-table",
          "aliases": [
            "calculate each BMI as body mass in kilograms divided by height in metres squared and assign the category using the table's boundaries",
            "BMI equals kilograms divided by metres squared; classify each result by the stated ranges"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Formula and category rule are source-bounded; per-person values remain provisional until checked against Table 1."
    }
  },
  {
    "paper_id": "hsb-2018-jan-p2",
    "criterion_id": "hsb-2018-jan-p2-q4-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2018-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "contraception-advice",
          "aliases": [
            "Mandy can choose a reversible method such as an implant or IUD after counselling; Susan may consider a long acting method or sterilisation after informed consent; Helen may choose fertility awareness or abstinence consistent with her beliefs and receive counselling",
            "offer Mandy reversible contraception, Susan an informed long term option, and Helen a values-consistent method with counselling"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Non-coercive, person-centred exemplar; method suitability and preference require individual counselling."
    }
  },
  {
    "paper_id": "hsb-2019-jan-p2",
    "criterion_id": "hsb-2019-jan-p2-q1-p5",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2019-jan-p2",
      "expectedCount": 3,
      "accepted": [
        {
          "id": "malaria-dengue-bar-graph",
          "aliases": [
            "plot paired or clearly distinguished bars for malaria and dengue in each year from 1990 to 1994 with labelled axes and a key",
            "show both diseases separately for each year using labelled axes and a key"
          ],
          "marks": 3
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Graph construction exemplar; verify the plotted values against both source tables."
    }
  },
  {
    "paper_id": "hsb-2021-mj-p2",
    "criterion_id": "hsb-2021-mj-p2-q1-p3",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2021-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "birth-rates-graph",
          "aliases": [
            "plot two clearly distinguished bars for each of the five countries, one for antenatal clinic attendance and one for no attendance, with labelled axes and a key",
            "use a grouped bar graph with two series for each country and values from Table 2"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Graph construction exemplar; exact values must match the source table."
    }
  },
  {
    "paper_id": "hsb-2021-mj-p2",
    "criterion_id": "hsb-2021-mj-p2-q2-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2021-mj-p2",
      "expectedCount": 5,
      "accepted": [
        {
          "id": "croton-food-chain",
          "aliases": [
            "Croton plant to mealy bug to ladybug to frog to garden snake",
            "Croton → mealy bug → ladybug → frog → garden snake"
          ],
          "marks": 5
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Exact five-organism chain follows the scenario; arrows point from food to consumer."
    }
  },
  {
    "paper_id": "hsb-2023-jan-p2",
    "criterion_id": "hsb-2023-jan-p2-q4-p4",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2023-jan-p2",
      "expectedCount": 6,
      "accepted": [
        {
          "id": "punnett-family-genotypes",
          "aliases": [
            "use the supplied Punnett square to match each parent genotype and phenotype to the offspring combinations shown",
            "read both parents' genotypes and phenotypes from the source Punnett square"
          ],
          "marks": 6
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Figure-specific exemplar; do not infer parental genotypes without the archived square."
    }
  },
  {
    "paper_id": "hsb-2026-mj-p2",
    "criterion_id": "hsb-2026-mj-p2-q2-p2",
    "metadata_key": "hsbEnumerated",
    "metadata": {
      "version": "hsb-p2-enumerated-answer-v1",
      "paperId": "hsb-2026-mj-p2",
      "expectedCount": 2,
      "accepted": [
        {
          "id": "protective-bones",
          "aliases": [
            "the skull and rib cage",
            "skull and ribs"
          ],
          "marks": 2
        }
      ],
      "confirmedIncorrect": [
        "xylophone"
      ],
      "note": "Two bones with protective functions: skull protects the brain and ribs protect thoracic organs."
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
  if eligible_rules <> 50 then raise exception 'HSB batch 17 expected 50 eligible criteria, found %',eligible_rules; end if;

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
  if updated_rows <> 13 then raise exception 'HSB batch 17 expected to update 13 draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
