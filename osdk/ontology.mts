import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2733 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production run of wiring devices (switches, socket-outlets, plugs, or junction boxes) logged with product-type, contact-resistance, quantity, and defect-rate metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productType: str(),
    contactResistance: dbl(),
    quantity: int(),
    defectRate: dbl(),
    batchTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "Scheduled or completed maintenance event for molding, assembly, or test-line equipment used in wiring-device production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentType: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    isOverdue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue related to electrical safety, product safety, or worker safety observed during wiring-device plant operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCategory: str(),
    severityLevel: int(),
    description: str(),
    flaggedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment coordination record for finished wiring-device products leaving the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationRegion: str(),
    totalUnits: int(),
    shippingDate: ts(),
    carrierName: str(),
    isDispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the plant operations audit ledger, capturing state transitions and governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorIdentity: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWiringDeviceProduct = defineObject({
  apiName: "WiringDeviceProduct",
  displayName: "Wiring Device Product",
  pluralDisplayName: "Wiring Device Products",
  description: "A finished wiring-device product family (switch, socket-outlet, plug, or junction box) tracked through production and shipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productFamily: str(),
    voltageRating: int(),
    currentRating: dbl(),
    certificationStatus: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsProduct = defineLink({
  apiName: "batchContainsProduct",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "products",
      displayName: "products",
      pluralDisplayName: "products",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWiringDeviceProduct,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentSupportsBatch = defineLink({
  apiName: "equipmentSupportsBatch",
  one: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "supportedBatches",
      displayName: "supportedBatches",
      pluralDisplayName: "supportedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernAffectsBatch = defineLink({
  apiName: "safetyConcernAffectsBatch",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "affectedBatches",
      displayName: "affectedBatches",
      pluralDisplayName: "affectedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentIncludesProduct = defineLink({
  apiName: "shipmentIncludesProduct",
  one: {
    object: objShipmentOrder,
    metadata: {
      apiName: "shippedProducts",
      displayName: "shippedProducts",
      pluralDisplayName: "shippedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWiringDeviceProduct,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsConcern = defineLink({
  apiName: "ledgerRecordsConcern",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedConcerns",
      displayName: "recordedConcerns",
      pluralDisplayName: "recordedConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create a new production batch record with product-type, contact-resistance, quantity, and defect-rate data for a wiring-device manufacturing run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    contactResistance: reqDbl(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Create or update a maintenance scheduling record for molding, assembly, or test-line equipment used in the plant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentType: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety concern record with category, severity, and description for worker, electrical, or product safety issues.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCategory: reqStr(),
    severityLevel: reqInt(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Mark a shipment order as dispatched and record the carrier and shipping date for outbound wiring-device products.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationRegion: reqStr(),
    totalUnits: reqInt(),
    shippingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the plant operations audit ledger capturing a state transition or governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateProductCertification = defineCreateObjectAction({
  objectType: objWiringDeviceProduct,
  apiName: "update-product-certification",
  displayName: "Update Product Certification",
  description: "Update the certification status of a wiring-device product record based on inspection or regulatory review outcomes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productFamily: reqStr(),
    voltageRating: reqInt(),
    currentRating: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
