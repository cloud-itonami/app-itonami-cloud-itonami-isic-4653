export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4653" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-465-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.agriculturalmachinerywholesale" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4653" as const;
export const ONTOLOGY_DISPLAY_NAME = "AgriMachinery Wholesale Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4653 wholesale of agricultural machinery, equipment and supplies, covering order intake, counterparty diligence, certification compliance, dispatch and invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/agricultural-machinery-wholesale-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EquipmentOrder": "entityId",
  "CounterpartyDiligence": "entityId",
  "CertificationCompliance": "entityId",
  "EquipmentDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "EquipmentCatalogEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-equipment-order": {
    "objectType": "EquipmentOrder",
    "primaryKey": "entityId"
  },
  "verify-sanctions-screening": {
    "objectType": "CounterpartyDiligence",
    "primaryKey": "entityId"
  },
  "confirm-certification-compliance": {
    "objectType": "CertificationCompliance",
    "primaryKey": "entityId"
  },
  "dispatch-equipment": {
    "objectType": "EquipmentDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
