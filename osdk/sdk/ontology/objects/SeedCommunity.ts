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

export namespace SeedCommunity {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'initialTieCount'
    | 'isActive'
    | 'loadedAt'
    | 'seedCategory'
    | 'seedId'
    | 'seedName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly seededUnits: CommunityUnit.ObjectSet;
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
     *   display name: 'InitialTieCount'
     */
    readonly initialTieCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadedAt'
     */
    readonly loadedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeedCategory'
     */
    readonly seedCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeedId'
     */
    readonly seedId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SeedName'
     */
    readonly seedName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SeedCommunity, SeedCommunity.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeedCommunity.Props = keyof SeedCommunity.Props,
  > = $Osdk.Instance<SeedCommunity, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeedCommunity.Props = keyof SeedCommunity.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeedCommunity extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeedCommunity';
  primaryKeyApiName: 'seedId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeedCommunity.ObjectSet;
    props: SeedCommunity.Props;
    linksType: SeedCommunity.Links;
    strictProps: SeedCommunity.StrictProps;
    requiredProps: 'seedId';
    apiName: 'SeedCommunity';
    description: 'A seed community record from data/seed-communities.kotoba.edn used to bootstrap the kumi graph.';
    displayName: '種 — Seed Community';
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
      seededUnits: $ObjectMetadata.Link<CommunityUnit, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'seedId';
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
       *   display name: 'InitialTieCount'
       */
      initialTieCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadedAt'
       */
      loadedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedCategory'
       */
      seedCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedId'
       */
      seedId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedName'
       */
      seedName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SeedCommunity';
    status: 'ACTIVE';
    titleProperty: 'seedId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeedCommunity = {
  type: 'object',
  apiName: 'SeedCommunity',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'seedId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeedCommunity',
  },
} satisfies SeedCommunity & { internalDoNotUseMetadata: { rid: string } } as SeedCommunity;
