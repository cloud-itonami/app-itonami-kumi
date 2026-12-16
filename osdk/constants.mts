export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kumicommunitygraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kumi 組 — Community Entity Graph Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for external community-unit graphs with follows/depends-on/influences ties, junkan loop-regime analysis, and kaname leverage reads." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kumiCommunityGraphToRepositoryAnchor",
    "fromObject": "CommunityUnit",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kumiCommunityGraphToCanonicalParent",
    "fromObject": "CommunityUnit",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kumi-community-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommunityUnit": "entityId",
  "CommunityTie": "tieId",
  "JunkanRegime": "regimeId",
  "KanameLeverageRead": "leverageId",
  "SeedCommunity": "seedId",
  "GraphSnapshot": "snapshotId"
} as const;
export const ACTION_BINDINGS = {
  "register-community-unit": {
    "objectType": "CommunityUnit",
    "primaryKey": "entityId"
  },
  "establish-community-tie": {
    "objectType": "CommunityTie",
    "primaryKey": "tieId"
  },
  "compute-junkan-regime": {
    "objectType": "JunkanRegime",
    "primaryKey": "regimeId"
  },
  "generate-kaname-leverage": {
    "objectType": "KanameLeverageRead",
    "primaryKey": "leverageId"
  },
  "load-seed-community": {
    "objectType": "SeedCommunity",
    "primaryKey": "seedId"
  },
  "capture-graph-snapshot": {
    "objectType": "GraphSnapshot",
    "primaryKey": "snapshotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
