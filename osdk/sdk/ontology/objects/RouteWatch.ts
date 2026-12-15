import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RouteSegment } from './RouteSegment.js';
import type { PriceAlert } from './PriceAlert.js';
import type { WatchSubscription } from './WatchSubscription.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RouteWatch {
  export type PropertyKeys =
    | 'createdAt'
    | 'destinationCode'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'originCode'
    | 'priceThreshold'
    | 'targetDate'
    | 'thresholdCurrency'
    | 'updatedAt'
    | 'validationDigest'
    | 'watcherDid';

  export interface Links {
    readonly generatedAlerts: PriceAlert.ObjectSet;
    readonly parentSubscription: $SingleLinkAccessor<WatchSubscription>;
    readonly watchedRoutes: RouteSegment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationCode'
     */
    readonly destinationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginCode'
     */
    readonly originCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PriceThreshold'
     */
    readonly priceThreshold: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetDate'
     */
    readonly targetDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThresholdCurrency'
     */
    readonly thresholdCurrency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WatcherDid'
     */
    readonly watcherDid: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RouteWatch, RouteWatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteWatch.Props = keyof RouteWatch.Props,
  > = $Osdk.Instance<RouteWatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteWatch.Props = keyof RouteWatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RouteWatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RouteWatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RouteWatch.ObjectSet;
    props: RouteWatch.Props;
    linksType: RouteWatch.Links;
    strictProps: RouteWatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RouteWatch';
    description: 'A DID-keyed subscription to monitor a specific route and date against a price threshold, triggering alerts when the cheapest fare crosses it.';
    displayName: 'Route Watch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      generatedAlerts: $ObjectMetadata.Link<PriceAlert, true>;
      parentSubscription: $ObjectMetadata.Link<WatchSubscription, false>;
      watchedRoutes: $ObjectMetadata.Link<RouteSegment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationCode'
       */
      destinationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginCode'
       */
      originCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PriceThreshold'
       */
      priceThreshold: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetDate'
       */
      targetDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdCurrency'
       */
      thresholdCurrency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WatcherDid'
       */
      watcherDid: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RouteWatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RouteWatch = {
  type: 'object',
  apiName: 'RouteWatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RouteWatch',
  },
} satisfies RouteWatch & { internalDoNotUseMetadata: { rid: string } } as RouteWatch;
