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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    computedTimestamp: {
      displayName: 'ComputedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    councilGated: {
      displayName: 'CouncilGated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    powerMirrorDepth: {
      displayName: 'PowerMirrorDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Produce a kaname-compatible leverage read over the power-mirror lineage for a community unit.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly computedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly councilGated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leverageId: ActionParam.PrimitiveType<'string'>;

    readonly leverageScore: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly powerMirrorDepth: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a kaname-compatible leverage read over the power-mirror lineage for a community unit.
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
 * Produce a kaname-compatible leverage read over the power-mirror lineage for a community unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} computedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [councilGated]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} leverageId
 * @param {ActionParam.PrimitiveType<"double">} leverageScore
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} powerMirrorDepth
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateKanameLeverage extends ActionDefinition<generateKanameLeverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateKanameLeverage';
    description: 'Produce a kaname-compatible leverage read over the power-mirror lineage for a community unit.';
    displayName: 'Generate Kaname Leverage';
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
