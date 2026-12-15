import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeJunkanRegime {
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
    feedbackCount: {
      displayName: 'FeedbackCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isTransitioning: {
      displayName: 'IsTransitioning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loopScore: {
      displayName: 'LoopScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    regimeId: {
      displayName: 'RegimeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regimeLabel: {
      displayName: 'RegimeLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Trigger a read-only computation of the junkan loop regime from the current graph state.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedbackCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTransitioning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loopScore: ActionParam.PrimitiveType<'double'>;

    readonly regimeId: ActionParam.PrimitiveType<'string'>;

    readonly regimeLabel: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a read-only computation of the junkan loop regime from the current graph state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeJunkanRegime.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeJunkanRegime.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a read-only computation of the junkan loop regime from the current graph state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} feedbackCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTransitioning]
 * @param {ActionParam.PrimitiveType<"double">} loopScore
 * @param {ActionParam.PrimitiveType<"string">} regimeId
 * @param {ActionParam.PrimitiveType<"string">} regimeLabel
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeJunkanRegime extends ActionDefinition<computeJunkanRegime.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeJunkanRegime';
    description: 'Trigger a read-only computation of the junkan loop regime from the current graph state.';
    displayName: 'Compute Junkan Regime';
    modifiedEntities: {
      JunkanRegime: {
        created: true;
        modified: false;
      };
    };
    parameters: computeJunkanRegime.ParamsDefinition;
    rid: 'ri.action.compute-junkan-regime';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-junkan-regime';

    signatures: computeJunkanRegime.Signatures;
  };
  apiName: 'computeJunkanRegime';
  type: 'action';
  unsanitizedApiName: 'compute-junkan-regime';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeJunkanRegime: computeJunkanRegime = {
  apiName: 'computeJunkanRegime',
  type: 'action',
  unsanitizedApiName: 'compute-junkan-regime',
  osdkMetadata: $osdkMetadata,
};
