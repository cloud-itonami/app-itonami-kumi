<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kumi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kumi-v1`
- **Display Name**: Kumi 組 — Community Entity Graph Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kumiCommunityGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kumiCommunityGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommunityUnit` (PK: `entityId`) — A political, religious, cultural, historical, sports, civic-neighborhood, or labor community modeled as an organizational unit (never an individual person).
- `CommunityTie` (PK: `tieId`) — An edge connecting two community units, typed as follows, depends-on, or influences.
- `JunkanRegime` (PK: `regimeId`) — Computed loop-regime read for a community subgraph: virtuous (好循環), vicious (悪循環), neutral, or transitioning.
- `KanameLeverageRead` (PK: `leverageId`) — A kaname-compatible leverage read over the power-mirror lineage, computed on read only for a community unit.
- `SeedCommunity` (PK: `seedId`) — A seed-data record loaded from data/seed-communities.kotoba.edn for bootstrapping the community graph.
- `GraphSnapshot` (PK: `snapshotId`) — An immutable point-in-time capture of the community-entity graph for audit and replay.
