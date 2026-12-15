export const REPO_FULL_NAME = "cloud-itonami/app-itonami-flight-offer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-flight-offer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.flightoffer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFlightOffer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Flight Fare Aggregation Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for recording flight fare offers observed from providers, DID-keyed route watches, and threshold-crossing alerts — with no booking or payment liability." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "RouteWatch": "entityId",
  "PriceAlert": "entityId",
  "FareProvider": "entityId",
  "RouteSegment": "entityId",
  "WatchSubscription": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-fare-offer": {
    "objectType": "FareOffer",
    "primaryKey": "entityId"
  },
  "create-route-watch": {
    "objectType": "RouteWatch",
    "primaryKey": "entityId"
  },
  "deactivate-watch": {
    "objectType": "RouteWatch",
    "primaryKey": "entityId"
  },
  "emit-price-alert": {
    "objectType": "PriceAlert",
    "primaryKey": "entityId"
  },
  "register-fare-provider": {
    "objectType": "FareProvider",
    "primaryKey": "entityId"
  },
  "sync-provider-data": {
    "objectType": "FareProvider",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
