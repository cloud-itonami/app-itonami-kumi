import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureGraphSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeCount: {
      displayName: 'EdgeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotLabel: {
      displayName: 'SnapshotLabel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Take an immutable point-in-time snapshot of the kumi community-entity graph for audit and reproducibility.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotLabel?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Take an immutable point-in-time snapshot of the kumi community-entity graph for audit and reproducibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureGraphSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureGraphSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Take an immutable point-in-time snapshot of the kumi community-entity graph for audit and reproducibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} edgeCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} [snapshotLabel]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureGraphSnapshot extends ActionDefinition<captureGraphSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureGraphSnapshot';
    description: 'Take an immutable point-in-time snapshot of the kumi community-entity graph for audit and reproducibility.';
    displayName: 'Capture Graph Snapshot';
    modifiedEntities: {
      GraphSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureGraphSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-graph-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-graph-snapshot';

    signatures: captureGraphSnapshot.Signatures;
  };
  apiName: 'captureGraphSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-graph-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureGraphSnapshot: captureGraphSnapshot = {
  apiName: 'captureGraphSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-graph-snapshot',
  osdkMetadata: $osdkMetadata,
};
