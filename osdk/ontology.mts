import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommunityUnit = defineObject({
  apiName: "CommunityUnit",
  displayName: "Community Unit",
  pluralDisplayName: "Community Units",
  description: "A political, religious, cultural, historical, sports, civic-neighborhood, or labor community modeled as an organizational unit (never an individual person).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitName: str(),
    category: str(),
    isicCode: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
    seedId: str(),
    snapshotId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunityTie = defineObject({
  apiName: "CommunityTie",
  displayName: "Community Tie",
  pluralDisplayName: "Community Ties",
  description: "An edge connecting two community units, typed as follows, depends-on, or influences.",
  primaryKeyPropertyApiName: "tieId",
  titlePropertyApiName: "tieId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tieId: str(),
    tieType: str(),
    strength: dbl(),
    establishedTimestamp: ts(),
    reciprocalFlag: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJunkanRegime = defineObject({
  apiName: "JunkanRegime",
  displayName: "Junkan 循環 Regime",
  pluralDisplayName: "Junkan 循環 Regimes",
  description: "Computed loop-regime read for a community subgraph: virtuous (好循環), vicious (悪循環), neutral, or transitioning.",
  primaryKeyPropertyApiName: "regimeId",
  titlePropertyApiName: "regimeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regimeId: str(),
    regimeLabel: str(),
    loopScore: dbl(),
    computedTimestamp: ts(),
    isStale: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKanameLeverageRead = defineObject({
  apiName: "KanameLeverageRead",
  displayName: "Kaname 要 Leverage Read",
  pluralDisplayName: "Kaname 要 Leverage Reads",
  description: "A kaname-compatible leverage read over the power-mirror lineage, computed on read only for a community unit.",
  primaryKeyPropertyApiName: "leverageId",
  titlePropertyApiName: "leverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    leverageId: str(),
    leverageScore: dbl(),
    powerMirrorDepth: int(),
    computedTimestamp: ts(),
    councilGated: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedCommunity = defineObject({
  apiName: "SeedCommunity",
  displayName: "Seed Community",
  pluralDisplayName: "Seed Communitys",
  description: "A seed-data record loaded from data/seed-communities.kotoba.edn for bootstrapping the community graph.",
  primaryKeyPropertyApiName: "seedId",
  titlePropertyApiName: "seedId",
  implementsInterfaces: interfaceMapping,
  properties: {
    seedId: str(),
    sourceFile: str(),
    unitCount: int(),
    loadedTimestamp: ts(),
    validationPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphSnapshot = defineObject({
  apiName: "GraphSnapshot",
  displayName: "Graph Snapshot",
  pluralDisplayName: "Graph Snapshots",
  description: "An immutable point-in-time capture of the community-entity graph for audit and replay.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    nodeCount: int(),
    edgeCount: int(),
    capturedTimestamp: ts(),
    digestHash: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommunityUnitHasTie = defineLink({
  apiName: "communityUnitHasTie",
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
      apiName: "sourceUnit",
      displayName: "sourceUnit",
      pluralDisplayName: "sourceUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommunityUnitHasRegime = defineLink({
  apiName: "communityUnitHasRegime",
  one: {
    object: objCommunityUnit,
    metadata: {
      apiName: "regimeReads",
      displayName: "regimeReads",
      pluralDisplayName: "regimeReads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJunkanRegime,
    metadata: {
      apiName: "subjectUnit",
      displayName: "subjectUnit",
      pluralDisplayName: "subjectUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommunityUnitHasLeverage = defineLink({
  apiName: "communityUnitHasLeverage",
  one: {
    object: objCommunityUnit,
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
      apiName: "subjectUnit",
      displayName: "subjectUnit",
      pluralDisplayName: "subjectUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeedCommunityDefinesUnit = defineLink({
  apiName: "seedCommunityDefinesUnit",
  one: {
    object: objSeedCommunity,
    metadata: {
      apiName: "definedUnits",
      displayName: "definedUnits",
      pluralDisplayName: "definedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityUnit,
    metadata: {
      apiName: "sourceSeed",
      displayName: "sourceSeed",
      pluralDisplayName: "sourceSeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "seedId",
});

export const linkGraphSnapshotCapturesUnit = defineLink({
  apiName: "graphSnapshotCapturesUnit",
  one: {
    object: objGraphSnapshot,
    metadata: {
      apiName: "capturedUnits",
      displayName: "capturedUnits",
      pluralDisplayName: "capturedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityUnit,
    metadata: {
      apiName: "snapshotRecord",
      displayName: "snapshotRecord",
      pluralDisplayName: "snapshotRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kumiCommunityGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kumiCommunityGraphGovernedRecords",
      displayName: "kumiCommunityGraphGovernedRecords",
      pluralDisplayName: "kumiCommunityGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityUnit,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kumiCommunityGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kumiCommunityGraphDomainItems",
      displayName: "kumiCommunityGraphDomainItems",
      pluralDisplayName: "kumiCommunityGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityUnit,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCommunityUnit = defineCreateObjectAction({
  objectType: objCommunityUnit,
  apiName: "register-community-unit",
  displayName: "Register Community Unit",
  description: "Create a new community unit node in the graph with category and ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitName: reqStr(),
    category: reqStr(),
    isicCode: reqStr(),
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
  description: "Create a typed edge (follows/depends-on/influences) between two community units.",
  status: "active",
  parameterConfiguration: {
    tieId: reqStr(),
    tieType: reqStr(),
    strength: reqDbl(),
    establishedTimestamp: reqTs(),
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
  description: "Compute a loop-regime read (virtuous/vicious/neutral/transitioning) for a community subgraph.",
  status: "active",
  parameterConfiguration: {
    regimeId: reqStr(),
    regimeLabel: reqStr(),
    loopScore: reqDbl(),
    computedTimestamp: reqTs(),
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
  displayName: "Generate Kaname Leverage",
  description: "Produce a kaname-compatible leverage read over the power-mirror lineage for a community unit.",
  status: "active",
  parameterConfiguration: {
    leverageId: reqStr(),
    leverageScore: reqDbl(),
    powerMirrorDepth: reqInt(),
    computedTimestamp: reqTs(),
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
  description: "Ingest a seed EDN file to bootstrap community units into the graph.",
  status: "active",
  parameterConfiguration: {
    seedId: reqStr(),
    sourceFile: reqStr(),
    unitCount: reqInt(),
    loadedTimestamp: reqTs(),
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
  description: "Capture an immutable point-in-time snapshot of the full community-entity graph.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    capturedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
