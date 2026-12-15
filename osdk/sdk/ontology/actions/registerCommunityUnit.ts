import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCommunityUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    communityCategory: {
      displayName: 'CommunityCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    communityName: {
      displayName: 'CommunityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isExternal: {
      displayName: 'IsExternal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionScope: {
      displayName: 'JurisdictionScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    seedId: {
      displayName: 'SeedId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tieId: {
      displayName: 'TieId';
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
   * Register a new external community or organization unit as a node in the kumi graph.
   */
  export interface Params {
    readonly communityCategory: ActionParam.PrimitiveType<'string'>;

    readonly communityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExternal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionScope: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly seedId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tieId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new external community or organization unit as a node in the kumi graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCommunityUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCommunityUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new external community or organization unit as a node in the kumi graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} communityCategory
 * @param {ActionParam.PrimitiveType<"string">} communityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isExternal]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [seedId]
 * @param {ActionParam.PrimitiveType<"string">} [tieId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCommunityUnit extends ActionDefinition<registerCommunityUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCommunityUnit';
    description: 'Register a new external community or organization unit as a node in the kumi graph.';
    displayName: 'Register Community Unit';
    modifiedEntities: {
      CommunityUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCommunityUnit.ParamsDefinition;
    rid: 'ri.action.register-community-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-community-unit';

    signatures: registerCommunityUnit.Signatures;
  };
  apiName: 'registerCommunityUnit';
  type: 'action';
  unsanitizedApiName: 'register-community-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCommunityUnit: registerCommunityUnit = {
  apiName: 'registerCommunityUnit',
  type: 'action',
  unsanitizedApiName: 'register-community-unit',
  osdkMetadata: $osdkMetadata,
};
