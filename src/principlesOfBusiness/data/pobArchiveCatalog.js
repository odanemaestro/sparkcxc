import {POB_SUPPLIED_ARCHIVE} from "./pobHistoricalInventory";

// Labels and filters need only the inventory. The selected paper loads its verified bank.
export const POB_ARCHIVE_CATALOG=Object.freeze(POB_SUPPLIED_ARCHIVE.map(source=>Object.freeze({
 id:source.id,source,paper:source.paper,
 label:source.year+" "+(source.sitting==="JAN"?"January":"May/June")+
   " · Paper "+source.paper+(source.reclassifiedFromPaper1?" · reclassified":""),
 hasPaper1Text:source.paper===1&&source.id!=="POB-P1-2018-MJ"
})));

// Both paper types must match their catalog record before a student can open them.
export function buildPobArchiveRecord([id,module]){
 const listing=POB_ARCHIVE_CATALOG.find(row=>row.id===id);
 if(!listing)throw new Error("Unknown archived POB source "+id);
 const {source,label}=listing;
 const bank=Object.values(module).find(value=>value&&typeof value==="object"&&value.id===id&&
   (Array.isArray(value.questions)||Array.isArray(value.entries)||Array.isArray(value.proposedEntries)));
 if(!bank)throw new Error("Authored POB material not found for "+id);
 if(bank.sourceSha256!==source.sourceSha256)throw new Error("Historical source checksum mismatch "+id);
 return Object.freeze({id,source,bank,paper:source.paper,
  historical:true,sourceWordingTranscribed:id==="POB-P2-2026-JAN"||id==="POB-P2-2024-JAN",
  label
 });
}
