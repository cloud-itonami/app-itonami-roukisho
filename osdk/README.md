<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-roukisho — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-roukisho-v1`
- **Display Name**: Roukisho Registry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `roukishoRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `roukishoRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `RoukishoOffice` (PK: `entityId`) — A local Labor Standards Inspection Office (Roukisho) within the hierarchical directory of the Ministry of Health, Labour and Welfare.
- `LaborBureau` (PK: `entityId`) — A regional Labor Bureau (Rodo Kyoku) serving as an intermediate administrative layer between the Ministry and local inspection offices.
- `ActorDescriptor` (PK: `entityId`) — Metadata describing a deployed WASM actor instance responsible for managing registry operations.
- `CustodyManifest` (PK: `entityId`) — A manifest documenting the custody chain and integrity verification of preserved repository artifacts.
- `CommunicationRecord` (PK: `entityId`) — A record of communication between a Roukisho office and external parties via phone, FAX, mail, or in-person visits.
