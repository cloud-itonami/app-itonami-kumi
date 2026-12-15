export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kumicommunitygraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kumi 組 — Community Entity Graph Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for graphing external political, religious, cultural, historical, sports, civic-neighborhood, and labor communities as units, connected by follows/depends-on/influences ties, with junkan-styl" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "GraphSnapshot": "snapshotId",
  "SeedCommunity": "seedId"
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
  "capture-graph-snapshot": {
    "objectType": "GraphSnapshot",
    "primaryKey": "snapshotId"
  },
  "load-seed-community": {
    "objectType": "SeedCommunity",
    "primaryKey": "seedId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
