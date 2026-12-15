import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CommunityUnit } from './CommunityUnit.js';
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

export namespace CommunityTie {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'establishedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'tieDirection'
    | 'tieId'
    | 'tieType'
    | 'tieWeight'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceCommunity: $SingleLinkAccessor<CommunityUnit>;
    readonly targetCommunity: CommunityUnit.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstablishedAt'
     */
    readonly establishedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TieDirection'
     */
    readonly tieDirection: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TieId'
     */
    readonly tieId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TieType'
     */
    readonly tieType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TieWeight'
     */
    readonly tieWeight: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CommunityTie, CommunityTie.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommunityTie.Props = keyof CommunityTie.Props,
  > = $Osdk.Instance<CommunityTie, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommunityTie.Props = keyof CommunityTie.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommunityTie extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommunityTie';
  primaryKeyApiName: 'tieId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommunityTie.ObjectSet;
    props: CommunityTie.Props;
    linksType: CommunityTie.Links;
    strictProps: CommunityTie.StrictProps;
    requiredProps: 'tieId';
    apiName: 'CommunityTie';
    description: 'An edge connecting two community units, typed as follows, depends-on, or influences.';
    displayName: '縁 — Community Tie';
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
      sourceCommunity: $ObjectMetadata.Link<CommunityUnit, false>;
      targetCommunity: $ObjectMetadata.Link<CommunityUnit, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tieId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstablishedAt'
       */
      establishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TieDirection'
       */
      tieDirection: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TieId'
       */
      tieId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TieType'
       */
      tieType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TieWeight'
       */
      tieWeight: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CommunityTie';
    status: 'ACTIVE';
    titleProperty: 'tieId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommunityTie = {
  type: 'object',
  apiName: 'CommunityTie',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tieId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommunityTie',
  },
} satisfies CommunityTie & { internalDoNotUseMetadata: { rid: string } } as CommunityTie;
