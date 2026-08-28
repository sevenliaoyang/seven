import { similarity } from "@/lib/similarity";
import type { Locale, Term } from "@/lib/types";

/**
 * Demo slice of real ontology content (labels, IDs and hierarchy follow the
 * upstream sources) kept small enough to ship inside the prototype.
 */
export const terms: Term[] = [
  // ---------------------------------------------------------------- MONDO ----
  {
    id: "MONDO:0000001",
    ontology: "MONDO",
    label: { zh: "疾病或紊乱", en: "disease or disorder" },
    definition: {
      zh: "一种可诊断的健康状态偏离，具有可识别的病因、病程或结局。",
      en: "A disposition to undergo pathological processes that exists in an organism because of one or more disorders.",
    },
    synonyms: { zh: ["疾病", "病症"], en: ["disease", "disorder", "condition"] },
    xrefs: ["NCIT:C2991", "DOID:4"],
    parents: [],
    curation: "curated",
    usage: 0,
  },
  {
    id: "MONDO:0005071",
    ontology: "MONDO",
    label: { zh: "神经系统疾病", en: "nervous system disorder" },
    definition: {
      zh: "影响中枢或外周神经系统结构与功能的疾病。",
      en: "A disorder of the central or peripheral nervous system.",
    },
    synonyms: { zh: ["神经系统紊乱"], en: ["neurological disorder"] },
    xrefs: ["NCIT:C26835", "DOID:863"],
    parents: ["MONDO:0000001"],
    curation: "curated",
    usage: 412,
  },
  {
    id: "MONDO:0005180",
    ontology: "MONDO",
    label: { zh: "帕金森病", en: "Parkinson disease" },
    definition: {
      zh: "以黑质多巴胺能神经元退变为特征的进展性运动障碍，表现为静止性震颤、肌强直与运动迟缓。",
      en: "A progressive movement disorder characterised by degeneration of dopaminergic neurons in the substantia nigra, presenting with resting tremor, rigidity and bradykinesia.",
    },
    synonyms: {
      zh: ["帕金森氏病", "原发性帕金森病", "PD"],
      en: ["Parkinson's disease", "primary parkinsonism", "PD", "paralysis agitans"],
    },
    xrefs: ["NCIT:C26845", "DOID:14330", "ORPHA:2828", "UMLS:C0030567"],
    parents: ["MONDO:0005071"],
    curation: "curated",
    usage: 1863,
  },
  {
    id: "MONDO:0008199",
    ontology: "MONDO",
    label: { zh: "早发型帕金森病", en: "young-onset Parkinson disease" },
    definition: {
      zh: "发病年龄早于 50 岁的帕金森病亚型，遗传因素占比更高。",
      en: "Parkinson disease with onset before 50 years of age, with a higher contribution of genetic factors.",
    },
    synonyms: { zh: ["青年型帕金森病", "早发 PD"], en: ["early-onset Parkinson disease", "YOPD"] },
    xrefs: ["ORPHA:2828", "UMLS:C0752104"],
    parents: ["MONDO:0005180"],
    curation: "curated",
    usage: 219,
  },
  {
    id: "MONDO:0011658",
    ontology: "MONDO",
    label: { zh: "帕金森病 2 型（PRKN 相关）", en: "Parkinson disease 2 (PRKN-related)" },
    definition: {
      zh: "由 PRKN 双等位基因致病变异引起的常染色体隐性青少年型帕金森病。",
      en: "Autosomal recessive juvenile parkinsonism caused by biallelic pathogenic variants in PRKN.",
    },
    synonyms: { zh: ["PARK2", "常染色体隐性青少年型帕金森病"], en: ["PARK2", "AR-JP"] },
    xrefs: ["OMIM:600116", "ORPHA:2828"],
    parents: ["MONDO:0008199"],
    curation: "provisional",
    usage: 47,
  },
  {
    id: "MONDO:0004975",
    ontology: "MONDO",
    label: { zh: "阿尔茨海默病", en: "Alzheimer disease" },
    definition: {
      zh: "以β-淀粉样斑块与 tau 缠结为病理特征的进展性神经退行性痴呆。",
      en: "A progressive neurodegenerative dementia characterised by amyloid-beta plaques and tau neurofibrillary tangles.",
    },
    synonyms: { zh: ["老年性痴呆", "AD"], en: ["Alzheimer's disease", "AD", "senile dementia"] },
    xrefs: ["NCIT:C2866", "DOID:10652", "UMLS:C0002395"],
    parents: ["MONDO:0005071"],
    curation: "curated",
    usage: 1502,
  },
  {
    id: "MONDO:0007088",
    ontology: "MONDO",
    label: { zh: "早发型家族性阿尔茨海默病", en: "early-onset familial Alzheimer disease" },
    definition: {
      zh: "APP、PSEN1 或 PSEN2 变异导致的 65 岁前起病的家族性阿尔茨海默病。",
      en: "Familial Alzheimer disease with onset before 65 years, caused by variants in APP, PSEN1 or PSEN2.",
    },
    synonyms: { zh: ["EOFAD"], en: ["EOFAD", "Alzheimer disease type 1"] },
    xrefs: ["OMIM:104300", "ORPHA:1020"],
    parents: ["MONDO:0004975"],
    curation: "curated",
    usage: 96,
  },
  {
    id: "MONDO:0005015",
    ontology: "MONDO",
    label: { zh: "糖尿病", en: "diabetes mellitus" },
    definition: {
      zh: "以慢性高血糖为特征的一组代谢性疾病，源于胰岛素分泌不足或作用障碍。",
      en: "A group of metabolic disorders characterised by chronic hyperglycaemia due to defective insulin secretion or action.",
    },
    synonyms: { zh: ["糖尿病", "DM"], en: ["diabetes", "DM"] },
    xrefs: ["NCIT:C2985", "DOID:9351"],
    parents: ["MONDO:0000001"],
    curation: "curated",
    usage: 2044,
  },
  {
    id: "MONDO:0005148",
    ontology: "MONDO",
    label: { zh: "2 型糖尿病", en: "type 2 diabetes mellitus" },
    definition: {
      zh: "以胰岛素抵抗与相对胰岛素分泌不足为主的糖尿病类型，多见于成年发病。",
      en: "Diabetes mellitus dominated by insulin resistance with relative insulin deficiency, typically adult-onset.",
    },
    synonyms: {
      zh: ["II 型糖尿病", "非胰岛素依赖型糖尿病", "T2DM"],
      en: ["T2DM", "type II diabetes", "non-insulin-dependent diabetes mellitus", "NIDDM"],
    },
    xrefs: ["NCIT:C26747", "DOID:9352", "UMLS:C0011860"],
    parents: ["MONDO:0005015"],
    curation: "curated",
    usage: 1731,
  },
  {
    id: "MONDO:0005147",
    ontology: "MONDO",
    label: { zh: "1 型糖尿病", en: "type 1 diabetes mellitus" },
    definition: {
      zh: "自身免疫介导的胰岛β细胞破坏导致的绝对胰岛素缺乏。",
      en: "Absolute insulin deficiency resulting from autoimmune destruction of pancreatic beta cells.",
    },
    synonyms: {
      zh: ["I 型糖尿病", "胰岛素依赖型糖尿病", "T1DM"],
      en: ["T1DM", "insulin-dependent diabetes mellitus", "IDDM", "juvenile diabetes"],
    },
    xrefs: ["NCIT:C2986", "DOID:9744"],
    parents: ["MONDO:0005015"],
    curation: "curated",
    usage: 688,
  },
  {
    id: "MONDO:0004992",
    ontology: "MONDO",
    label: { zh: "癌症", en: "cancer" },
    definition: {
      zh: "具有侵袭与转移潜能的恶性新生物。",
      en: "A malignant neoplasm with the potential to invade and metastasise.",
    },
    synonyms: { zh: ["恶性肿瘤", "恶性新生物"], en: ["malignant neoplasm", "malignant tumour"] },
    xrefs: ["NCIT:C9305", "DOID:162"],
    parents: ["MONDO:0000001"],
    curation: "curated",
    usage: 1988,
  },
  {
    id: "MONDO:0008903",
    ontology: "MONDO",
    label: { zh: "非小细胞肺癌", en: "non-small cell lung carcinoma" },
    definition: {
      zh: "除小细胞癌以外的肺上皮来源恶性肿瘤，含腺癌、鳞癌与大细胞癌。",
      en: "Lung carcinoma of epithelial origin other than small cell, including adenocarcinoma, squamous cell and large cell carcinoma.",
    },
    synonyms: { zh: ["NSCLC", "非小细胞肺癌"], en: ["NSCLC", "non small cell lung cancer"] },
    xrefs: ["NCIT:C2926", "DOID:3908", "UMLS:C0007131"],
    parents: ["MONDO:0004992"],
    curation: "curated",
    usage: 1244,
  },
  {
    id: "MONDO:0007254",
    ontology: "MONDO",
    label: { zh: "乳腺癌", en: "breast carcinoma" },
    definition: {
      zh: "起源于乳腺上皮组织的恶性肿瘤。",
      en: "A malignant tumour arising from the epithelium of the breast.",
    },
    synonyms: { zh: ["乳癌", "乳腺恶性肿瘤"], en: ["breast cancer", "mammary carcinoma"] },
    xrefs: ["NCIT:C4872", "DOID:1612"],
    parents: ["MONDO:0004992"],
    curation: "curated",
    usage: 1377,
  },
  {
    id: "MONDO:0008383",
    ontology: "MONDO",
    label: { zh: "类风湿关节炎", en: "rheumatoid arthritis" },
    definition: {
      zh: "以对称性多关节滑膜炎与骨侵蚀为特征的系统性自身免疫病。",
      en: "A systemic autoimmune disease characterised by symmetric polyarticular synovitis and bone erosion.",
    },
    synonyms: { zh: ["RA", "风湿性关节炎（误用）"], en: ["RA"] },
    xrefs: ["NCIT:C2884", "DOID:7148"],
    parents: ["MONDO:0000001"],
    curation: "curated",
    usage: 731,
  },

  // ---------------------------------------------------------------- ChEBI ----
  {
    id: "CHEBI:24431",
    ontology: "CHEBI",
    label: { zh: "化学实体", en: "chemical entity" },
    definition: {
      zh: "在化学上可识别的物理实体，是 ChEBI 结构分支的根节点。",
      en: "A physical entity of interest in chemistry, the root of the ChEBI structural branch.",
    },
    synonyms: { zh: ["化学物质"], en: ["chemical substance"] },
    xrefs: [],
    parents: [],
    curation: "curated",
    usage: 0,
  },
  {
    id: "CHEBI:23367",
    ontology: "CHEBI",
    label: { zh: "分子实体", en: "molecular entity" },
    definition: {
      zh: "任何组成明确的化学实体，如原子、分子、离子或自由基。",
      en: "Any constitutionally or isotopically distinct atom, molecule, ion, radical or complex.",
    },
    synonyms: { zh: ["分子物种"], en: ["molecular species"] },
    xrefs: [],
    parents: ["CHEBI:24431"],
    curation: "curated",
    usage: 0,
  },
  {
    id: "CHEBI:15365",
    ontology: "CHEBI",
    label: { zh: "乙酰水杨酸（阿司匹林）", en: "acetylsalicylic acid" },
    definition: {
      zh: "水杨酸的乙酰化衍生物，不可逆抑制环氧化酶，用于镇痛、抗炎与抗血小板。",
      en: "The acetate ester of salicylic acid; an irreversible cyclooxygenase inhibitor used as analgesic, anti-inflammatory and antiplatelet agent.",
    },
    synonyms: {
      zh: ["阿司匹林", "乙酰柳酸", "ASA"],
      en: ["aspirin", "ASA", "2-acetoxybenzoic acid"],
    },
    xrefs: ["DrugBank:DB00945", "UNII:R16CO5Y76E", "CAS:50-78-2", "ATC:B01AC06"],
    parents: ["CHEBI:23367"],
    curation: "curated",
    usage: 1591,
  },
  {
    id: "CHEBI:6801",
    ontology: "CHEBI",
    label: { zh: "二甲双胍", en: "metformin" },
    definition: {
      zh: "双胍类口服降糖药，抑制肝糖输出并改善外周胰岛素敏感性。",
      en: "A biguanide oral hypoglycaemic agent that reduces hepatic glucose output and improves peripheral insulin sensitivity.",
    },
    synonyms: {
      zh: ["盐酸二甲双胍", "甲福明", "Glucophage"],
      en: ["metformin hydrochloride", "dimethylbiguanide", "Glucophage"],
    },
    xrefs: ["DrugBank:DB00331", "UNII:9100L32L2N", "CAS:657-24-9", "ATC:A10BA02"],
    parents: ["CHEBI:23367"],
    curation: "curated",
    usage: 1418,
  },
  {
    id: "CHEBI:15765",
    ontology: "CHEBI",
    label: { zh: "左旋多巴", en: "levodopa" },
    definition: {
      zh: "多巴胺前体，可透过血脑屏障，为帕金森病一线替代治疗药物。",
      en: "A dopamine precursor able to cross the blood-brain barrier; first-line replacement therapy for Parkinson disease.",
    },
    synonyms: { zh: ["L-多巴", "L-DOPA"], en: ["L-DOPA", "L-dopa", "3,4-dihydroxy-L-phenylalanine"] },
    xrefs: ["DrugBank:DB01235", "UNII:46627O600J", "CAS:59-92-7", "ATC:N04BA01"],
    parents: ["CHEBI:23367"],
    curation: "curated",
    usage: 964,
  },
  {
    id: "CHEBI:45783",
    ontology: "CHEBI",
    label: { zh: "伊马替尼", en: "imatinib" },
    definition: {
      zh: "BCR-ABL 酪氨酸激酶抑制剂，用于慢性髓性白血病与 GIST。",
      en: "A BCR-ABL tyrosine kinase inhibitor used in chronic myeloid leukaemia and GIST.",
    },
    synonyms: { zh: ["甲磺酸伊马替尼", "格列卫"], en: ["imatinib mesylate", "Gleevec", "Glivec", "STI-571"] },
    xrefs: ["DrugBank:DB00619", "UNII:BKJ8M8G5HI", "CAS:152459-95-5", "ATC:L01EA01"],
    parents: ["CHEBI:23367"],
    curation: "curated",
    usage: 605,
  },
  {
    id: "CHEBI:39548",
    ontology: "CHEBI",
    label: { zh: "阿托伐他汀", en: "atorvastatin" },
    definition: {
      zh: "HMG-CoA 还原酶抑制剂，用于降低 LDL 胆固醇。",
      en: "An HMG-CoA reductase inhibitor used to lower LDL cholesterol.",
    },
    synonyms: { zh: ["立普妥", "阿托伐他汀钙"], en: ["Lipitor", "atorvastatin calcium"] },
    xrefs: ["DrugBank:DB01076", "UNII:A0JWA85V8F", "CAS:134523-00-5", "ATC:C10AA05"],
    parents: ["CHEBI:23367"],
    curation: "curated",
    usage: 812,
  },
  {
    id: "CHEBI:33232",
    ontology: "CHEBI",
    label: { zh: "应用（角色）", en: "application (role)" },
    definition: {
      zh: "描述化学实体在人类活动中的用途，是 ChEBI 角色分支的入口。",
      en: "A role describing the use of a chemical entity in human activity; entry point of the ChEBI role branch.",
    },
    synonyms: { zh: ["用途角色"], en: ["use role"] },
    xrefs: [],
    parents: ["CHEBI:24431"],
    curation: "curated",
    usage: 0,
  },
  {
    id: "CHEBI:35610",
    ontology: "CHEBI",
    label: { zh: "抗肿瘤药", en: "antineoplastic agent" },
    definition: {
      zh: "抑制或阻止恶性肿瘤生长与扩散的药物角色。",
      en: "A role for substances that inhibit or prevent the growth and spread of malignant tumours.",
    },
    synonyms: { zh: ["抗癌药", "细胞毒药物"], en: ["anticancer agent", "antitumour agent"] },
    xrefs: ["NCIT:C274"],
    parents: ["CHEBI:33232"],
    curation: "curated",
    usage: 356,
  },
  {
    id: "CHEBI:35480",
    ontology: "CHEBI",
    label: { zh: "镇痛药", en: "analgesic" },
    definition: {
      zh: "在不引起意识丧失的前提下缓解疼痛的药物角色。",
      en: "A role for agents that relieve pain without loss of consciousness.",
    },
    synonyms: { zh: ["止痛药"], en: ["painkiller", "antinociceptive agent"] },
    xrefs: ["NCIT:C594"],
    parents: ["CHEBI:33232"],
    curation: "curated",
    usage: 288,
  },
  {
    id: "CHEBI:35526",
    ontology: "CHEBI",
    label: { zh: "降血糖药", en: "hypoglycaemic agent" },
    definition: {
      zh: "降低血糖浓度的药物角色。",
      en: "A role for agents that lower blood glucose concentration.",
    },
    synonyms: { zh: ["抗糖尿病药", "降糖药"], en: ["antidiabetic agent", "hypoglycemic agent"] },
    xrefs: ["NCIT:C29711"],
    parents: ["CHEBI:33232"],
    curation: "curated",
    usage: 402,
  },

  // ------------------------------------------------------------------ HPO ----
  {
    id: "HP:0000001",
    ontology: "HP",
    label: { zh: "全部", en: "All" },
    definition: { zh: "HPO 的根节点。", en: "Root of the Human Phenotype Ontology." },
    synonyms: { zh: [], en: [] },
    xrefs: [],
    parents: [],
    curation: "curated",
    usage: 0,
  },
  {
    id: "HP:0000118",
    ontology: "HP",
    label: { zh: "表型异常", en: "Phenotypic abnormality" },
    definition: {
      zh: "描述个体表型层面的异常表现。",
      en: "A phenotypic abnormality observed in an individual.",
    },
    synonyms: { zh: ["临床异常"], en: ["organ abnormality"] },
    xrefs: [],
    parents: ["HP:0000001"],
    curation: "curated",
    usage: 0,
  },
  {
    id: "HP:0000707",
    ontology: "HP",
    label: { zh: "神经系统异常", en: "Abnormality of the nervous system" },
    definition: {
      zh: "中枢或外周神经系统的结构或功能异常。",
      en: "An abnormality of the structure or function of the central or peripheral nervous system.",
    },
    synonyms: { zh: ["神经学异常"], en: ["Neurologic abnormality"] },
    xrefs: ["UMLS:C0497552"],
    parents: ["HP:0000118"],
    curation: "curated",
    usage: 233,
  },
  {
    id: "HP:0001300",
    ontology: "HP",
    label: { zh: "帕金森样症状", en: "Parkinsonism" },
    definition: {
      zh: "以运动迟缓合并静止性震颤、肌强直或姿势不稳的临床综合征。",
      en: "A clinical syndrome of bradykinesia combined with resting tremor, rigidity or postural instability.",
    },
    synonyms: { zh: ["帕金森综合征"], en: ["Parkinsonian features", "parkinsonian syndrome"] },
    xrefs: ["UMLS:C0242422"],
    parents: ["HP:0000707"],
    curation: "curated",
    usage: 517,
  },
  {
    id: "HP:0001337",
    ontology: "HP",
    label: { zh: "震颤", en: "Tremor" },
    definition: {
      zh: "身体某部位不自主的节律性振荡运动。",
      en: "An unintentional, oscillating to-and-fro movement of a body part.",
    },
    synonyms: { zh: ["颤抖"], en: ["Trembling", "shaking"] },
    xrefs: ["UMLS:C0040822"],
    parents: ["HP:0001300"],
    curation: "curated",
    usage: 741,
  },
  {
    id: "HP:0002322",
    ontology: "HP",
    label: { zh: "静止性震颤", en: "Resting tremor" },
    definition: {
      zh: "肢体在完全支撑、无自主活动时出现的震颤。",
      en: "A tremor present in a body part that is fully supported against gravity and not voluntarily activated.",
    },
    synonyms: { zh: ["静息性震颤"], en: ["Tremor at rest"] },
    xrefs: ["UMLS:C0234376"],
    parents: ["HP:0001337"],
    curation: "curated",
    usage: 322,
  },
  {
    id: "HP:0001268",
    ontology: "HP",
    label: { zh: "认知功能减退", en: "Mental deterioration" },
    definition: {
      zh: "既往获得的认知能力出现进展性丧失。",
      en: "Progressive loss of previously acquired cognitive abilities.",
    },
    synonyms: { zh: ["痴呆", "认知衰退"], en: ["Dementia", "cognitive decline"] },
    xrefs: ["UMLS:C0234985"],
    parents: ["HP:0000707"],
    curation: "curated",
    usage: 468,
  },
  {
    id: "HP:0001939",
    ontology: "HP",
    label: { zh: "代谢/稳态异常", en: "Abnormality of metabolism/homeostasis" },
    definition: {
      zh: "代谢过程或内环境稳态调节的异常。",
      en: "An abnormality of metabolic processes or homeostatic regulation.",
    },
    synonyms: { zh: ["代谢异常"], en: ["Metabolic abnormality"] },
    xrefs: [],
    parents: ["HP:0000118"],
    curation: "curated",
    usage: 174,
  },
  {
    id: "HP:0003074",
    ontology: "HP",
    label: { zh: "高血糖", en: "Hyperglycemia" },
    definition: {
      zh: "血液中葡萄糖浓度高于参考范围上限。",
      en: "An increased concentration of glucose in the blood above the reference range.",
    },
    synonyms: { zh: ["血糖升高"], en: ["High blood sugar", "elevated blood glucose"] },
    xrefs: ["UMLS:C0020456"],
    parents: ["HP:0001939"],
    curation: "curated",
    usage: 596,
  },

  // --------------------------------------------------------------- UBERON ----
  {
    id: "UBERON:0000061",
    ontology: "UBERON",
    label: { zh: "解剖结构", en: "anatomical structure" },
    definition: {
      zh: "由生物发育过程产生的、具有明确边界的物质结构。",
      en: "A material anatomical entity with mereological granularity, generated by a developmental process.",
    },
    synonyms: { zh: ["解剖实体"], en: ["anatomical entity"] },
    xrefs: [],
    parents: [],
    curation: "curated",
    usage: 0,
  },
  {
    id: "UBERON:0000062",
    ontology: "UBERON",
    label: { zh: "器官", en: "organ" },
    definition: {
      zh: "由多种组织组成、承担特定生理功能的解剖结构。",
      en: "An anatomical structure composed of multiple tissue types that performs a specific physiological function.",
    },
    synonyms: { zh: ["脏器"], en: [] },
    xrefs: ["FMA:67498"],
    parents: ["UBERON:0000061"],
    curation: "curated",
    usage: 0,
  },
  {
    id: "UBERON:0000955",
    ontology: "UBERON",
    label: { zh: "脑", en: "brain" },
    definition: {
      zh: "中枢神经系统位于颅腔内的部分。",
      en: "The portion of the central nervous system contained within the cranium.",
    },
    synonyms: { zh: ["大脑（广义）"], en: ["encephalon"] },
    xrefs: ["FMA:50801", "MA:0000168"],
    parents: ["UBERON:0000062"],
    curation: "curated",
    usage: 388,
  },
  {
    id: "UBERON:0002038",
    ontology: "UBERON",
    label: { zh: "黑质", en: "substantia nigra" },
    definition: {
      zh: "中脑内富含多巴胺能神经元的核团，其致密部退变与帕金森病相关。",
      en: "A midbrain nucleus rich in dopaminergic neurons; degeneration of its pars compacta underlies Parkinson disease.",
    },
    synonyms: { zh: ["黑质核"], en: ["SN", "nucleus niger"] },
    xrefs: ["FMA:67947"],
    parents: ["UBERON:0000955"],
    curation: "curated",
    usage: 141,
  },
  {
    id: "UBERON:0001264",
    ontology: "UBERON",
    label: { zh: "胰腺", en: "pancreas" },
    definition: {
      zh: "兼具外分泌与内分泌功能的腹腔器官。",
      en: "An abdominal organ with both exocrine and endocrine functions.",
    },
    synonyms: { zh: [], en: [] },
    xrefs: ["FMA:7198"],
    parents: ["UBERON:0000062"],
    curation: "curated",
    usage: 204,
  },
  {
    id: "UBERON:0000006",
    ontology: "UBERON",
    label: { zh: "胰岛", en: "islet of Langerhans" },
    definition: {
      zh: "胰腺内分泌细胞团，分泌胰岛素与胰高血糖素。",
      en: "A cluster of endocrine cells in the pancreas secreting insulin and glucagon.",
    },
    synonyms: { zh: ["朗格汉斯岛"], en: ["pancreatic islet"] },
    xrefs: ["FMA:16016"],
    parents: ["UBERON:0001264"],
    curation: "curated",
    usage: 88,
  },
  {
    id: "UBERON:0002048",
    ontology: "UBERON",
    label: { zh: "肺", en: "lung" },
    definition: {
      zh: "进行气体交换的呼吸器官。",
      en: "The respiratory organ where gas exchange takes place.",
    },
    synonyms: { zh: [], en: [] },
    xrefs: ["FMA:7195"],
    parents: ["UBERON:0000062"],
    curation: "curated",
    usage: 275,
  },

  // ------------------------------------------------------------------ ATC ----
  {
    id: "ATC:N04",
    ontology: "ATC",
    label: { zh: "抗帕金森病药", en: "Anti-Parkinson drugs" },
    definition: {
      zh: "ATC 第 4 层级前的治疗大类，涵盖抗胆碱与多巴胺能药物。",
      en: "ATC therapeutic group covering anticholinergic and dopaminergic anti-Parkinson agents.",
    },
    synonyms: { zh: [], en: [] },
    xrefs: [],
    parents: [],
    curation: "curated",
    usage: 63,
  },
  {
    id: "ATC:N04B",
    ontology: "ATC",
    label: { zh: "多巴胺能药物", en: "Dopaminergic agents" },
    definition: {
      zh: "通过补充或模拟多巴胺发挥作用的抗帕金森药物。",
      en: "Anti-Parkinson agents acting by replacing or mimicking dopamine.",
    },
    synonyms: { zh: [], en: [] },
    xrefs: [],
    parents: ["ATC:N04"],
    curation: "curated",
    usage: 51,
  },
  {
    id: "ATC:N04BA01",
    ontology: "ATC",
    label: { zh: "左旋多巴", en: "Levodopa" },
    definition: {
      zh: "ATC 第 5 层级化学物质编码，对应左旋多巴单方制剂。",
      en: "ATC 5th-level chemical substance code for single-ingredient levodopa preparations.",
    },
    synonyms: { zh: ["L-多巴"], en: ["L-DOPA"] },
    xrefs: ["CHEBI:15765"],
    parents: ["ATC:N04B"],
    curation: "curated",
    usage: 44,
  },
  {
    id: "ATC:A10",
    ontology: "ATC",
    label: { zh: "糖尿病用药", en: "Drugs used in diabetes" },
    definition: {
      zh: "用于糖尿病治疗的 ATC 治疗大类。",
      en: "ATC therapeutic group for drugs used in the treatment of diabetes.",
    },
    synonyms: { zh: [], en: [] },
    xrefs: [],
    parents: [],
    curation: "curated",
    usage: 77,
  },
  {
    id: "ATC:A10BA02",
    ontology: "ATC",
    label: { zh: "二甲双胍", en: "Metformin" },
    definition: {
      zh: "ATC 第 5 层级编码，对应二甲双胍单方口服制剂。",
      en: "ATC 5th-level code for single-ingredient oral metformin preparations.",
    },
    synonyms: { zh: [], en: [] },
    xrefs: ["CHEBI:6801"],
    parents: ["ATC:A10"],
    curation: "curated",
    usage: 69,
  },
];

export const termById = new Map(terms.map((t) => [t.id, t]));

export const childrenOf = (id: string) => terms.filter((t) => t.parents.includes(id));

export const rootsOf = (ontology: string) =>
  terms.filter((t) => t.ontology === ontology && t.parents.length === 0);

export const termsOf = (ontology: string) => terms.filter((t) => t.ontology === ontology);

export const ancestorPath = (id: string): string[] => {
  const term = termById.get(id);
  if (!term || term.parents.length === 0) return [id];
  return [...ancestorPath(term.parents[0]), id];
};

export const searchTerms = (query: string, locale: Locale, ontologyFilter?: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = terms
    .filter((t) => !ontologyFilter || t.ontology === ontologyFilter)
    .map((term) => {
      const haystacks: { value: string; weight: number }[] = [
        { value: term.id.toLowerCase(), weight: 1 },
        { value: term.label[locale].toLowerCase(), weight: 1 },
        { value: term.label[locale === "zh" ? "en" : "zh"].toLowerCase(), weight: 0.9 },
        ...term.synonyms.zh.map((s) => ({ value: s.toLowerCase(), weight: 0.8 })),
        ...term.synonyms.en.map((s) => ({ value: s.toLowerCase(), weight: 0.8 })),
        ...term.xrefs.map((s) => ({ value: s.toLowerCase(), weight: 0.7 })),
      ];
      let best = 0;
      let matchedOn = "";
      for (const h of haystacks) {
        let s = 0;
        if (h.value === q) s = 1;
        else if (h.value.startsWith(q)) s = 0.85;
        else if (h.value.includes(q)) s = 0.65;
        else {
          // Typo recovery, mirroring the workbench normalizer: slide a window of
          // the query's token count over the candidate string. Always scores
          // below a literal match.
          const queryTokens = q.split(/\s+/).filter(Boolean);
          const valueTokens = h.value.split(/\s+/).filter(Boolean);
          for (let i = 0; i + queryTokens.length <= valueTokens.length; i += 1) {
            const sim = similarity(valueTokens.slice(i, i + queryTokens.length).join(" "), q);
            if (sim >= 0.78) s = Math.max(s, sim * 0.6);
          }
        }
        if (s * h.weight > best) {
          best = s * h.weight;
          matchedOn = h.value;
        }
      }
      return { term, score: best, matchedOn };
    })
    .filter((r) => r.score > 0);
  return scored.sort((a, b) => b.score - a.score || b.term.usage - a.term.usage).slice(0, 40);
};
