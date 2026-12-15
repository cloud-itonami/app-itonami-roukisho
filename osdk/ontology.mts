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
  description: "Common governed interface for cloud-itonami/app-itonami-roukisho under ADR-2608130100 and ADR-0093.",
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

export const objRoukishoOffice = defineObject({
  apiName: "RoukishoOffice",
  displayName: "Roukisho Office",
  pluralDisplayName: "Roukisho Offices",
  description: "A Labor Standards Inspection Office (roukisho) within the hierarchical directory structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officeCode: str(),
    prefectureName: str(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLaborBureau = defineObject({
  apiName: "LaborBureau",
  displayName: "Labor Bureau",
  pluralDisplayName: "Labor Bureaus",
  description: "A prefectural Labor Bureau (roudoukyoku) that oversees multiple Roukisho offices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bureauCode: str(),
    regionName: str(),
    contactPhone: str(),
    establishedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunicationRecord = defineObject({
  apiName: "CommunicationRecord",
  displayName: "Communication Record",
  pluralDisplayName: "Communication Records",
  description: "A record of communication between the public and a Roukisho office via phone, FAX, mail, or in-person visit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelType: str(),
    subjectCategory: str(),
    occurredAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyManifest = defineObject({
  apiName: "CustodyManifest",
  displayName: "Custody Manifest",
  pluralDisplayName: "Custody Manifests",
  description: "A manifest documenting the byte-level custody and provenance of archived files.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceHash: str(),
    fileCount: int(),
    totalBytes: int(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "Metadata descriptor for a WASM-based actor runtime used in the registry system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    runtimeVersion: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBureauOverseesOffice = defineLink({
  apiName: "bureauOverseesOffice",
  one: {
    object: objLaborBureau,
    metadata: {
      apiName: "overseenOffices",
      displayName: "overseenOffices",
      pluralDisplayName: "overseenOffices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoukishoOffice,
    metadata: {
      apiName: "overseeingBureau",
      displayName: "overseeingBureau",
      pluralDisplayName: "overseeingBureau",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfficeReceivesCommunication = defineLink({
  apiName: "officeReceivesCommunication",
  one: {
    object: objRoukishoOffice,
    metadata: {
      apiName: "receivedCommunications",
      displayName: "receivedCommunications",
      pluralDisplayName: "receivedCommunications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunicationRecord,
    metadata: {
      apiName: "receivingOffice",
      displayName: "receivingOffice",
      pluralDisplayName: "receivingOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestCoversActor = defineLink({
  apiName: "manifestCoversActor",
  one: {
    object: objCustodyManifest,
    metadata: {
      apiName: "coveredActors",
      displayName: "coveredActors",
      pluralDisplayName: "coveredActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "coveringManifest",
      displayName: "coveringManifest",
      pluralDisplayName: "coveringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProcessesCommunication = defineLink({
  apiName: "actorProcessesCommunication",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "processedCommunications",
      displayName: "processedCommunications",
      pluralDisplayName: "processedCommunications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunicationRecord,
    metadata: {
      apiName: "processingActor",
      displayName: "processingActor",
      pluralDisplayName: "processingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewOffice = defineCreateObjectAction({
  objectType: objRoukishoOffice,
  apiName: "register-new-office",
  displayName: "Register New Office",
  description: "Register a new Labor Standards Inspection Office in the directory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officeCode: reqStr(),
    prefectureName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogCommunication = defineCreateObjectAction({
  objectType: objCommunicationRecord,
  apiName: "log-communication",
  displayName: "Log Communication",
  description: "Record a new communication event with a Roukisho office.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channelType: reqStr(),
    subjectCategory: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCustody = defineCreateObjectAction({
  objectType: objCustodyManifest,
  apiName: "verify-custody",
  displayName: "Verify Custody",
  description: "Run byte-level verification against the source archive hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceHash: reqStr(),
    fileCount: reqInt(),
    totalBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployActor = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "deploy-actor",
  displayName: "Deploy Actor",
  description: "Deploy a new WASM actor instance to the registry runtime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    runtimeVersion: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateOffice = defineCreateObjectAction({
  objectType: objRoukishoOffice,
  apiName: "deactivate-office",
  displayName: "Deactivate Office",
  description: "Mark a Roukisho office as no longer operational.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officeCode: reqStr(),
    prefectureName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
