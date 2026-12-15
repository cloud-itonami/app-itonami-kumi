import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GraphSnapshot } from './GraphSnapshot.js';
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

export namespace KanameLeverageRead {
  export type PropertyKeys =
    | 'computedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'influenceReach'
    | 'isCouncilGated'
    | 'leverageId'
    | 'leverageScore'
    | 'mirrorDepth'
    | 'snapshotId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceSnapshot: $SingleLinkAccessor<GraphSnapshot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'InfluenceReach'
     */
    readonly influenceReach: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCouncilGated'
     */
    readonly isCouncilGated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeverageId'
     */
    readonly leverageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LeverageScore'
     */
    readonly leverageScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MirrorDepth'
     */
    readonly mirrorDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KanameLeverageRead, KanameLeverageRead.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KanameLeverageRead.Props = keyof KanameLeverageRead.Props,
  > = $Osdk.Instance<KanameLeverageRead, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KanameLeverageRead.Props = keyof KanameLeverageRead.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KanameLeverageRead extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KanameLeverageRead';
  primaryKeyApiName: 'leverageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KanameLeverageRead.ObjectSet;
    props: KanameLeverageRead.Props;
    linksType: KanameLeverageRead.Links;
    strictProps: KanameLeverageRead.StrictProps;
    requiredProps: 'leverageId';
    apiName: 'KanameLeverageRead';
    description: 'A kaname-compatible leverage read over the power-mirror lineage, computed on read only from the kumi community graph.';
    displayName: '要 — Kaname Leverage Read';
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
      sourceSnapshot: $ObjectMetadata.Link<GraphSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'leverageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'InfluenceReach'
       */
      influenceReach: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCouncilGated'
       */
      isCouncilGated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeverageId'
       */
      leverageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeverageScore'
       */
      leverageScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MirrorDepth'
       */
      mirrorDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.KanameLeverageRead';
    status: 'ACTIVE';
    titleProperty: 'leverageId';
    type: 'object';
    visibility: undefined;
  };
}

export const KanameLeverageRead = {
  type: 'object',
  apiName: 'KanameLeverageRead',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'leverageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KanameLeverageRead',
  },
} satisfies KanameLeverageRead & { internalDoNotUseMetadata: { rid: string } } as KanameLeverageRead;
