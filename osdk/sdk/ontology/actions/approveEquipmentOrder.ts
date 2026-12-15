import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveEquipmentOrder {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCount: {
      displayName: 'ItemCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    orderNumber: {
      displayName: 'OrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Approve an equipment order after diligence and compliance checks pass.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly orderNumber: ActionParam.PrimitiveType<'string'>;

    readonly placedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve an equipment order after diligence and compliance checks pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveEquipmentOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveEquipmentOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve an equipment order after diligence and compliance checks pass.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"integer">} [itemCount]
 * @param {ActionParam.PrimitiveType<"string">} orderNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} placedAt
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveEquipmentOrder extends ActionDefinition<approveEquipmentOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveEquipmentOrder';
    description: 'Approve an equipment order after diligence and compliance checks pass.';
    displayName: 'Approve Equipment Order';
    modifiedEntities: {
      EquipmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: approveEquipmentOrder.ParamsDefinition;
    rid: 'ri.action.approve-equipment-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-equipment-order';

    signatures: approveEquipmentOrder.Signatures;
  };
  apiName: 'approveEquipmentOrder';
  type: 'action';
  unsanitizedApiName: 'approve-equipment-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveEquipmentOrder: approveEquipmentOrder = {
  apiName: 'approveEquipmentOrder',
  type: 'action',
  unsanitizedApiName: 'approve-equipment-order',
  osdkMetadata: $osdkMetadata,
};
