import type { LabKind } from "./catalogue";
import EquipmentIllustration from "./EquipmentIllustration";
export default function LabArt({kind,accent}:{kind:LabKind;accent:string}){return <EquipmentIllustration kind={kind} accent={accent} compact decorative/>;}
