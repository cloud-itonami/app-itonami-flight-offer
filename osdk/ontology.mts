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
  description: "Common governed interface for cloud-itonami/app-itonami-flight-offer under ADR-2608130100 and ADR-0093.",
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

export const objFareOffer = defineObject({
  apiName: "FareOffer",
  displayName: "Fare Offer",
  pluralDisplayName: "Fare Offers",
  description: "A single flight fare offer observed from a provider, representing public open-data pricing for a specific route and date.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCode: str(),
    destinationCode: str(),
    providerName: str(),
    fareAmount: dbl(),
    fareCurrency: str(),
    departureDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPriceAlert = defineObject({
  apiName: "PriceAlert",
  displayName: "Price Alert",
  pluralDisplayName: "Price Alerts",
  description: "An alert record generated when the cheapest observed fare for a watched route crosses the configured price threshold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertedAt: ts(),
    triggeredFareAmount: dbl(),
    triggeredCurrency: str(),
    isBelowThreshold: bool(),
    providerName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFareProvider = defineObject({
  apiName: "FareProvider",
  displayName: "Fare Provider",
  pluralDisplayName: "Fare Providers",
  description: "A registered fare data source that supplies flight offer records to the aggregation system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    providerUrl: str(),
    isActive: bool(),
    lastSyncedAt: ts(),
    supportedRegions: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteSegment = defineObject({
  apiName: "RouteSegment",
  displayName: "Route Segment",
  pluralDisplayName: "Route Segments",
  description: "A canonical route definition connecting an origin and destination airport, used to normalize and deduplicate fare offers across providers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCode: str(),
    destinationCode: str(),
    routeName: str(),
    isPopular: bool(),
    averageFare: dbl(),
    averageCurrency: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWatchSubscription = defineObject({
  apiName: "WatchSubscription",
  displayName: "Watch Subscription",
  pluralDisplayName: "Watch Subscriptions",
  description: "A subscription envelope that groups multiple route watches under a single watcher identity, enabling batch management and notification routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    watcherDid: str(),
    subscriptionName: str(),
    isActive: bool(),
    notificationChannel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasFareOffer = defineLink({
  apiName: "hasFareOffer",
  one: {
    object: objRouteSegment,
    metadata: {
      apiName: "fareOffers",
      displayName: "fareOffers",
      pluralDisplayName: "fareOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareOffer,
    metadata: {
      apiName: "routeSegment",
      displayName: "routeSegment",
      pluralDisplayName: "routeSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitorsRoute = defineLink({
  apiName: "monitorsRoute",
  one: {
    object: objRouteWatch,
    metadata: {
      apiName: "watchedRoutes",
      displayName: "watchedRoutes",
      pluralDisplayName: "watchedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteSegment,
    metadata: {
      apiName: "watchingWatches",
      displayName: "watchingWatches",
      pluralDisplayName: "watchingWatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersAlert = defineLink({
  apiName: "triggersAlert",
  one: {
    object: objRouteWatch,
    metadata: {
      apiName: "generatedAlerts",
      displayName: "generatedAlerts",
      pluralDisplayName: "generatedAlerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPriceAlert,
    metadata: {
      apiName: "triggeringWatch",
      displayName: "triggeringWatch",
      pluralDisplayName: "triggeringWatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuppliesFrom = defineLink({
  apiName: "suppliesFrom",
  one: {
    object: objFareOffer,
    metadata: {
      apiName: "providedOffers",
      displayName: "providedOffers",
      pluralDisplayName: "providedOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareProvider,
    metadata: {
      apiName: "supplyingProvider",
      displayName: "supplyingProvider",
      pluralDisplayName: "supplyingProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsWatch = defineLink({
  apiName: "containsWatch",
  one: {
    object: objWatchSubscription,
    metadata: {
      apiName: "containedWatches",
      displayName: "containedWatches",
      pluralDisplayName: "containedWatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteWatch,
    metadata: {
      apiName: "parentSubscription",
      displayName: "parentSubscription",
      pluralDisplayName: "parentSubscription",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordFareOffer = defineCreateObjectAction({
  objectType: objFareOffer,
  apiName: "record-fare-offer",
  displayName: "Record Fare Offer",
  description: "Ingest a new fare offer record from a provider observation, validating origin/destination codes and fare amount bounds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    providerName: reqStr(),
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
  description: "Create a new DID-keyed route watch with origin, destination, target date, and price threshold for fare monitoring.",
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

export const actionDeactivateWatch = defineCreateObjectAction({
  objectType: objRouteWatch,
  apiName: "deactivate-watch",
  displayName: "Deactivate Watch",
  description: "Set the isActive flag to false on a route watch, stopping further alert generation for that subscription.",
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
  description: "Generate a price alert when the cheapest observed fare for a watched route crosses the configured threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertedAt: reqTs(),
    triggeredFareAmount: reqDbl(),
    triggeredCurrency: reqStr(),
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
  description: "Register a new fare data provider with endpoint URL, supported regions, and initial active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    providerUrl: reqStr(),
    isActive: reqBool(),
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
  description: "Trigger a data synchronization from the provider, updating the lastSyncedAt timestamp and ingesting new fare offers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    providerUrl: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
