"""Repair imported character encoding and remove authoring jargon from HSB notes."""
import json
from pathlib import Path

repo = Path(__file__).resolve().parents[2]
target = repo / "src/humanSocialBiology/data/hsbAdaptedLessons.json"


def repair_encoding(text):
    result = []
    index = 0
    while index < len(text):
        lead = ord(text[index])
        size = 2 if 0xC2 <= lead <= 0xDF else 3 if 0xE0 <= lead <= 0xEF else 4 if 0xF0 <= lead <= 0xF4 else 0
        if size and index + size <= len(text):
            try:
                # Preserve C1 byte values left in legacy API text alongside CP1252 punctuation.
                raw = bytes(ord(char) if ord(char) <= 255 else char.encode("cp1252")[0] for char in text[index:index + size])
                decoded = raw.decode("utf-8")
                result.append(decoded)
                index += size
                continue
            except (UnicodeError, ValueError):
                pass
        result.append(text[index])
        index += 1
    return "".join(result)


replacements = {
    "The bank example shows no activity at 60 °C.": "For example, an enzyme investigation may show no measurable activity at 60 °C after the enzyme has been denatured.",
    "in the bank values": "using typical food-energy values",
    "In the bank example, red bicarbonate indicator": "Red hydrogencarbonate indicator",
    "in the bank investigation": "in a fermentation investigation",
    "The CSEC bank uses the word equation": "The conventional school-level word equation is",
    "The bank example gives about": "For a numerical comparison, use about",
    "the bank example shows": "this comparison shows",
    "The bank energy values give": "These illustrative energy values give",
    "Use the bank energy values": "Use the given energy values",
    "in exhaled air in the bank example": "in typical exhaled air",
    "in the bank example because": "because",
    "The SPARK question-bank table shows sample": "In a blood-group test example, sample",
    "The CSEC question bank uses 5 °C to 60 °C": "Many school-level examples use 5 °C to 60 °C",
    "The CSEC bank uses calcium propionate as an example of a preservative that inhibits": "Calcium propionate is a preservative that inhibits",
    "The banked bread investigation records": "The bread investigation described here records",
    "The CSEC bank includes an inverter-type refrigerator because": "An inverter-type refrigerator uses variable compressor operation. This",
    "The CSEC bank specifically identifies old tyres holding rainwater as a mosquito-breeding site.": "Old tyres holding rainwater can provide mosquito-breeding sites.",
    "The CSEC bank identifies the larva and pupa as important water stages that can be targeted before adult mosquitoes emerge.": "The larval and pupal stages occur in water and can be targeted before adult mosquitoes emerge.",
    "The CSEC bank uses guppy fish as an example because": "In suitable settings, guppy fish can help because",
    "A banked CSEC question asks why a thin oil film on stagnant water can kill mosquito larvae and pupae.": "In the historical examination example, a thin oil film on stagnant water can kill mosquito larvae and pupae.",
}


def clean(value):
    if isinstance(value, str):
        value = repair_encoding(value)
        for old, new in replacements.items():
            value = value.replace(old, new)
        value = value.replace("This variable compressor operation can", "This can")
        return value
    if isinstance(value, list):
        return [clean(item) for item in value]
    if isinstance(value, dict):
        return {key: clean(item) for key, item in value.items()}
    return value


if __name__ == "__main__":
    lessons = clean(json.loads(target.read_text(encoding="utf-8")))
    exercise = next(row["lesson"] for row in lessons if row["id"] == "hsb-effects-exercise")
    question = "After the same exercise, Andre has a resting pulse of 60 beats per minute and recovers in 2 minutes. Bianca has 75 beats per minute and recovers in 5 minutes. Which student shows stronger fitness evidence under comparable conditions?"
    answer = "Andre, because the resting pulse is lower and recovery is faster under comparable conditions. These measurements are evidence, not a diagnosis."
    exercise["checks"][1].update(prompt=question, answer=answer)
    exercise["flashcards"][1].update(front=question, back=answer)
    transport = next(row["lesson"] for row in lessons if row["id"] == "hsb-diffusion-osmosis-active-transport")
    diffusion = next(section for section in transport["sections"] if section["title"] == "Diffusion")
    diffusion["bullets"] = [
        "Perfume vapour diffuses down its concentration gradient in still air. Air currents also move it through a room; smoke and volcanic ash are often carried mainly by bulk air movement."
        if line.startswith("Perfume, smoke, smog and fine volcanic ash") else line
        for line in diffusion["bullets"]
    ]
    photosynthesis = next(row["lesson"] for row in lessons if row["id"] == "hsb-photosynthesis-energy")
    oxygen = next(section for section in photosynthesis["sections"] if section["title"] == "Evidence for oxygen production")
    fate = "Some oxygen made during photosynthesis is used in the plant's own aerobic respiration. Surplus oxygen diffuses out, including through leaf stomata, and becomes available to other organisms. Plants also respire in darkness when photosynthesis is not occurring."
    if fate not in oxygen["paragraphs"]:
        oxygen["paragraphs"].append(fate)
    cells = next(row["lesson"] for row in lessons if row["id"] == "hsb-animal-and-plant-cells")
    shared = next(section for section in cells["sections"] if section["title"] == "Structures found in both plant and animal cells")
    reticulum = "Endoplasmic reticulum: a membrane network inside the cell. Rough endoplasmic reticulum has ribosomes attached and helps process and move newly made proteins. Smooth endoplasmic reticulum has no attached ribosomes and is involved in making lipids. Neither is the cell's outer membrane."
    if reticulum not in shared["bullets"]:
        shared["bullets"].append(reticulum)
    microbes = next(row["lesson"] for row in lessons if row["id"] == "hsb-selected-microbes")
    structure_notes = {
        "Bacteria": "A typical bacterium has a cell membrane, cytoplasm, ribosomes and a cell wall, but no membrane-bound nucleus, mitochondria or chloroplasts. Its main DNA is in the cytoplasm, often as a circular chromosome; extra small DNA rings called plasmids may also occur. A bacterial cell wall is not the cellulose wall of a plant cell.",
        "Viruses": "The protein coat is called a capsid. Inside is genetic material, which may be DNA or RNA. A virus has no cytoplasm, ribosomes or mitochondria of its own. Many viruses are too small to resolve with an ordinary school light microscope, so a detailed virus diagram is not what you would see through that instrument.",
        "Fungi": "Fungal cells have a membrane-bound nucleus, cytoplasm, mitochondria and a cell wall, typically containing chitin. They lack chloroplasts and do not photosynthesise. Yeast is single-celled, whereas many moulds grow as branching threads called hyphae. Compare the actual example: do not describe every fungus as a single bacterial-type cell.",
    }
    for section in microbes["sections"]:
        note = structure_notes.get(section["title"])
        if note and note not in section["paragraphs"]:
            section["paragraphs"].append(note)
    for lesson, topic, prompt, answer in [
        (cells, "animal-and-plant-cells", "What is the difference between rough and smooth endoplasmic reticulum?", "Rough endoplasmic reticulum has attached ribosomes and helps process and transport proteins. Smooth endoplasmic reticulum lacks attached ribosomes and helps make lipids."),
        (microbes, "selected-microbes", "Which has a membrane-bound nucleus: a bacterium, a virus or a yeast cell?", "A yeast cell. Yeast is a fungus; a bacterium lacks a membrane-bound nucleus, and a virus is not a cell."),
    ]:
        if not any(check["prompt"] == prompt for check in lesson["checks"]):
            lesson["checks"].append({"prompt": prompt, "answer": answer})
            lesson["flashcards"].append({"id": f"hsb-{topic}-card-structure", "front": prompt, "back": answer})
    ecology_row = next(row for row in lessons if row["id"] == "hsb-energy-environment")
    ecology_row["syllabusObjectiveCodes"] = ["A10", "A11", "A12"]
    ecology = ecology_row["lesson"]
    for objective in [
        "Explain direct and indirect dependence on producers for food.",
        "Construct connected food chains and a food web from evidence in a selected terrestrial or aquatic habitat.",
        "Compare pyramids of numbers and dry biomass, using their units and recognising possible inverted shapes.",
        "Distinguish bioaccumulation from biomagnification and explain a consequence for human health.",
    ]:
        if objective not in ecology["objectives"]:
            ecology["objectives"].append(objective)
    ecology_sections = [
        {
            "title": "How people depend on producers",
            "paragraphs": [
                "Eating a mango or breadfruit is direct dependence on a plant for food. Eating fish, chicken or eggs is indirect dependence: trace the animal's food backwards through a chain to a producer. Green plants and algae build organic food using light; consumers obtain that stored material by feeding.",
                "A herbivore eats plants or algae. A carnivore eats animals. An omnivore eats both plant and animal material. These describe feeding habits, while primary and secondary consumer describe positions in a particular chain. An omnivore can occupy different trophic levels in the same food web.",
            ],
        },
        {
            "title": "Build a food web from a Caribbean habitat",
            "paragraphs": [
                "Choose one habitat, such as a school garden, a freshwater pond or a coastal bay. Record the organisms and evidence of feeding: a caterpillar eating a leaf is stronger evidence than two organisms merely being nearby. Use observations or a reliable guide to establish the links, and identify organisms as precisely as your evidence allows.",
                "For a simplified garden model, use these stated feeding links: hibiscus leaves → caterpillars; hibiscus leaves → aphids; aphids → ladybirds; caterpillars → anoles; ladybirds → anoles. Combine the repeated organisms into one web. Begin each arrow at the food and end it at the organism eating that food. The two chains share a producer and a predator; a web connects such chains rather than listing them separately.",
                "A coastal model can begin phytoplankton → zooplankton → small fish → larger predatory fish. A freshwater model can begin algae → mosquito larvae → guppies → a fish-eating bird. These are teaching models, not a census of a named site; verify the species and actual diets for your chosen habitat. Include a title and a key explaining the arrows. Decomposers act on dead material from every level.",
                "Test a prediction by following all relevant arrows. If aphids decline, ladybirds may lose food, but anoles still have the caterpillar pathway in this model. A food web suggests possible effects; alternative foods, disease, competition and the timing of observations affect what actually happens.",
            ],
        },
        {
            "title": "Read pyramids of numbers and biomass",
            "paragraphs": [
                "Biomass is the mass of biological material. A school biomass pyramid normally compares dry mass at each trophic level, often in grams per square metre, so differences in water content do not dominate the comparison. Read the units and measure each level over the same area and at the same time. Biomass is not the number of organisms or their average body size.",
                "For an illustrative garden sample, producers total 800 g/m², herbivores 120 g/m² and insect-eating predators 15 g/m². Draw three centred bars with widths proportional to those totals, producers at the base. A numbers pyramid for a different example might contain one mango tree, 200 caterpillars and five birds. Its narrow producer bar reflects one large organism, not a shortage of plant material.",
                "An aquatic biomass pyramid can be inverted at a particular sampling time: phytoplankton may have a small standing biomass but reproduce rapidly and are continually eaten. Distinguish biomass present now from biomass produced over time. This does not overturn energy loss between trophic levels; an energy pyramid measured over a stated period remains upright.",
            ],
        },
        {
            "title": "Pollutants can build up along a food chain",
            "paragraphs": [
                "Bioaccumulation means a substance builds up within an organism when uptake exceeds removal. Biomagnification means its concentration increases at successive feeding levels. These terms concern pollutant concentration, not the amount of energy passed on.",
                "Methylmercury can accumulate in aquatic food chains. A fish-eating predator consumes many contaminated prey over its life, and people can be exposed by eating contaminated fish. Harmful exposure can damage the nervous system, with developing brains particularly vulnerable. This is a reason to prevent pollution and use relevant local fish advisories; it does not mean every fish or Caribbean water body is contaminated.",
                "In an invented dataset, algae contain 0.02 mg/kg of a persistent pollutant, small fish 0.20 mg/kg and larger fish 1.00 mg/kg. The larger-fish concentration is 50 times the algae concentration: 1.00 ÷ 0.02 = 50. Compare the same units. The example illustrates biomagnification; it supplies no real local contamination measurements or consumption limit.",
            ],
        },
    ]
    for section in ecology_sections:
        existing = next((s for s in ecology["sections"] if s["title"] == section["title"]), None)
        if existing is None:
            ecology["sections"].append(section)
        else:
            existing.update(section)
    for slug, prompt, answer in [
        ("producer-dependence", "How does eating a chicken egg show indirect dependence on plants?", "The hen obtains food whose energy can be traced through feeding relationships to producers. The person eats the egg rather than the plant directly."),
        ("food-web", "In the garden model, which organism receives arrows from both caterpillars and ladybirds?", "The anole. Each arrow points from its food to the animal that eats it."),
        ("biomass", "Why can one mango tree give a narrow producer bar in a numbers pyramid but a wide bar in a biomass pyramid?", "It is one organism but has a large total mass. Numbers and biomass measure different quantities."),
        ("bioaccumulation", "How does bioaccumulation differ from biomagnification?", "Bioaccumulation is buildup within an organism. Biomagnification is an increase in concentration at successive feeding levels."),
    ]:
        if not any(check["prompt"] == prompt for check in ecology["checks"]):
            ecology["checks"].append({"prompt": prompt, "answer": answer})
            ecology["flashcards"].append({"id": f"hsb-energy-environment-card-{slug}", "front": prompt, "back": answer})
    ecology["sources"] = [
        {"title": "OpenStax: Energy flow through ecosystems", "url": "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems"},
        {"title": "US EPA: How people are exposed to mercury", "url": "https://www.epa.gov/mercury/how-people-are-exposed-mercury"},
        {"title": "US EPA: Health effects of mercury exposure", "url": "https://www.epa.gov/mercury/health-effects-exposures-mercury"},
    ]
    target.write_text(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Normalised {len(lessons)} adapted HSB lessons")
