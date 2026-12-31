/**
 * Source-specific Food, Nutrition and Health fixtures, keyed by registered
 * criterion id, where generated fixtures cannot express a plausible wrong
 * answer or a scheme-specific partial answer.
 */
const F=(cls,response,expect,note)=>({cls,response,expect,note});
const P1="FNH-SPARK-P2-ORIGINAL-01-",P2="FNH-SPARK-P2-ORIGINAL-02-";
const decisive=(cls,answer,expect,note)=>({...F(cls,{answer},expect,note),mustResolve:true});
const needsReview=(cls,answer,note)=>({...F(cls,{answer},{min:0,max:1},note),mustAbstain:true});
export const CURATED_FNH={
 // Set 1 awards one point for the foundation groups and one for their purpose.
 [P1+"Q3::a"]:[
  decisive("partial","A four-mix includes a vegetable, a legume, a staple and a food from animals.",1,
    "Identifies each foundation group but gives no reason for combining them."),
  decisive("incorrect","A four-mix means four servings of rice.",0,
    "Confuses servings of one staple with a mix of food groups."),
  decisive("equivalent","A four-mix contains legumes, vegetables, staples and animal foods. Combining the four foundation groups provides different nutrients.",2,
    "Names the groups in a different order and describes the nutritional purpose."),
  needsReview("contradiction","A four-mix does not include a staple, a legume, a vegetable and a food from animals.",
    "Denies the combination despite naming each group."),
  needsReview("competing","A four-mix includes a staple, a legume, a vegetable and a fruit. Combining the four foundation groups provides different nutrients.",
    "Substitutes fruit for the animal food alongside a correct purpose."),
 ],
 // Set 2 instead awards one point for the multi-mix definition.
 [P2+"Q3::a"]:[
  decisive("partial","A four-mix contains a food from animals, a vegetable, a staple and a legume.",1,
    "Explains a four-mix without defining the broader multi-mix method."),
  decisive("incorrect","A four-mix is just four slices of bread.",0,
    "Only one staple is present and there is no multi-mix definition."),
  decisive("equivalent","A multi-mix combines foods from more than one food group to increase dietary variety. A four-mix includes a vegetable, a legume, a staple and an animal food.",2,
    "Defines the method and gives all the groups in an alternative order."),
  needsReview("contradiction","A four-mix contains a staple, a legume, a vegetable and a food from animals. A legume is never needed.",
    "The second sentence contradicts the first."),
  needsReview("competing","A multi-mix combines foods from more than one food group to increase dietary variety. A four-mix contains a staple, a legume, a vegetable and a fruit.",
    "One definition is valid but the four-mix omits an animal food."),
 ],
 // "Award distinct accurate food–nutrient pairs" (4 marks).
 [P1+"Q2::b"]:[
  F("partial",{answer:"Iron: red meat."},1,"one distinct pair"),
  F("partial",{answer:"Iron is found in red meat. Calcium is found in dairy."},2,"two distinct pairs"),
  F("incorrect",{answer:"Vitamin C: red meat. Calcium: rice."},0,"foods not linked to those nutrients"),
 ],
 // Factors affecting food choice (any four distinct factors).
 [P1+"Q1::b"]:[
  F("incorrect",{answer:"The colour of the plates and the music played during meals."},0),
 ],
 // Vegetarian lunch with grouping and justification.
 [P1+"Q3::c"]:[
  F("incorrect",{answer:"Serve only fried chicken and soda every day."},0,"not vegetarian, no justification"),
 ],
 // Criteria for judging a prepared dish.
 [P1+"Q6::b"]:[
  F("incorrect",{answer:"The name of the chef and the brand of the oven."},0),
 ],
 // Considerations when planning lunches for a group.
 [P2+"Q3::b"]:[
  F("incorrect",{answer:"The colour of the tablecloth and the weather on the day."},0),
 ],
};
