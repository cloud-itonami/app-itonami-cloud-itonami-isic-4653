import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmCertificationCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationTier: {
      displayName: 'CertificationTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceId: {
      displayName: 'ComplianceId';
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
    emissionsCertified: {
      displayName: 'EmissionsCertified';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ropsCertified: {
      displayName: 'RopsCertified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Confirm that emissions-certification and ROPS-safety-certification are on file for equipment.
   */
  export interface Params {
    readonly certificationTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emissionsCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ropsCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm that emissions-certification and ROPS-safety-certification are on file for equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmCertificationCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmCertificationCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm that emissions-certification and ROPS-safety-certification are on file for equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [certificationTier]
 * @param {ActionParam.PrimitiveType<"string">} complianceId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} emissionsCertified
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} ropsCertified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmCertificationCompliance extends ActionDefinition<confirmCertificationCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmCertificationCompliance';
    description: 'Confirm that emissions-certification and ROPS-safety-certification are on file for equipment.';
    displayName: 'Confirm Certification Compliance';
    modifiedEntities: {
      CertificationCompliance: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmCertificationCompliance.ParamsDefinition;
    rid: 'ri.action.confirm-certification-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-certification-compliance';

    signatures: confirmCertificationCompliance.Signatures;
  };
  apiName: 'confirmCertificationCompliance';
  type: 'action';
  unsanitizedApiName: 'confirm-certification-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmCertificationCompliance: confirmCertificationCompliance = {
  apiName: 'confirmCertificationCompliance',
  type: 'action',
  unsanitizedApiName: 'confirm-certification-compliance',
  osdkMetadata: $osdkMetadata,
};
