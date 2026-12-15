import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSafetyReport {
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportCode: {
      displayName: 'ReportCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Finalize and publish a water safety report containing breach summaries and remediation status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportCode: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize and publish a water safety report containing breach summaries and remediation status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSafetyReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSafetyReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize and publish a water safety report containing breach summaries and remediation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublic]
 * @param {ActionParam.PrimitiveType<"integer">} [pageCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} reportCode
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishSafetyReport extends ActionDefinition<publishSafetyReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSafetyReport';
    description: 'Finalize and publish a water safety report containing breach summaries and remediation status.';
    displayName: 'Publish Safety Report';
    modifiedEntities: {
      SafetyReport: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSafetyReport.ParamsDefinition;
    rid: 'ri.action.publish-safety-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-safety-report';

    signatures: publishSafetyReport.Signatures;
  };
  apiName: 'publishSafetyReport';
  type: 'action';
  unsanitizedApiName: 'publish-safety-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSafetyReport: publishSafetyReport = {
  apiName: 'publishSafetyReport',
  type: 'action',
  unsanitizedApiName: 'publish-safety-report',
  osdkMetadata: $osdkMetadata,
};
