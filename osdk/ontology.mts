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

export const objRoukishoOffice = defineObject({
  apiName: "RoukishoOffice",
  displayName: "Labor Standards Inspection Office",
  pluralDisplayName: "Labor Standards Inspection Offices",
  description: "A local Labor Standards Inspection Office (Roukisho) within the hierarchical directory of the Ministry of Health, Labour and Welfare.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officeCode: str(),
    prefectureName: str(),
    isActive: bool(),
    lastUpdated: ts(),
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

export const objLaborBureau = defineObject({
  apiName: "LaborBureau",
  displayName: "Labor Bureau",
  pluralDisplayName: "Labor Bureaus",
  description: "A regional Labor Bureau (Rodo Kyoku) serving as an intermediate administrative layer between the Ministry and local inspection offices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bureauCode: str(),
    regionName: str(),
    supervisoryLevel: int(),
    establishedDate: ts(),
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

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "Metadata describing a deployed WASM actor instance responsible for managing registry operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    deploymentTarget: str(),
    isDeployed: bool(),
    deploymentTimestamp: ts(),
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

export const objCustodyManifest = defineObject({
  apiName: "CustodyManifest",
  displayName: "Custody Manifest",
  pluralDisplayName: "Custody Manifests",
  description: "A manifest documenting the custody chain and integrity verification of preserved repository artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDigest: str(),
    fileCount: int(),
    totalBytes: int(),
    verifiedAt: ts(),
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

export const objCommunicationRecord = defineObject({
  apiName: "CommunicationRecord",
  displayName: "Communication Record",
  pluralDisplayName: "Communication Records",
  description: "A record of communication between a Roukisho office and external parties via phone, FAX, mail, or in-person visits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelType: str(),
    subject: str(),
    occurredAt: ts(),
    isResolved: bool(),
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

export const linkOfficeHasCommunication = defineLink({
  apiName: "officeHasCommunication",
  one: {
    object: objRoukishoOffice,
    metadata: {
      apiName: "communicationRecords",
      displayName: "communicationRecords",
      pluralDisplayName: "communicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunicationRecord,
    metadata: {
      apiName: "associatedOffice",
      displayName: "associatedOffice",
      pluralDisplayName: "associatedOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManagesOffice = defineLink({
  apiName: "actorManagesOffice",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "managedOffices",
      displayName: "managedOffices",
      pluralDisplayName: "managedOffices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoukishoOffice,
    metadata: {
      apiName: "managingActor",
      displayName: "managingActor",
      pluralDisplayName: "managingActor",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "roukishoRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "roukishoRegistryGovernedRecords",
      displayName: "roukishoRegistryGovernedRecords",
      pluralDisplayName: "roukishoRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoukishoOffice,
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
  apiName: "roukishoRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "roukishoRegistryDomainItems",
      displayName: "roukishoRegistryDomainItems",
      pluralDisplayName: "roukishoRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoukishoOffice,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNewOffice = defineCreateObjectAction({
  objectType: objRoukishoOffice,
  apiName: "register-new-office",
  displayName: "Register New Office",
  description: "Registers a new Labor Standards Inspection Office in the registry with validated administrative codes.",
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

export const actionDeployActor = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "deploy-actor",
  displayName: "Deploy Actor",
  description: "Initiates deployment of a WASM actor to the specified target environment and updates deployment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    deploymentTarget: reqStr(),
    isDeployed: reqBool(),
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
  description: "Performs integrity verification of the custody manifest against source artifact digests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    fileCount: reqInt(),
    totalBytes: reqInt(),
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
  description: "Records a new communication event associated with a Roukisho office.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channelType: reqStr(),
    subject: reqStr(),
    occurredAt: reqTs(),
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
  description: "Marks a Labor Standards Inspection Office as inactive in the registry.",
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
