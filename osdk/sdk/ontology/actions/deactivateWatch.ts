import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateWatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationCode: {
      displayName: 'DestinationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    originCode: {
      displayName: 'OriginCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priceThreshold: {
      displayName: 'PriceThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    targetDate: {
      displayName: 'TargetDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    thresholdCurrency: {
      displayName: 'ThresholdCurrency';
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
    watcherDid: {
      displayName: 'WatcherDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Set the isActive flag to false on a route watch, stopping further alert generation for that subscription.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originCode: ActionParam.PrimitiveType<'string'>;

    readonly priceThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly targetDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly thresholdCurrency?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly watcherDid: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set the isActive flag to false on a route watch, stopping further alert generation for that subscription.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateWatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateWatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set the isActive flag to false on a route watch, stopping further alert generation for that subscription.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originCode
 * @param {ActionParam.PrimitiveType<"double">} [priceThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [targetDate]
 * @param {ActionParam.PrimitiveType<"string">} [thresholdCurrency]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} watcherDid
 */
export interface deactivateWatch extends ActionDefinition<deactivateWatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateWatch';
    description: 'Set the isActive flag to false on a route watch, stopping further alert generation for that subscription.';
    displayName: 'Deactivate Watch';
    modifiedEntities: {
      RouteWatch: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateWatch.ParamsDefinition;
    rid: 'ri.action.deactivate-watch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-watch';

    signatures: deactivateWatch.Signatures;
  };
  apiName: 'deactivateWatch';
  type: 'action';
  unsanitizedApiName: 'deactivate-watch';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateWatch: deactivateWatch = {
  apiName: 'deactivateWatch',
  type: 'action',
  unsanitizedApiName: 'deactivate-watch',
  osdkMetadata: $osdkMetadata,
};
