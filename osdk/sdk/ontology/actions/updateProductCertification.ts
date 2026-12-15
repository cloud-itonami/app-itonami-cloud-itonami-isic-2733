import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateProductCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationStatus: {
      displayName: 'CertificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentRating: {
      displayName: 'CurrentRating';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productFamily: {
      displayName: 'ProductFamily';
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
    voltageRating: {
      displayName: 'VoltageRating';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Update the certification status of a wiring-device product record based on inspection or regulatory review outcomes.
   */
  export interface Params {
    readonly certificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentRating: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productFamily: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voltageRating: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the certification status of a wiring-device product record based on inspection or regulatory review outcomes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateProductCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateProductCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the certification status of a wiring-device product record based on inspection or regulatory review outcomes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [certificationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentRating
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} productFamily
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} voltageRating
 */
export interface updateProductCertification extends ActionDefinition<updateProductCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateProductCertification';
    description: 'Update the certification status of a wiring-device product record based on inspection or regulatory review outcomes.';
    displayName: 'Update Product Certification';
    modifiedEntities: {
      WiringDeviceProduct: {
        created: true;
        modified: false;
      };
    };
    parameters: updateProductCertification.ParamsDefinition;
    rid: 'ri.action.update-product-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-product-certification';

    signatures: updateProductCertification.Signatures;
  };
  apiName: 'updateProductCertification';
  type: 'action';
  unsanitizedApiName: 'update-product-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateProductCertification: updateProductCertification = {
  apiName: 'updateProductCertification',
  type: 'action',
  unsanitizedApiName: 'update-product-certification',
  osdkMetadata: $osdkMetadata,
};
