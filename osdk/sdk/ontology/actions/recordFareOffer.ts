import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFareOffer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureDate: {
      displayName: 'DepartureDate';
      multiplicity: false;
      nullable: true;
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
    fareAmount: {
      displayName: 'FareAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    fareCurrency: {
      displayName: 'FareCurrency';
      multiplicity: false;
      nullable: true;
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
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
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
   * Ingest a new fare offer record from a provider observation, validating origin/destination codes and fare amount bounds.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fareAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly fareCurrency?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originCode: ActionParam.PrimitiveType<'string'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new fare offer record from a provider observation, validating origin/destination codes and fare amount bounds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFareOffer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFareOffer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new fare offer record from a provider observation, validating origin/destination codes and fare amount bounds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureDate]
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fareAmount]
 * @param {ActionParam.PrimitiveType<"string">} [fareCurrency]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originCode
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFareOffer extends ActionDefinition<recordFareOffer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFareOffer';
    description: 'Ingest a new fare offer record from a provider observation, validating origin/destination codes and fare amount bounds.';
    displayName: 'Record Fare Offer';
    modifiedEntities: {
      FareOffer: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFareOffer.ParamsDefinition;
    rid: 'ri.action.record-fare-offer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-fare-offer';

    signatures: recordFareOffer.Signatures;
  };
  apiName: 'recordFareOffer';
  type: 'action';
  unsanitizedApiName: 'record-fare-offer';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFareOffer: recordFareOffer = {
  apiName: 'recordFareOffer',
  type: 'action',
  unsanitizedApiName: 'record-fare-offer',
  osdkMetadata: $osdkMetadata,
};
