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

export const objFareOffer = defineObject({
  apiName: "FareOffer",
  displayName: "Fare Offer",
  pluralDisplayName: "Fare Offers",
  description: "A single flight fare offer observed from a provider, representing a priced itinerary for a specific route and date.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerId: str(),
    originCode: str(),
    destinationCode: str(),
    departureDate: ts(),
    fareAmount: dbl(),
    currencyCode: str(),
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

export const objFareProvider = defineObject({
  apiName: "FareProvider",
  displayName: "Fare Provider",
  pluralDisplayName: "Fare Providers",
  description: "A registered fare data provider (airline, OTA, or aggregator) that supplies fare offers to the system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerDid: str(),
    providerName: str(),
    isActive: bool(),
    lastSyncedAt: ts(),
    syncIntervalSeconds: int(),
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

export const objRouteWatch = defineObject({
  apiName: "RouteWatch",
  displayName: "Route Watch",
  pluralDisplayName: "Route Watchs",
  description: "A DID-keyed subscription to monitor a specific route and date against a price threshold, triggering alerts when the cheapest fare crosses it.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    watcherDid: str(),
    originCode: str(),
    destinationCode: str(),
    targetDate: ts(),
    priceThreshold: dbl(),
    thresholdCurrency: str(),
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

export const objPriceAlert = defineObject({
  apiName: "PriceAlert",
  displayName: "Price Alert",
  pluralDisplayName: "Price Alerts",
  description: "An alert record emitted when a fare offer crosses a route watch's price threshold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    watchId: str(),
    offerId: str(),
    alertedAt: ts(),
    fareAmount: dbl(),
    thresholdDelta: dbl(),
    isAcknowledged: bool(),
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

export const objRouteSegment = defineObject({
  apiName: "RouteSegment",
  displayName: "Route Segment",
  pluralDisplayName: "Route Segments",
  description: "An individual leg of a multi-segment flight itinerary, connecting origin and destination airports.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCode: str(),
    destinationCode: str(),
    carrierCode: str(),
    departureTime: ts(),
    arrivalTime: ts(),
    isDirect: bool(),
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

export const objWatchSubscription = defineObject({
  apiName: "WatchSubscription",
  displayName: "Watch Subscription",
  pluralDisplayName: "Watch Subscriptions",
  description: "A subscription record linking a watcher's DID to one or more active route watches, managing notification preferences.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subscriberDid: str(),
    notificationChannel: str(),
    isActive: bool(),
    subscribedAt: ts(),
    maxWatches: int(),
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

export const linkProviderOffers = defineLink({
  apiName: "providerOffers",
  one: {
    object: objFareProvider,
    metadata: {
      apiName: "offers",
      displayName: "offers",
      pluralDisplayName: "offers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareOffer,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWatchTriggersAlert = defineLink({
  apiName: "watchTriggersAlert",
  one: {
    object: objRouteWatch,
    metadata: {
      apiName: "alerts",
      displayName: "alerts",
      pluralDisplayName: "alerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPriceAlert,
    metadata: {
      apiName: "watch",
      displayName: "watch",
      pluralDisplayName: "watch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfferContainsSegment = defineLink({
  apiName: "offerContainsSegment",
  one: {
    object: objFareOffer,
    metadata: {
      apiName: "segments",
      displayName: "segments",
      pluralDisplayName: "segments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteSegment,
    metadata: {
      apiName: "offer",
      displayName: "offer",
      pluralDisplayName: "offer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubscriptionManagesWatch = defineLink({
  apiName: "subscriptionManagesWatch",
  one: {
    object: objWatchSubscription,
    metadata: {
      apiName: "watches",
      displayName: "watches",
      pluralDisplayName: "watches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteWatch,
    metadata: {
      apiName: "subscription",
      displayName: "subscription",
      pluralDisplayName: "subscription",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWatchMatchesOffer = defineLink({
  apiName: "watchMatchesOffer",
  one: {
    object: objRouteWatch,
    metadata: {
      apiName: "matchingOffers",
      displayName: "matchingOffers",
      pluralDisplayName: "matchingOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareOffer,
    metadata: {
      apiName: "watch",
      displayName: "watch",
      pluralDisplayName: "watch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "flightOfferToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "flightOfferGovernedRecords",
      displayName: "flightOfferGovernedRecords",
      pluralDisplayName: "flightOfferGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareOffer,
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
  apiName: "flightOfferToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "flightOfferDomainItems",
      displayName: "flightOfferDomainItems",
      pluralDisplayName: "flightOfferDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareOffer,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordFareOffer = defineCreateObjectAction({
  objectType: objFareOffer,
  apiName: "record-fare-offer",
  displayName: "Record Fare Offer",
  description: "Records a new fare offer observed from a provider, validating the route codes and fare amount against the provider's registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerId: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterFareProvider = defineCreateObjectAction({
  objectType: objFareProvider,
  apiName: "register-fare-provider",
  displayName: "Register Fare Provider",
  description: "Registers a new fare provider with a DID, initial sync interval, and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerDid: reqStr(),
    providerName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateRouteWatch = defineCreateObjectAction({
  objectType: objRouteWatch,
  apiName: "create-route-watch",
  displayName: "Create Route Watch",
  description: "Creates a new DID-keyed route watch with origin, destination, target date, and price threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    watcherDid: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitPriceAlert = defineCreateObjectAction({
  objectType: objPriceAlert,
  apiName: "emit-price-alert",
  displayName: "Emit Price Alert",
  description: "Emits a price alert when a fare offer crosses a route watch's configured price threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    watchId: reqStr(),
    offerId: reqStr(),
    alertedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateWatch = defineCreateObjectAction({
  objectType: objRouteWatch,
  apiName: "deactivate-watch",
  displayName: "Deactivate Watch",
  description: "Deactivates an active route watch, preventing further price alerts from being emitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    watcherDid: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncProviderData = defineCreateObjectAction({
  objectType: objFareProvider,
  apiName: "sync-provider-data",
  displayName: "Sync Provider Data",
  description: "Triggers a data synchronization from the registered fare provider, updating the lastSyncedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerDid: reqStr(),
    providerName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
