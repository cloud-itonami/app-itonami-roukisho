export const REPO_FULL_NAME = "cloud-itonami/app-itonami-roukisho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-roukisho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.roukishoregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRoukisho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Roukisho Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking the hierarchical directory of Labor Standards Inspection Offices and their communication records with the public." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "CommunicationRecord": "entityId",
  "CustodyManifest": "entityId",
  "ActorDescriptor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-office": {
    "objectType": "RoukishoOffice",
    "primaryKey": "entityId"
  },
  "log-communication": {
    "objectType": "CommunicationRecord",
    "primaryKey": "entityId"
  },
  "verify-custody": {
    "objectType": "CustodyManifest",
    "primaryKey": "entityId"
  },
  "deploy-actor": {
    "objectType": "ActorDescriptor",
    "primaryKey": "entityId"
  },
  "deactivate-office": {
    "objectType": "RoukishoOffice",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
