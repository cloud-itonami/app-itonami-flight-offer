import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncProviderData {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerUrl: {
      displayName: 'ProviderUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supportedRegions: {
      displayName: 'SupportedRegions';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger a data synchronization from the provider, updating the lastSyncedAt timestamp and ingesting new fare offers.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly providerUrl: ActionParam.PrimitiveType<'string'>;

    readonly supportedRegions?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a data synchronization from the provider, updating the lastSyncedAt timestamp and ingesting new fare offers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncProviderData.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncProviderData.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a data synchronization from the provider, updating the lastSyncedAt timestamp and ingesting new fare offers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"string">} providerUrl
 * @param {ActionParam.PrimitiveType<"string">} [supportedRegions]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncProviderData extends ActionDefinition<syncProviderData.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncProviderData';
    description: 'Trigger a data synchronization from the provider, updating the lastSyncedAt timestamp and ingesting new fare offers.';
    displayName: 'Sync Provider Data';
    modifiedEntities: {
      FareProvider: {
        created: true;
        modified: false;
      };
    };
    parameters: syncProviderData.ParamsDefinition;
    rid: 'ri.action.sync-provider-data';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-provider-data';

    signatures: syncProviderData.Signatures;
  };
  apiName: 'syncProviderData';
  type: 'action';
  unsanitizedApiName: 'sync-provider-data';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncProviderData: syncProviderData = {
  apiName: 'syncProviderData',
  type: 'action',
  unsanitizedApiName: 'sync-provider-data',
  osdkMetadata: $osdkMetadata,
};
