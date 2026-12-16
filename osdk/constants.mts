export const REPO_FULL_NAME = "cloud-itonami/app-itonami-roukisho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-roukisho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.roukishoregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRoukisho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Roukisho Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Labor Standards Inspection Offices (Roukisho) across the hierarchical structure of the Ministry of Health, Labour and Welfare, including actor deployments, custody manifests, and" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "roukishoRegistryToRepositoryAnchor",
    "fromObject": "RoukishoOffice",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "roukishoRegistryToCanonicalParent",
    "fromObject": "RoukishoOffice",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/roukisho-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RoukishoOffice": "entityId",
  "LaborBureau": "entityId",
  "ActorDescriptor": "entityId",
  "CustodyManifest": "entityId",
  "CommunicationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-office": {
    "objectType": "RoukishoOffice",
    "primaryKey": "entityId"
  },
  "deploy-actor": {
    "objectType": "ActorDescriptor",
    "primaryKey": "entityId"
  },
  "verify-custody": {
    "objectType": "CustodyManifest",
    "primaryKey": "entityId"
  },
  "log-communication": {
    "objectType": "CommunicationRecord",
    "primaryKey": "entityId"
  },
  "deactivate-office": {
    "objectType": "RoukishoOffice",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
