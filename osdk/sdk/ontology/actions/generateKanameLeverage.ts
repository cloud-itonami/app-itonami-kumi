import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateKanameLeverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    influenceReach: {
      displayName: 'InfluenceReach';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isCouncilGated: {
      displayName: 'IsCouncilGated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leverageId: {
      displayName: 'LeverageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leverageScore: {
      displayName: 'LeverageScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    mirrorDepth: {
      displayName: 'MirrorDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapshotId: {
      displayName: 'SnapshotId';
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
   * Produce a kaname-compatible leverage read over the power-mirror lineage from the community graph.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly influenceReach: ActionParam.PrimitiveType<'integer'>;

    readonly isCouncilGated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leverageId: ActionParam.PrimitiveType<'string'>;

    readonly leverageScore: ActionParam.PrimitiveType<'double'>;

    readonly mirrorDepth: ActionParam.PrimitiveType<'integer'>;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a kaname-compatible leverage read over the power-mirror lineage from the community graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateKanameLeverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateKanameLeverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a kaname-compatible leverage read over the power-mirror lineage from the community graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} influenceReach
 * @param {ActionParam.PrimitiveType<"boolean">} [isCouncilGated]
 * @param {ActionParam.PrimitiveType<"string">} leverageId
 * @param {ActionParam.PrimitiveType<"double">} leverageScore
 * @param {ActionParam.PrimitiveType<"integer">} mirrorDepth
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateKanameLeverage extends ActionDefinition<generateKanameLeverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateKanameLeverage';
    description: 'Produce a kaname-compatible leverage read over the power-mirror lineage from the community graph.';
    displayName: 'Generate Kaname Leverage Read';
    modifiedEntities: {
      KanameLeverageRead: {
        created: true;
        modified: false;
      };
    };
    parameters: generateKanameLeverage.ParamsDefinition;
    rid: 'ri.action.generate-kaname-leverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-kaname-leverage';

    signatures: generateKanameLeverage.Signatures;
  };
  apiName: 'generateKanameLeverage';
  type: 'action';
  unsanitizedApiName: 'generate-kaname-leverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateKanameLeverage: generateKanameLeverage = {
  apiName: 'generateKanameLeverage',
  type: 'action',
  unsanitizedApiName: 'generate-kaname-leverage',
  osdkMetadata: $osdkMetadata,
};
