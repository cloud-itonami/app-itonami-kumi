import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kumi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommunityUnit = defineObject({
  apiName: "CommunityUnit",
  displayName: "組 — Community Unit",
  pluralDisplayName: "組 — Community Units",
  description: "A public-role community or organization unit (never an individual person) that serves as a node in the kumi graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    communityName: str(),
    communityCategory: str(),
    jurisdictionScope: str(),
    isExternal: bool(),
    registeredAt: ts(),
    tieId: str(),
    seedId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunityTie = defineObject({
  apiName: "CommunityTie",
  displayName: "縁 — Community Tie",
  pluralDisplayName: "縁 — Community Ties",
  description: "An edge connecting two community units, typed as follows, depends-on, or influences.",
  primaryKeyPropertyApiName: "tieId",
  titlePropertyApiName: "tieId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tieId: str(),
    tieType: str(),
    tieWeight: dbl(),
    tieDirection: str(),
    establishedAt: ts(),
    isVerified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJunkanRegime = defineObject({
  apiName: "JunkanRegime",
  displayName: "循環 — Junkan Loop Regime",
  pluralDisplayName: "循環 — Junkan Loop Regimes",
  description: "A computed read-only regime classification (好循環 virtuous, 悪循環 vicious, neutral, or transitioning) derived from the aggregate stock/flow dynamics of connected community units.",
  primaryKeyPropertyApiName: "regimeId",
  titlePropertyApiName: "regimeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regimeId: str(),
    regimeLabel: str(),
    loopScore: dbl(),
    feedbackCount: int(),
    computedAt: ts(),
    isTransitioning: bool(),
    snapshotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKanameLeverageRead = defineObject({
  apiName: "KanameLeverageRead",
  displayName: "要 — Kaname Leverage Read",
  pluralDisplayName: "要 — Kaname Leverage Reads",
  description: "A kaname-compatible leverage read over the power-mirror lineage, computed on read only from the kumi community graph.",
  primaryKeyPropertyApiName: "leverageId",
  titlePropertyApiName: "leverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    leverageId: str(),
    leverageScore: dbl(),
    mirrorDepth: int(),
    influenceReach: int(),
    computedAt: ts(),
    isCouncilGated: bool(),
    snapshotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphSnapshot = defineObject({
  apiName: "GraphSnapshot",
  displayName: "写し — Graph Snapshot",
  pluralDisplayName: "写し — Graph Snapshots",
  description: "An immutable point-in-time snapshot of the kumi community-entity graph, used for reproducibility and audit.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    snapshotTimestamp: ts(),
    nodeCount: int(),
    edgeCount: int(),
    snapshotLabel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedCommunity = defineObject({
  apiName: "SeedCommunity",
  displayName: "種 — Seed Community",
  pluralDisplayName: "種 — Seed Communitys",
  description: "A seed community record from data/seed-communities.kotoba.edn used to bootstrap the kumi graph.",
  primaryKeyPropertyApiName: "seedId",
  titlePropertyApiName: "seedId",
  implementsInterfaces: interfaceMapping,
  properties: {
    seedId: str(),
    seedName: str(),
    seedCategory: str(),
    initialTieCount: int(),
    loadedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommunityHasTie = defineLink({
  apiName: "communityHasTie",
  one: {
    object: objCommunityUnit,
    metadata: {
      apiName: "outgoingTies",
      displayName: "outgoingTies",
      pluralDisplayName: "outgoingTies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityTie,
    metadata: {
      apiName: "sourceCommunity",
      displayName: "sourceCommunity",
      pluralDisplayName: "sourceCommunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTieConnectsTo = defineLink({
  apiName: "tieConnectsTo",
  one: {
    object: objCommunityTie,
    metadata: {
      apiName: "targetCommunity",
      displayName: "targetCommunity",
      pluralDisplayName: "targetCommunity",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityUnit,
    metadata: {
      apiName: "connectingTies",
      displayName: "connectingTies",
      pluralDisplayName: "connectingTies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tieId",
});

export const linkGraphYieldsRegime = defineLink({
  apiName: "graphYieldsRegime",
  one: {
    object: objGraphSnapshot,
    metadata: {
      apiName: "derivedRegimes",
      displayName: "derivedRegimes",
      pluralDisplayName: "derivedRegimes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJunkanRegime,
    metadata: {
      apiName: "sourceSnapshot",
      displayName: "sourceSnapshot",
      pluralDisplayName: "sourceSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkSnapshotEnablesLeverage = defineLink({
  apiName: "snapshotEnablesLeverage",
  one: {
    object: objGraphSnapshot,
    metadata: {
      apiName: "leverageReads",
      displayName: "leverageReads",
      pluralDisplayName: "leverageReads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKanameLeverageRead,
    metadata: {
      apiName: "sourceSnapshot",
      displayName: "sourceSnapshot",
      pluralDisplayName: "sourceSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkSeedPopulatesUnit = defineLink({
  apiName: "seedPopulatesUnit",
  one: {
    object: objSeedCommunity,
    metadata: {
      apiName: "seededUnits",
      displayName: "seededUnits",
      pluralDisplayName: "seededUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityUnit,
    metadata: {
      apiName: "originSeed",
      displayName: "originSeed",
      pluralDisplayName: "originSeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "seedId",
});

export const actionRegisterCommunityUnit = defineCreateObjectAction({
  objectType: objCommunityUnit,
  apiName: "register-community-unit",
  displayName: "Register Community Unit",
  description: "Register a new external community or organization unit as a node in the kumi graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    communityName: reqStr(),
    communityCategory: reqStr(),
    jurisdictionScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishCommunityTie = defineCreateObjectAction({
  objectType: objCommunityTie,
  apiName: "establish-community-tie",
  displayName: "Establish Community Tie",
  description: "Create a typed edge (follows, depends-on, or influences) between two community units.",
  status: "active",
  parameterConfiguration: {
    tieId: reqStr(),
    tieType: reqStr(),
    tieWeight: reqDbl(),
    tieDirection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeJunkanRegime = defineCreateObjectAction({
  objectType: objJunkanRegime,
  apiName: "compute-junkan-regime",
  displayName: "Compute Junkan Regime",
  description: "Trigger a read-only computation of the junkan loop regime from the current graph state.",
  status: "active",
  parameterConfiguration: {
    regimeId: reqStr(),
    regimeLabel: reqStr(),
    loopScore: reqDbl(),
    feedbackCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateKanameLeverage = defineCreateObjectAction({
  objectType: objKanameLeverageRead,
  apiName: "generate-kaname-leverage",
  displayName: "Generate Kaname Leverage Read",
  description: "Produce a kaname-compatible leverage read over the power-mirror lineage from the community graph.",
  status: "active",
  parameterConfiguration: {
    leverageId: reqStr(),
    leverageScore: reqDbl(),
    mirrorDepth: reqInt(),
    influenceReach: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureGraphSnapshot = defineCreateObjectAction({
  objectType: objGraphSnapshot,
  apiName: "capture-graph-snapshot",
  displayName: "Capture Graph Snapshot",
  description: "Take an immutable point-in-time snapshot of the kumi community-entity graph for audit and reproducibility.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    snapshotTimestamp: reqTs(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLoadSeedCommunity = defineCreateObjectAction({
  objectType: objSeedCommunity,
  apiName: "load-seed-community",
  displayName: "Load Seed Community",
  description: "Load a seed community record from seed-communities.kotoba.edn into the graph bootstrap.",
  status: "active",
  parameterConfiguration: {
    seedId: reqStr(),
    seedName: reqStr(),
    seedCategory: reqStr(),
    initialTieCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
