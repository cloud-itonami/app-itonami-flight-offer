export const REPO_FULL_NAME = "cloud-itonami/app-itonami-flight-offer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-flight-offer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.flightoffer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFlightOffer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Flight Fare Aggregation Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for recording flight fare offers observed from providers, managing DID-keyed route watches, and emitting price alerts when cheapest fares cross configured thresholds." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "flightOfferToRepositoryAnchor",
    "fromObject": "FareOffer",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "flightOfferToCanonicalParent",
    "fromObject": "FareOffer",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/flight-offer-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FareOffer": "entityId",
  "FareProvider": "entityId",
  "RouteWatch": "entityId",
  "PriceAlert": "entityId",
  "RouteSegment": "entityId",
  "WatchSubscription": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-fare-offer": {
    "objectType": "FareOffer",
    "primaryKey": "entityId"
  },
  "register-fare-provider": {
    "objectType": "FareProvider",
    "primaryKey": "entityId"
  },
  "create-route-watch": {
    "objectType": "RouteWatch",
    "primaryKey": "entityId"
  },
  "emit-price-alert": {
    "objectType": "PriceAlert",
    "primaryKey": "entityId"
  },
  "deactivate-watch": {
    "objectType": "RouteWatch",
    "primaryKey": "entityId"
  },
  "sync-provider-data": {
    "objectType": "FareProvider",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
