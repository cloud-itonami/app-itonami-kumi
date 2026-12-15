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

export namespace JunkanRegime {
  export type PropertyKeys =
    | 'computedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'feedbackCount'
    | 'governanceStatus'
    | 'isTransitioning'
    | 'loopScore'
    | 'regimeId'
    | 'regimeLabel'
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
     *   display name: 'FeedbackCount'
     */
    readonly feedbackCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsTransitioning'
     */
    readonly isTransitioning: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopScore'
     */
    readonly loopScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegimeId'
     */
    readonly regimeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegimeLabel'
     */
    readonly regimeLabel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JunkanRegime, JunkanRegime.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JunkanRegime.Props = keyof JunkanRegime.Props,
  > = $Osdk.Instance<JunkanRegime, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JunkanRegime.Props = keyof JunkanRegime.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JunkanRegime extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JunkanRegime';
  primaryKeyApiName: 'regimeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JunkanRegime.ObjectSet;
    props: JunkanRegime.Props;
    linksType: JunkanRegime.Links;
    strictProps: JunkanRegime.StrictProps;
    requiredProps: 'regimeId';
    apiName: 'JunkanRegime';
    description: 'A computed read-only regime classification (好循環 virtuous, 悪循環 vicious, neutral, or transitioning) derived from the aggregate stock/flow dynamics of connected community units.';
    displayName: '循環 — Junkan Loop Regime';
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
    primaryKeyApiName: 'regimeId';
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
       *   display name: 'FeedbackCount'
       */
      feedbackCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsTransitioning'
       */
      isTransitioning: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopScore'
       */
      loopScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegimeId'
       */
      regimeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegimeLabel'
       */
      regimeLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.JunkanRegime';
    status: 'ACTIVE';
    titleProperty: 'regimeId';
    type: 'object';
    visibility: undefined;
  };
}

export const JunkanRegime = {
  type: 'object',
  apiName: 'JunkanRegime',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regimeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JunkanRegime',
  },
} satisfies JunkanRegime & { internalDoNotUseMetadata: { rid: string } } as JunkanRegime;
