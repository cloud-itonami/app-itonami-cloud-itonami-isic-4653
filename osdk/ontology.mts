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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4653 under ADR-2608130100 and ADR-0093.",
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

export const objEquipmentOrder = defineObject({
  apiName: "EquipmentOrder",
  displayName: "Equipment Order",
  pluralDisplayName: "Equipment Orders",
  description: "A purchase order for agricultural machinery, equipment or supplies placed by a counterparty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    placedAt: ts(),
    totalAmount: dbl(),
    isApproved: bool(),
    itemCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyDiligence = defineObject({
  apiName: "CounterpartyDiligence",
  displayName: "Counterparty Diligence Record",
  pluralDisplayName: "Counterparty Diligence Records",
  description: "Per-jurisdiction counterparty diligence and sanctions regulatory verification record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    diligenceId: str(),
    sanctionsCleared: bool(),
    creditScore: int(),
    jurisdiction: str(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationCompliance = defineObject({
  apiName: "CertificationCompliance",
  displayName: "Certification Compliance Record",
  pluralDisplayName: "Certification Compliance Records",
  description: "Emissions-certification and ROPS-safety-certification compliance verification for equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    complianceId: str(),
    emissionsCertified: bool(),
    ropsCertified: bool(),
    certificationTier: str(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentDispatch = defineObject({
  apiName: "EquipmentDispatch",
  displayName: "Equipment Dispatch",
  pluralDisplayName: "Equipment Dispatchs",
  description: "Physical dispatch record for shipped agricultural equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchId: str(),
    shippedAt: ts(),
    weightKg: dbl(),
    isDelivered: bool(),
    carrierCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "Invoice and payment settlement record tied to an equipment order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    settledAt: ts(),
    amountPaid: dbl(),
    isFullyPaid: bool(),
    paymentTermDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentCatalogEntry = defineObject({
  apiName: "EquipmentCatalogEntry",
  displayName: "Equipment Catalog Entry",
  pluralDisplayName: "Equipment Catalog Entrys",
  description: "Catalog entry for a type of agricultural machinery, equipment or supply available for wholesale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogCode: str(),
    unitPrice: dbl(),
    isAvailable: bool(),
    category: str(),
    listedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasDiligence = defineLink({
  apiName: "orderHasDiligence",
  one: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "diligenceRecords",
      displayName: "diligenceRecords",
      pluralDisplayName: "diligenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterpartyDiligence,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasCompliance = defineLink({
  apiName: "orderHasCompliance",
  one: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationCompliance,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderTriggersDispatch = defineLink({
  apiName: "orderTriggersDispatch",
  one: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentDispatch,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchGeneratesInvoice = defineLink({
  apiName: "dispatchGeneratesInvoice",
  one: {
    object: objEquipmentDispatch,
    metadata: {
      apiName: "invoiceRecords",
      displayName: "invoiceRecords",
      pluralDisplayName: "invoiceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "dispatch",
      displayName: "dispatch",
      pluralDisplayName: "dispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryAppearsInOrder = defineLink({
  apiName: "catalogEntryAppearsInOrder",
  one: {
    object: objEquipmentCatalogEntry,
    metadata: {
      apiName: "orderLineItems",
      displayName: "orderLineItems",
      pluralDisplayName: "orderLineItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveEquipmentOrder = defineCreateObjectAction({
  objectType: objEquipmentOrder,
  apiName: "approve-equipment-order",
  displayName: "Approve Equipment Order",
  description: "Approve an equipment order after diligence and compliance checks pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    placedAt: reqTs(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySanctionsScreening = defineCreateObjectAction({
  objectType: objCounterpartyDiligence,
  apiName: "verify-sanctions-screening",
  displayName: "Verify Sanctions Screening",
  description: "Run per-jurisdiction sanctions regulatory verification on a counterparty diligence record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    diligenceId: reqStr(),
    sanctionsCleared: reqBool(),
    creditScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmCertificationCompliance = defineCreateObjectAction({
  objectType: objCertificationCompliance,
  apiName: "confirm-certification-compliance",
  displayName: "Confirm Certification Compliance",
  description: "Confirm that emissions-certification and ROPS-safety-certification are on file for equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    complianceId: reqStr(),
    emissionsCertified: reqBool(),
    ropsCertified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchEquipment = defineCreateObjectAction({
  objectType: objEquipmentDispatch,
  apiName: "dispatch-equipment",
  displayName: "Dispatch Equipment",
  description: "Create and initiate a physical equipment dispatch record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchId: reqStr(),
    shippedAt: reqTs(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Record payment and mark an invoice as fully settled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    settledAt: reqTs(),
    amountPaid: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
