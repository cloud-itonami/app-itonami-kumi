import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace loadSeedCommunity {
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
    initialTieCount: {
      displayName: 'InitialTieCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loadedAt: {
      displayName: 'LoadedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    seedCategory: {
      displayName: 'SeedCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedId: {
      displayName: 'SeedId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedName: {
      displayName: 'SeedName';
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
   * Load a seed community record from seed-communities.kotoba.edn into the graph bootstrap.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initialTieCount: ActionParam.PrimitiveType<'integer'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loadedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly seedCategory: ActionParam.PrimitiveType<'string'>;

    readonly seedId: ActionParam.PrimitiveType<'string'>;

    readonly seedName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Load a seed community record from seed-communities.kotoba.edn into the graph bootstrap.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: loadSeedCommunity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<loadSeedCommunity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Load a seed community record from seed-communities.kotoba.edn into the graph bootstrap.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} initialTieCount
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loadedAt]
 * @param {ActionParam.PrimitiveType<"string">} seedCategory
 * @param {ActionParam.PrimitiveType<"string">} seedId
 * @param {ActionParam.PrimitiveType<"string">} seedName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface loadSeedCommunity extends ActionDefinition<loadSeedCommunity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'loadSeedCommunity';
    description: 'Load a seed community record from seed-communities.kotoba.edn into the graph bootstrap.';
    displayName: 'Load Seed Community';
    modifiedEntities: {
      SeedCommunity: {
        created: true;
        modified: false;
      };
    };
    parameters: loadSeedCommunity.ParamsDefinition;
    rid: 'ri.action.load-seed-community';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'load-seed-community';

    signatures: loadSeedCommunity.Signatures;
  };
  apiName: 'loadSeedCommunity';
  type: 'action';
  unsanitizedApiName: 'load-seed-community';
  osdkMetadata: typeof $osdkMetadata;
}

export const loadSeedCommunity: loadSeedCommunity = {
  apiName: 'loadSeedCommunity',
  type: 'action',
  unsanitizedApiName: 'load-seed-community',
  osdkMetadata: $osdkMetadata,
};
