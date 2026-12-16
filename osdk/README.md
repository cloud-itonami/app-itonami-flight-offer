<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-flight-offer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-flight-offer-v1`
- **Display Name**: Flight Fare Aggregation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `flightOfferToRepositoryAnchor` -> `gov.RepositoryAnchor`, `flightOfferToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FareOffer` (PK: `entityId`) — A single flight fare offer observed from a provider, representing a priced itinerary for a specific route and date.
- `FareProvider` (PK: `entityId`) — A registered fare data provider (airline, OTA, or aggregator) that supplies fare offers to the system.
- `RouteWatch` (PK: `entityId`) — A DID-keyed subscription to monitor a specific route and date against a price threshold, triggering alerts when the cheapest fare crosses it.
- `PriceAlert` (PK: `entityId`) — An alert record emitted when a fare offer crosses a route watch's price threshold.
- `RouteSegment` (PK: `entityId`) — An individual leg of a multi-segment flight itinerary, connecting origin and destination airports.
- `WatchSubscription` (PK: `entityId`) — A subscription record linking a watcher's DID to one or more active route watches, managing notification preferences.
